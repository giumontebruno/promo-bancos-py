"""Discover Bancop's public modals and parse only explicitly scoped PDF clauses."""
import re,json,csv
from pathlib import Path
from copy import deepcopy
from datetime import date
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin, urlparse
import requests
from bs4 import BeautifulSoup
try:
    from .bancop_solar_zeta_common import fetch,digest,export,clean
except ImportError:
    from bancop_solar_zeta_common import fetch,digest,export,clean
REVIEWED_PDF_HASHES={'526': '1a885aac45e2338c292cfc4317568e03e1270d823d7d0f1030a63c9cca2680ab', '468': '60c455e2800a44c550dca9d051523c915d261ca6abcb52b9c39c27f66148c975', '550': 'c2051aaf7741606cf43d00b39ac4a29c8077949cac6da2f2ed01b8e1f4ccde11'}
PAGE='https://www.bancop.com.py/promociones'
MODAL='https://www.bancop.com.py/ajax/promocion.php'

def catalog(html):
    found={}
    soup=BeautifulSoup(html,'html.parser')
    for element in soup.select('[data-target="#promo"][data-id][data-title]'):
        ident=element['data-id']
        if not ident.isdigit():raise ValueError('Invalid public promo identifier')
        found[ident]={'id':ident,'title':element['data-title']}
    if not found:
        # On 23 December 2026 Bancop migrated to Webflow public detail pages.
        # Ignore footer links or unrelated CMS content, and never invent old ids.
        for anchor in soup.select('a.blog44_item-link[href]'):
            url=urljoin(PAGE,anchor['href'])
            parsed=urlparse(url)
            match=re.fullmatch(r'/promociones/([a-z0-9-]+)',parsed.path)
            if parsed.scheme=='https' and parsed.netloc=='www.bancop.com.py' and match and not (parsed.query or parsed.fragment):
                slug=match[1]
                found[slug]={'id':slug,'detail_url':url}
    if not 1<=len(found)<=120:raise ValueError('Unexpected Bancop catalog size')
    return list(found.values())

# Only the promotion document asset namespace linked from the bank's own
# detail pages is trusted; other Webflow tenant paths and footer files are not.
CDN_PREFIX='/6a342d291dce2719b085b7b7/'

def webflow_pdf_url(url):
    parsed=urlparse(url)
    return (parsed.scheme=='https' and parsed.netloc=='cdn.prod.website-files.com'
            and parsed.path.startswith(CDN_PREFIX) and parsed.path.lower().endswith('.pdf')
            and not (parsed.query or parsed.fragment))


def webflow_terms(html):
    soup=BeautifulSoup(html,'html.parser')
    headings=[clean(h.get_text(' ',strip=True)) for h in soup.select('h1') if clean(h.get_text(' ',strip=True))]
    links={a['href'] for a in soup.select('a[href]') if webflow_pdf_url(a['href'])
           and re.search(r'(?i)descargar\s+(?:bases\s+y\s+condiciones|byc)',clean(a.get_text(' ',strip=True)))}
    if len(headings)!=1 or len(links)!=1:
        raise ValueError('missing_or_multiple_terms')
    return headings[0],links.pop()


def fetch_linked_terms(url):
    if not webflow_pdf_url(url):raise ValueError('Non-official Bancop promotion document URL')
    response=requests.get(url,timeout=30)
    response.raise_for_status()
    if not webflow_pdf_url(response.url):raise ValueError('Non-official Bancop document redirect')
    blob=response.content
    if len(blob)>15_000_000 or not blob.startswith(b'%PDF-'):
        raise ValueError('Invalid Bancop promotion document')
    return blob

REVIEW_FILE=Path(__file__).resolve().parents[1]/'data/bancop_reviewed_catalog.json'

def build(card,text,url,sha256='',today=None):
    """Only reviewed merchant-scoped records may publish. No generic PDF fallback."""
    today=today or date.today().isoformat()
    entry=json.loads(REVIEW_FILE.read_text(encoding='utf-8'))['entries'].get(card['id'])
    if not entry:return [],'new_campaign_requires_review'
    if entry['pdf_sha256']!=sha256 or entry['source_url']!=url:
        return [],'source_changed_requires_review'
    if entry['title']!=card['title']:return [],'catalog_identity_changed'
    if entry['status']!='verified':return [],entry['reason']
    rows=[]
    for stored in entry['rows']:
        row=deepcopy(stored)
        # Reviewed data uses ISO rather than locale-dependent text.
        ends=re.search(r'hasta (\d{4}-\d{2}-\d{2})',row['Vigencia'],re.I)[1]
        if ends<today:continue
        row['Texto original de la fuente']=entry.get('source_text','')
        rows.append(row)
    return rows,None if rows else 'expired'

