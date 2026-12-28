import csv
import hashlib
import json
import re
from datetime import date, datetime, timezone
from pathlib import Path
from urllib.parse import urlparse, urljoin

import pdfplumber
import requests


OUT_CSV = Path("outputs/bnf_beneficios_por_categoria.csv")
OUT_MD = Path("outputs/bnf_beneficios_por_categoria.md")
PDF_DIR = Path("work/bnf/pdfs")

BNF_BASE = "https://www.bnf.gov.py"
BNF_APP = f"{BNF_BASE}/bnf/web/#/club-beneficios"
BNF_API = f"{BNF_BASE}/api/club-de-beneficios?populate=deep"
CATEGORY_NAMES = {
    "MAYORISTAS": "Mayoristas",
    "FARMACIAS": "Farmacias",
    "ESTACIONES DE SERVICIO": "Estaciones de Servicio",
    "SUPERMERCADOS": "Supermercados",
    "FRIGORÍFICOS": "Frigoríficos",
    "FRIGORIFICOS": "Frigoríficos",
}


def clean(text):
    return re.sub(r"\s+", " ", text or "").strip()


def official_pdf_link(description):
    """Current Markdown links can wrap across a newline before /uploads/."""
    candidates = set()
    for link in re.findall(r"\(\s*((?:https?://[^/\s()]+)?/uploads/[^\s()]+\.pdf)\s*\)", description, re.I):
        parsed = urlparse(urljoin(BNF_BASE, link))
        if parsed.scheme in {"http", "https"} and parsed.netloc.lower() in {"bnf.gov.py", "www.bnf.gov.py"}:
            candidates.add(urljoin(BNF_BASE, parsed.path))
    # A missing or ambiguous current document must not certify a replacement.
    return next(iter(candidates)) if len(candidates) == 1 else None


def discover_promos():
    client = requests.Session()
    client.headers.update({"User-Agent": "Mozilla/5.0 (compatible; PaybackPY/1.0; promotion catalog)"})
    app = client.get(BNF_APP, timeout=30)
    app.raise_for_status()
    main_match = re.search(r'<script[^>]+src=["\'](main\.[^"\']+\.js)', app.text, re.I)
    if not main_match:
        raise RuntimeError("BNF application bundle was not found")
    bundle = client.get(urljoin(app.url, main_match.group(1)), timeout=40)
    bundle.raise_for_status()
    token_match = re.search(r'Authorization:"Bearer\s+([a-f0-9]+)"', bundle.text, re.I)
    if not token_match:
        raise RuntimeError("BNF public catalog credential was not found")
    response = client.get(BNF_API, headers={"Authorization": f"Bearer {token_match.group(1)}"}, timeout=40)
    response.raise_for_status()
    cards = response.json()["data"]["attributes"]["lista"]
    promos = []
    for card in cards:
        description = card.get("descripcion_larga") or ""
        pdf_url = official_pdf_link(description)
        if not pdf_url:
            raise ValueError(f"BNF {card.get('nombre')}: official PDF link not found or ambiguous")
        day_match = re.search(r"\b(lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bados?|domingos?)\b", description, re.I)
        list_items = [clean(item) for item in re.findall(r"(?m)^-\s+(.+)$", description)]
        name = clean(card.get("nombre")).upper()
        promos.append({
            "categoria": CATEGORY_NAMES.get(name, clean(card.get("nombre")).title()),
            "descuento": clean(card.get("descripcion_beneficio") or card.get("beneficio_corto")),
            "dia": day_match.group(1).title() if day_match else "Todos los días",
            "detalle": clean(description),
            "marcas": "; ".join(list_items),
            "pdf": pdf_url,
        })
    if not promos:
        raise RuntimeError("BNF returned an empty promotion catalog")
    return promos


def download_pdf(url):
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    name = Path(urlparse(url).path).name
    path = PDF_DIR / name
    # A bank can replace the document without changing its URL.
    # Never certify an indefinitely cached PDF as freshly checked.
    response = requests.get(url, timeout=30)
    response.raise_for_status()
    if not response.content.lstrip().startswith(b"%PDF-"):
        raise ValueError("Official BNF source did not return a PDF: " + url)
    path.write_bytes(response.content)
    return path


def extract_pdf_text(path):
    chunks = []
    with pdfplumber.open(path) as pdf:
        for page in pdf.pages:
            chunks.append(page.extract_text(x_tolerance=1, y_tolerance=3) or "")
    return clean("\n".join(chunks))


