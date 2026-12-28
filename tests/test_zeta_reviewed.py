import json
import unittest
from unittest.mock import patch
from scrapers.extract_zeta import build, REVIEW_FILE

class ZetaReviewedTests(unittest.TestCase):
    def setUp(self):
        self.review = json.loads(REVIEW_FILE.read_text())
        self.url = self.review['brochure_url']
    def rows(self, today='2026-12-28'):
        with patch('scrapers.extract_zeta.digest', return_value=self.review['sha256']):
            return build(self.url,b'reviewed blob',today)
    def test_changed_pdf_is_blocked(self):
        rows, meta = build(self.url,b'changed','2026-12-28')
        self.assertFalse(rows)
        self.assertEqual(meta['status'],'blocked')
        self.assertFalse(meta['coverage_complete'])
    def test_link_change_is_blocked(self):
        with patch('scrapers.extract_zeta.digest', return_value=self.review['sha256']):
            rows,meta=build(self.url.replace('3bb3','3bb4'),b'','2026-12-28')
        self.assertFalse(rows)
        self.assertEqual(meta['status'],'blocked')
    def test_verified_catalog_preserves_cards_and_caps(self):
        rows, meta = self.rows()
        self.assertEqual(len(rows),37)
        real = [r for r in rows if r['Comercio/Promoción']=='Real']
        self.assertEqual(len(real),4)
        self.assertFalse(any('Black' in r['Tarjetas verificadas'] for r in real))
        signature = next(r for r in real if r['Tarjetas verificadas']=='Visa Signature')
        self.assertIn('2.000.000',signature['Montos / topes'])
        self.assertEqual(signature['Vigencia'],'Hasta 2027-01-31')
        self.assertEqual(meta['status'],'partial')
        self.assertEqual(meta['catalog_discovered'],23)
        self.assertFalse(meta['coverage_complete'])
    def test_expired_and_ambiguous_not_published(self):
        rows,meta=self.rows('2027-01-01')
        self.assertTrue(rows)
        self.assertFalse(any(r['Vigencia'].endswith('2026-12-31') for r in rows))
        self.assertFalse(any(r['Comercio/Promoción'] in {'Piccolino','Farmacenter','Hotel Bourbon','Drugstore by Asismed'} for r in rows))
        self.assertTrue(any(r['merchant']=='Farmacenter' for r in meta['skipped']))
        self.assertFalse(any(r['Comercio/Promoción']=='Universo' and 'cuotas' in r['Cantidad de descuento / beneficio'] for r in rows))

if __name__ == '__main__': unittest.main()
