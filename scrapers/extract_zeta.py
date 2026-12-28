"""Reviewed Zeta Club PDF; fail closed for new or changed documents."""
import json
import shutil
from datetime import date
from pathlib import Path
from urllib.parse import urljoin, urlparse
try:
    from .bancop_solar_zeta_common import fetch, digest, export
except ImportError:
    from bancop_solar_zeta_common import fetch, digest, export

PAGE = 'https://www.zbanco.com.py/site?page=tarjetas'
REVIEW_FILE = Path(__file__).resolve().parents[1] / 'data/zeta_reviewed_catalog.json'


def discover_brochure():
    """Read the publicly visible Beneficios link, not guessed upload filenames."""
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, **({'channel':'chrome'} if shutil.which('google-chrome') else {'executable_path':shutil.which('chromium')} if shutil.which('chromium') else {}))
        try:
            page = browser.new_page()
            response = page.goto(PAGE, wait_until='domcontentloaded', timeout=30000)
            if response is None or response.status >= 400:
                raise RuntimeError('Zeta public card page unavailable')
            link = page.get_by_role('link', name='Beneficios', exact=True)
            link.wait_for(state='visible', timeout=20000)
            href = link.get_attribute('href')
        finally:
            browser.close()
    url = urljoin(PAGE, href or '')
    parts = urlparse(url)
    if parts.scheme != 'https' or parts.hostname != 'www.zbanco.com.py' or not parts.path.startswith('/uploads/') or not parts.path.endswith('.pdf'):
        raise ValueError('Expected official linked PDF')
    return url


def build(url, blob, today=None):
    review = json.loads(REVIEW_FILE.read_text())
    today = today or date.today().isoformat()
    sha = digest(blob)
    coverage = {'source_page_url': PAGE, 'brochure_url': url, 'sha256': sha,
                'review_registry': 'data/zeta_reviewed_catalog.json', 'coverage_complete': False}
    if sha != review['sha256'] or url != review['brochure_url']:
        return [], {**coverage, 'status': 'blocked', 'reason': 'Changed/unreviewed linked PDF; manual review required.'}
    rows, skipped = [], list(review['held'])
    for r in review['variants']:
        if r['end'] < today:
            skipped.append({'merchant': r['merchant'], 'page': r['page'], 'reason': 'expired', 'variant': r['id']})
            continue
        cap = r['cap']
        caps = 'Tope de compra mensual: Gs. ' + f'{cap:,}'.replace(',', '.') if isinstance(cap, int) else ('Sin tope' if cap == 'none' else 'Tope no informado')
        validity = (f"Desde {r['start']} " if r.get('start') else '') + f"Hasta {r['end']}"
        detail = r['cards'] + '. Pago a través de la red Infonet-Bancard. ' + caps + '. ' + r.get('notes', '')
        rows.append({'Banco':'Zeta','Categoría':r['category'],'Comercio/Promoción':r['merchant'],
                     'Cantidad de descuento / beneficio':r['benefit'],'Día de promoción':r['days'],
                     'Vigencia':validity,'Montos / topes':caps,'Detalle':detail,
                     'URL detalle':url + f"#page={r['page']}",'Documento fuente URL':url,'URL fuente actual':PAGE,
                     'Variante':r['id'],'Tarjetas verificadas':r['cards'],'Estado verificacion':'official_document',
                     'Topes revisados por variante':'yes','SHA256 documento':sha,
                     'Revisión de variantes':f"Revisión de PDF oficial, página {r['page']}: {r['evidence']}"})
    return rows, {**coverage, 'status':'partial' if rows else 'blocked',
                  'catalog_discovered':review['merchant_count'], 'catalog_review_complete':True, 'reviewed_at_utc':review['reviewed_at_utc'],
                  'skipped':skipped, 'verified_merchants':len({r['Comercio/Promoción'] for r in rows}),
                  'reason':'Dated linked PDF reviewed; ambiguous benefits held and expired variants excluded.'}


def main():
    url = discover_brochure()
    blob = fetch(url).content
    rows, coverage = build(url, blob)
    export('zeta', rows, coverage)


if __name__ == '__main__':
    main()