def table_rows(path):
    rows = []
    with pdfplumber.open(path) as pdf:
        for page in pdf.pages:
            for table in page.extract_tables() or []:
                for raw in table[1:]:
                    cells = [clean(c) for c in raw if clean(c)]
                    if len(cells) >= 4 and re.match(r"^\d+$", cells[0]):
                        rows.append(cells)
    return rows


def branch_records(path, promo):
    """Read the heading above each table, including several brands on one page."""
    records = []
    brand = ""
    with pdfplumber.open(path) as pdf:
        for page_number, page in enumerate(pdf.pages, 1):
            for table in page.find_tables():
                above = clean(page.crop((0, 0, page.width, table.bbox[1])).extract_text())
                headings = re.findall(r'(?:Listado de (?:locales de|estaciones de servicio|salones y puntos de venta de)|Punto de venta)\s+(.+?)\s+adherid[oa]s?\b', above, re.I)
                if headings:
                    brand = headings[-1]
                rows = table.extract()
                has_merchant = 'Comercios' in clean(' '.join(str(x or '') for x in rows[0]))
                for row in rows:
                    cells = [clean(x) for x in row if clean(x)]
                    if len(cells) < 4 or not cells[0].isdigit():
                        continue
                    merchant = cells[1] if has_merchant else brand
                    offset = 2 if has_merchant else 1
                    if not merchant or len(cells) < offset + 3:
                        raise ValueError(f'BNF: unnamed branch on page {page_number}')
                    address, city, department = cells[offset:offset + 3]
                    digest = hashlib.sha256('|'.join((merchant, address, city)).casefold().encode()).hexdigest()[:16]
                    records.append({'id': 'loc-bnf-' + digest, 'bank': 'BNF',
                        'category': {'Estaciones de Servicio': 'Combustible', 'Frigoríficos': 'Supermercados'}.get(promo['categoria'], promo['categoria']),
                        'source_category': promo['categoria'], 'merchant_name': merchant,
                        'merchant_brand': merchant, 'address': address, 'city': city,
                        'department': department, 'country': 'Paraguay', 'source_url': promo['pdf'],
                        'source_page': page_number, 'lat': None, 'lng': None, 'geocode_source': '',
                        'online_only': address.lower().startswith('app ')})
    return records