def build_webflow(card,title,url,sha256,today=None):
    """Carry the old reviewed variant identity only on exact title+PDF bytes.

    The bank moved the same official documents to a new host. Keep the old
    machine source URL stable for favorites; expose the current page and PDF
    separately. Unknown, changed or mismatched records remain in review.
    """
    entries=json.loads(REVIEW_FILE.read_text(encoding='utf-8'))['entries']
    candidates=[entry for entry in entries.values() if clean(entry['title']).casefold()==clean(title).casefold()]
    # The new official page adds the branch name to the prior reviewed title.
    # The unchanged SHA is still required, with both exact title and detail URL.
    if title=='CENTRO MAYORISTA FERNHEIM' and card.get('detail_url')==PAGE+'/centro-mayorista-fernheim':
        candidates=[entries['480']]
    matches=[entry for entry in candidates if entry['pdf_sha256']==sha256]
    if len(matches)!=1:
        return [],'source_changed_requires_review' if candidates else 'new_campaign_requires_review'
    entry=matches[0]
    rows,reason=build({'id':entry['id'],'title':entry['title']},'',entry['source_url'],sha256,today)
    for row in rows:
        row['URL fuente actual']=card['detail_url']
        row['Documento fuente URL']=url
    return rows,reason


def retain_unconfirmed(rows,previous):
    """Preserve unresolved historical IDs without making them active offers."""
    key=lambda row:(row['URL detalle'],row['Variante'])
    found={key(row):row for row in rows}
    for row in previous:
        if key(row) not in found:
            found[key(row)]={**row,'Estado verificacion':'unconfirmed',
                             'Revisión de variantes':'Not reverified in migrated Bancop catalog'}
    return list(found.values())


def main():
    cards=catalog(fetch(PAGE).text)
    migrated=all('detail_url' in card for card in cards)
    def process(card):
        evidence=dict(card)
        try:
            if 'detail_url' in card:
                title,url=webflow_terms(fetch(card['detail_url']).text)
                evidence.update(title=title,pdf_url=url)
                blob=fetch_linked_terms(url)
                sha256=digest(blob)
                evidence.update(pdf_sha256=sha256)
                rows,reason=build_webflow(card,title,url,sha256)
            else:
                html=fetch(MODAL,{'id':card['id']}).text
                links=[a['href'] for a in BeautifulSoup(html,'html.parser').select('a[href]') if a['href'].lower().endswith('.pdf')]
                if len(set(links))!=1:return [],dict(evidence,reason='missing_or_multiple_terms'),False
                blob=fetch(links[0]).content
                rows,reason=build(card,'',links[0],digest(blob))
            return rows,dict(evidence,reason=reason) if reason else None,True
        except Exception as exc:return [],dict(evidence,reason=str(exc)),False
    with ThreadPoolExecutor(max_workers=4) as pool:results=list(pool.map(process,cards))
    rows=[row for batch,_,_ in results for row in batch]
    confirmed=len(rows)
    # A completely unsuccessful migration must not write a fresh-looking but
    # inactive replacement. The runner will restore the prior export intact.
    if not confirmed:raise RuntimeError('Bancop: no current reviewed promotion recovered')
    retained=0
    if migrated:
        previous_path=Path('outputs/bancop_beneficios_por_categoria.csv')
        previous=[]
        if previous_path.exists():
            with previous_path.open(encoding='utf-8-sig') as source:
                previous=list(csv.DictReader(source))
        rows=retain_unconfirmed(rows,previous)
        confirmed=sum(row['Estado verificacion']=='verified' for row in rows)
        retained=sum(row['Estado verificacion']=='unconfirmed' for row in rows)
    fetched=sum(ok for _,_,ok in results)
    export('bancop',rows,{'status':'partial','catalog_discovered':len(cards),'fetched':fetched,
        'fetch_errors':len(cards)-fetched,'skipped':[issue for _,issue,_ in results if issue],
        'published_confirmed_rows':confirmed,'published_unconfirmed_rows':retained,
        'retained_rows':retained,'coverage_complete':False,
        'reason':'Webflow migration: only exact reviewed merchant and PDF hash may publish; unresolved previous rows retained but inactive.' if migrated else 'All 58 initial cards individually reviewed. Missing-year and wrong-merchant documents quarantined; changed/new campaigns require review.'})
if __name__=='__main__':main()
