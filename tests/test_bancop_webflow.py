import json
import unittest
from scrapers.extract_bancop import (PAGE, REVIEW_FILE, build_webflow, catalog, retain_unconfirmed, webflow_terms)

REVIEWS=json.loads(REVIEW_FILE.read_text(encoding='utf-8'))['entries']
PDF='https://cdn.prod.website-files.com/6a342d291dce2719b085b7b7/verified.pdf'

class BancopWebflowTests(unittest.TestCase):
    def test_webflow_catalog_only_bank_cards(self):
        good='<a class="blog44_item-link w-inline-block" href="/promociones/biggie-express">Details</a>'
        bad='<a class="blog44_item-link" href="https://not-bancop.example/promociones/evil">Details</a><a href="/promociones/footer">Footer</a>'
        self.assertEqual(catalog(good+good+bad),[{'id':'biggie-express','detail_url':PAGE+'/biggie-express'}])

    def test_terms_requires_visible_promotion_download_not_footer_pdf(self):
        html=f'<h1>BIGGIE EXPRESS</h1><a href="{PDF}">Descargar bases y condiciones</a><a href="{PDF}">Descargar ByC</a><a href="{PDF.replace("verified", "footer")}">Tarifario</a>'
        self.assertEqual(webflow_terms(html),('BIGGIE EXPRESS',PDF))
        with self.assertRaises(ValueError):webflow_terms(html.replace('/6a342d291dce2719b085b7b7/','/wrong-tenant/'))
        with self.assertRaises(ValueError):webflow_terms(html+f'<a href="{PDF.replace("verified", "other")}">Descargar ByC</a>')

    def test_review_migrates_identical_bytes_preserving_machine_identity(self):
        entry=REVIEWS['526']; card={'id':'biggie-express','detail_url':PAGE+'/biggie-express'}
        rows,reason=build_webflow(card,'BIGGIE EXPRESS',PDF,entry['pdf_sha256'],'2026-12-28')
        self.assertIsNone(reason)
        self.assertEqual(len(rows),2)
        for row in rows:
            self.assertEqual(row['URL detalle'],entry['source_url'])
            self.assertEqual(row['URL fuente actual'],card['detail_url'])
            self.assertEqual(row['Documento fuente URL'],PDF)
        self.assertEqual(build_webflow(card,'BIGGIE EXPRESS',PDF,'changed','2026-12-28')[0],[])
        self.assertEqual(build_webflow(card,'WRONG MERCHANT',PDF,entry['pdf_sha256'],'2026-12-28')[0],[])

    def test_migrated_title_alias_explicit_and_hash_gated(self):
        card={'id':'centro-mayorista-fernheim','detail_url':PAGE+'/centro-mayorista-fernheim'}
        sha=REVIEWS['480']['pdf_sha256']
        rows,reason=build_webflow(card,'CENTRO MAYORISTA FERNHEIM',PDF,sha,'2026-12-28')
        self.assertIsNone(reason);self.assertEqual(len(rows),2)
        self.assertEqual(build_webflow(card,'CENTRO MAYORISTA FERNHEIM',PDF,'other','2026-12-28')[0],[])
        self.assertEqual(build_webflow({**card,'detail_url':PAGE+'/other'},'CENTRO MAYORISTA FERNHEIM',PDF,sha,'2026-12-28')[0],[])

    def test_historical_unverified_rows_inactive_and_no_duplicates(self):
        a={'URL detalle':'a','Variante':'1','Estado verificacion':'verified'}
        b={'URL detalle':'b','Variante':'2','Estado verificacion':'verified'}
        actual=retain_unconfirmed([{**a,'Documento fuente URL':PDF}],[a,b])
        self.assertEqual(len(actual),2)
        self.assertEqual(actual[0]['Estado verificacion'],'verified')
        self.assertEqual(actual[1]['Estado verificacion'],'unconfirmed')
        self.assertEqual(b['Estado verificacion'],'verified')

if __name__=='__main__':unittest.main()