def tabular_benefit_rows(promo, text, branches):
    """Parse official tables, keeping each card tier and payment modality explicit."""
    validity = first_match(text, [r'Vigencia:\s*(.*?)\s*Beneficios y Porcentajes promocionales:'])
    day = re.search(r'\b(lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bados?|domingos?)\b', validity, re.I)
    if not day:
        raise ValueError('BNF table: missing promotion day')
    # Enumerated dates must form exactly the stated weekly schedule, not a guessed range.
    enumerated = re.search(r'(\d{1,2}(?:\s*,\s*\d{1,2})+)\s+de\s+(\w+)\s+de\s+(\d{4})', validity, re.I)
    original_validity = validity
    if enumerated:
        from datetime import timedelta
        months = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
        days = [int(x.strip()) for x in enumerated[1].split(',')]
        month = months.index(enumerated[2].lower()) + 1
        dates = [date(int(enumerated[3]), month, d) for d in days]
        day_name = day[1].lower().replace('é', 'e').replace('á', 'a')
        weekdays = {'lunes': 0, 'martes': 1, 'miercoles': 2, 'jueves': 3,
                    'viernes': 4, 'sabado': 5, 'sabados': 5, 'domingo': 6, 'domingos': 6}
        weekday = weekdays[day_name]
        if any(d.weekday() != weekday for d in dates) or any(b-a != timedelta(days=7) for a,b in zip(dates, dates[1:])):
            raise ValueError('BNF table: nonweekly explicit dates require review')
        validity = f'{original_validity} Desde {dates[0].isoformat()} hasta {dates[-1].isoformat()}'
    else:
        interval = re.search(r'Del\s+(\d{1,2})\s+al\s+(\d{1,2})\s+de\s+(\w+)\s+de\s+(\d{4})', validity, re.I)
        if interval:
            months = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
            month = months.index(interval[3].lower()) + 1
            start, end = (date(int(interval[4]), month, int(interval[i])) for i in (1, 2))
            if start > end:
                raise ValueError('BNF table: reversed date interval')
            validity = f'{original_validity} Desde {start.isoformat()} hasta {end.isoformat()}'
    table = first_match(text, [r'Beneficios y Porcentajes promocionales:\s*(.*?)\s*Obs\.:'])
    qr_column = bool(re.search(r'%\s*Adicional\s*[-–]\s*QR\b', table, re.I))
    # The QR column is an additional percentage, not a separate full benefit.
    base_pattern = r'(Visa\s+(?:Clásica(?:,\s*Oro\s+y\s+Platinum)?|Oro\s+y\s+Platinum)(?:\s+BNF)?)\s+(\d+)\s*%\s+'
    amount_pattern = r'Gs\.\s*([\d.]+)\s+Gs\.\s*([\d.]+)(?:\s+BNF)?'
    pattern = base_pattern + (r'(\d+)\s*%\s+' if qr_column else '') + amount_pattern
    tiers = re.findall(pattern, table, re.I)
    if not tiers or len(tiers) != len(re.findall(r'Visa\s+', table, re.I)):
        raise ValueError('BNF table: unknown or incomplete card tiers')
    scope = first_match(text, [r'Obs\.:\s*(.*?)\s*Condiciones de Aplicación y Procesamiento:'])
    conditions = first_match(text, [r'Condiciones de Aplicación y Procesamiento:\s*(.*?)\s*Exclusiones:'])
    exclusions = first_match(text, [r'Exclusiones:\s*(.*?)(?:Listado de|$)'])
    if not scope or not conditions or not exclusions or not branches:
        raise ValueError('BNF table: incomplete conditions or merchant inventory')
    rows = []
    for tier in tiers:
        if qr_column:
            cards, rate, additional_qr, purchase, refund = tier
        else:
            cards, rate, purchase, refund = tier
            additional_qr = '0'
        qr_rate = int(rate) + int(additional_qr)
        if qr_column and (not re.search(r'tarjeta f[ií]sica o pago QR', conditions, re.I)
                          or not 0 < int(additional_qr) or qr_rate > 100):
            raise ValueError('BNF table: unknown payment modality for QR additional rate')
        if int(purchase.replace('.', '')) * qr_rate != int(refund.replace('.', '')) * 100:
            raise ValueError('BNF table: contradictory purchase/refund cap')
        cards = re.sub(r'\s+BNF$', '', cards)
        refund_label = 'Tope de reintegro mensual máximo con QR' if qr_column else 'Tope de reintegro mensual'
        scoped = f'Vigencia: {validity} Beneficio: {rate}% de reintegro con {cards} BNF. Condiciones: • Tope de compra mensual: Gs. {purchase}. {scope} • {refund_label}: Gs. {refund}. {scope} • {conditions} Exclusiones: {exclusions}'
        current = benefit_rows({**promo, 'dia': day[1].title()}, scoped, branches)
        for row in current:
            if qr_column:
                summary = f'{rate}% de reintegro con tarjeta física; {qr_rate}% de reintegro con QR'
                row['Cantidad de descuento / beneficio'] = summary
                # Parse once using the base rate; then render both modalities on
                # a single tier with their shared category/account purchase cap.
                for col in ('Detalle', 'Texto bases'):
                    row[col] = row[col].replace(f'{rate}% de reintegro. ', f'{summary}. ', 1)
            row['Texto original de la fuente'] = text.split('Listado de')[0]
        rows.extend(current)
    return rows


def benefit_rows(promo, text, branches):
    if 'Beneficios y Porcentajes promocionales:' in text:
        return tabular_benefit_rows(promo, text, branches)
    validity = first_match(text, [r'Vigencia:\s*(.*?)\s*Beneficio:'])
    # Unknown validity must fail; an explicitly expired PDF remains historical.
    # Keeping its original end date lets normalization exclude it from current offers.
    import sys
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
    from promo_backend.quality import validity_dates
    ends = validity_dates(validity)['ends_on']
    if not ends:
        raise ValueError(f'BNF {promo["categoria"]}: unknown validity: {validity}')
    benefit = first_match(text, [r'Beneficio:\s*(.*?)\s*Condiciones:'])
    rates = list(dict.fromkeys(re.findall(r'(\d+)\s*%\s*de reintegro', benefit, re.I)))
    if not rates:
        raise ValueError('BNF: no refund percentage in benefit section')
    conditions = first_match(text, [r'Condiciones:\s*(.*?)\s*Exclusiones:'])
    exclusions = first_match(text, [r'Exclusiones:\s*(.*?)(?:Listado de|$)'])
    clauses = [clean(x) for x in re.split('[•●]', conditions) if clean(x)]
    rows = []
    for rate in rates:
        scoped = first_match(benefit, [rf'({rate}\s*%\s*de reintegro[^•●]*?)(?=[•●]|$)'])
        cards_match = re.search(r'Visa\s+(.+?)(?:\s+BNF|[.;]|$)', scoped, re.I)
        cards = 'Tarjetas de crédito Visa ' + (cards_match[1] if cards_match else 'Clásica, Oro y Platinum') + ' BNF'
        classic_only = 'clásica' in cards.lower() and not re.search('oro|platinum', cards, re.I)
        premium_only = not classic_only and len(rates) > 1
        limits = []
        for clause in clauses:
            if not re.search(r'tope de (?:compra|reintegro)', clause, re.I):
                continue
            kind = 'compra' if re.search('tope de compra', clause, re.I) else 'reintegro'
            amounts = list(re.finditer(r'Gs\.?\s*([\d.]+)', clause, re.I))
            for i, amount in enumerate(amounts):
                scope = clause[amount.end():amounts[i+1].start() if i+1 < len(amounts) else len(clause)]
                if not re.search('visa|platinum|clásica', scope, re.I):
                    scope = clause[:amount.start()]
                has_classic = bool(re.search('clásica', scope, re.I))
                has_premium = bool(re.search('oro|platinum', scope, re.I))
                if classic_only and has_premium and not has_classic:
                    continue
                if premium_only and has_classic and not has_premium:
                    continue
                # Preserve the official shared account/category scope, not just its amount.
                if len(amounts) == 1:
                    limits.append(clause)
                else:
                    limits.append(f'Tope de {kind}: Gs. {amount[1]}. {scope}')
        additional = [x for x in clauses if not re.search(r'tope de (?:compra|reintegro)', x, re.I)]
        warning = ''
        if premium_only and '600.000 (guaraníes trescientos setenta y cinco mil)' in conditions:
            warning = 'El PDF indica Gs. 600.000 de reintegro, pero expresa otro importe en letras. Confirmar el tope con BNF antes de comprar.'
            limits = []
        for merchant in dict.fromkeys(x['merchant_name'] for x in branches):
            local_branches = [x for x in branches if x['merchant_name'] == merchant]
            merchant_additional = [clause for clause in additional
                if 'COPETROL VAMOS' not in clause.upper() or 'COPETROL' in merchant.upper()]
            normalized = f'Vigencia: {validity} Beneficio: {rate}% de reintegro. {cards}. ' + ' '.join(limits + merchant_additional) + ' Exclusiones: ' + exclusions
            rows.append({'Categoría': promo['categoria'], 'Banco': 'BNF',
                'Comercio/Promoción': merchant, 'Cantidad de descuento / beneficio': f'{rate}% reintegro',
                'Día de promoción': promo['dia'], 'Vigencia': validity,
                'Locales / comercios incluidos': f'{len(local_branches)} locales adheridos de {merchant}',
                'Cantidad de locales detectados': str(len(local_branches)),
                'Montos / topes': ' '.join(limits), 'Detalle': normalized + ' ' + warning,
                'Bases y condiciones URL': promo['pdf'], 'Texto bases': normalized,
                'Texto original de la fuente': text.split('Listado de')[0],
                'Tarjetas verificadas': cards, 'Advertencia de fuente': warning})
    installments = re.search(r'Hasta\s+(\d+)\s+cuotas sin intereses[^•●]*', benefit, re.I)
    if installments:
        seen = set()
        for row in list(rows):
            merchant = row['Comercio/Promoción']
            if merchant in seen:
                continue
            seen.add(merchant)
            finance = dict(row)
            finance['Cantidad de descuento / beneficio'] = f'{installments[1]} cuotas sin intereses'
            finance['Montos / topes'] = ''
            finance['Advertencia de fuente'] = ''
            finance['Detalle'] = finance['Texto bases'] = f'Vigencia: {validity} Beneficio: {installments[0]} Tarjetas de crédito Visa BNF. El reintegro no se acumula con compras financiadas en cuotas.'
            rows.append(finance)
    return rows


def first_match(text, patterns):
    for pattern in patterns:
        m = re.search(pattern, text, flags=re.I | re.S)
        if m:
            return clean(m.group(1) if m.groups() else m.group(0))
    return ""


def extract_vigencia(text):
    return first_match(
        text,
        [
            r"(?:vigencia|promoción tendrá vigencia|promocion tendra vigencia)[: ]+(.*?)(?:\.|;|Condiciones|Bases|$)",
            r"(desde\s+el\s+.+?\s+hasta\s+el\s+.+?(?:2026|2025))",
            r"(del\s+\d{1,2}\s+de\s+\w+\s+al\s+\d{1,2}\s+de\s+\w+\s+de\s+\d{4})",
            r"(del\s+\d{1,2}/\d{1,2}/\d{4}\s+al\s+\d{1,2}/\d{1,2}/\d{4})",
        ],
    ) or "Ver bases y condiciones"


def extract_amounts(text):
    parts = []
    for pattern in [
        r"tope[^.]{0,120}",
        r"monto[^.]{0,120}",
        r"Gs\.?\s*[\d\.]+",
        r"₲\s*[\d\.]+",
    ]:
        parts.extend(clean(m.group(0)) for m in re.finditer(pattern, text, flags=re.I))
    return "; ".join(dict.fromkeys(parts)) or "Ver bases y condiciones"


def extract_locales(text, rows, marcas=""):
    if marcas:
        return f"{len(rows)} locales. Marcas/comercios: {marcas}"
    merchants = []
    for cells in rows:
        # Tables with commerce column: N, Comercio, Direccion, Ciudad, Departamento.
        if len(cells) >= 5 and not re.search(r"^(avda|calle|ruta|km|dr\.|mcal|jose|av\.|avenida)\b", cells[1], re.I):
            merchants.append(cells[1])
    if merchants:
        unique = list(dict.fromkeys(m.replace("\n", " ") for m in merchants))
        return f"{len(rows)} locales. Comercios detectados: " + ", ".join(unique[:25])

    # Capture likely merchant lists after "aplica en", "locales", or "comercios".
    candidates = []
    for pattern in [
        r"(?:comercios|locales|establecimientos|aplica en|adheridos)[: ]+(.*?)(?:vigencia|tope|monto|condiciones|bases|forma de participación|restricciones|$)",
    ]:
        m = re.search(pattern, text, flags=re.I | re.S)
        if m:
            candidates.append(clean(m.group(1)))
    if candidates:
        value = max(candidates, key=len)
        return value[:900]
    # Fallback: return named brands found in the visible card/PDF text.
    brands = []
    known = [
        "ASISMED", "CATEDRAL", "FARMACENTER", "VICENTE SCAVONE", "SANTA VICTORIA",
        "FARMA KOKE", "PUMA", "COPETROL", "COMPASA", "PETROCHACO", "3MG",
        "POLLOS DON JUAN", "CHORTITZER",
    ]
    upper = text.upper()
    for brand in known:
        if brand in upper:
            brands.append(brand)
    if brands:
        return f"{len(rows)} locales. Marcas detectadas: " + "; ".join(brands)
    return f"{len(rows)} locales listados en bases" if rows else "Ver bases y condiciones"


def main():
    rows = []
    branches = []
    promos = discover_promos()
    documents = []
    for promo in promos:
        pdf_path = download_pdf(promo["pdf"])
        pdf_text = extract_pdf_text(pdf_path)
        current_branches = branch_records(pdf_path, promo)
        branches.extend(current_branches)
        current_rows = benefit_rows(promo, pdf_text, current_branches)
        rows.extend(current_rows)
        from promo_backend.quality import validity_dates
        ends = validity_dates(current_rows[0]['Vigencia'])['ends_on'] if current_rows else None
        documents.append({'source_url': promo['pdf'], 'sha256': hashlib.sha256(pdf_path.read_bytes()).hexdigest(),
                          'ends_on': ends, 'expired': bool(ends and ends < date.today().isoformat()),
                          'records': len(current_rows), 'branches': len(current_branches)})

    OUT_CSV.parent.mkdir(exist_ok=True)
    Path('outputs/bnf_branch_sources.json').write_text(json.dumps(branches, ensure_ascii=False, indent=2), encoding='utf-8')
    Path('outputs/bnf_source_meta.json').write_text(json.dumps({'checked_at': datetime.now(timezone.utc).isoformat(), 'source_urls': [p['pdf'] for p in promos], 'documents': documents, 'coverage': 'Current official linked documents checked; expired campaigns retain their original dates, not renewed offers'}), encoding='utf-8')
    with OUT_CSV.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)

    with OUT_MD.open("w", encoding="utf-8") as f:
        f.write("# BNF - beneficios por categoria\n\n")
        f.write("Fuente: https://www.bnf.gov.py/bnf/web/#/club-beneficios\n\n")
        f.write("| Categoría | Descuento | Día | Vigencia | Locales / comercios | Montos / topes |\n")
        f.write("|---|---|---|---|---|---|\n")
        for row in rows:
            f.write(
                "| "
                + " | ".join(
                    clean(row[col]).replace("|", "/")[:260]
                    for col in [
                        "Categoría",
                        "Cantidad de descuento / beneficio",
                        "Día de promoción",
                        "Vigencia",
                        "Locales / comercios incluidos",
                        "Montos / topes",
                    ]
                )
                + " |\n"
            )

    print(f"{len(rows)} beneficios -> {OUT_CSV} and {OUT_MD}")


if __name__ == "__main__":
    main()
