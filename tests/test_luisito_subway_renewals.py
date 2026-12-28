"""Concrete regressions from verified official bank terms, 2026-12-28."""
import csv
import json
import sys
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch

from promo_backend.normalize import normalize_row
from promo_backend.quality import normalize_terms
from scrapers.extract_interfisa import parse
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scrapers'))
from build_sudameris_table import reviewed_document_rows, retain_unconfirmed_rows

SUBWAY_PDF = 'https://www.interfisa.com.py/storage/app/media/PDF%20PROMOCIONES/byc-subway-1.pdf'
LUISITO_PDF = 'https://www.sudameris.com.py/descargas/documentos/6b23fbfe0963a104375746/B%26C-LUISITO-01.12.26V2.pdf'
LUISITO_HASH = '52fd31819c6c9b2dc718734e604bfaf95323f5fa75ed30346a547fd58d2b3252'
SUBWAY_HASH = '4d086fd3cd757172b7b218d16f5b9ffe896fb7ce93214a0d060aeb9ab9cf61e5'


def active(promo, day):
    terms = normalize_terms(promo)
    weekdays = ('lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo')
    return terms['starts_on'] <= day.isoformat() <= terms['ends_on'] and weekdays[day.weekday()] in promo['promotion_days']


class RenewalTests(unittest.TestCase):
    def test_subway_verified_weekend_range_and_card_caps(self):
        fixture = Path('tests/fixtures/basa_interfisa/interfisa_subway.txt').read_text(encoding='utf-8')
        item = {'name': 'SUBWAY', 'url': SUBWAY_PDF, 'sha256': SUBWAY_HASH, 'category': 'Gastronomia'}
        rows, state = parse(item, fixture, date(2026, 12, 28))
        self.assertEqual(state, 'published')
        self.assertEqual(len(rows), 2)
        for row, rate, refund, cards in zip(rows, [25, 30], [175000, 210000], ['Classic, Gold', 'Visa platinum, Infinite y MasterCard Black']):
            self.assertEqual(row['Tarjetas verificadas'], cards)
            self.assertIn('AVDA. CACIQUE LAMBARE', row['Locales'])
            self.assertEqual(row['Locales'].count('SUBWAY'), 8)
            p = normalize_row('Interfisa', row)
            self.assertEqual(p['percentages'], [f"{rate}%"])
            self.assertEqual(p['promotion_days'], ['viernes', 'sábado', 'domingo'])
            limits = normalize_terms(p)['limits']
            self.assertEqual({x['kind']: x['amount'] for x in limits}, {'purchase': 700000, 'refund': refund})
            self.assertEqual(next(x for x in limits if x['kind'] == 'purchase')['period'], 'mensual')
            for day, expected in [('2026-12-24', False), ('2026-12-25', True), ('2026-12-27', True),
                                  ('2027-05-30', True), ('2027-05-31', False), ('2027-06-04', False)]:
                self.assertEqual(active(p, date.fromisoformat(day)), expected, day)
        bad = fixture.replace('hasta el 31/05/2027', 'hasta el 31/05/2027 excepto feriados')
        held, state = parse(item, bad, date(2026, 12, 28))
        self.assertFalse(held)
        self.assertIn('unsupported validity', state)

    def test_luisito_renewed_document_not_monthly(self):
        with open('outputs/sudameris_promociones.csv', encoding='utf-8-sig') as file:
            source = next(r for r in csv.DictReader(file) if r['Comercio/Promocion'] == 'LUISITO')
        self.assertIn(LUISITO_PDF, source['Bases y condiciones URL'])
        reviews = json.loads(Path('data/sudameris_document_reviews.json').read_text(encoding='utf-8'))
        review = next(r for r in reviews if r['pdf'] == LUISITO_PDF)
        self.assertEqual(review['sha256'], LUISITO_HASH)
        # Isolate document transport in the test: production still verifies bytes.
        class Response:
            content = b'fixture'
            def raise_for_status(self): pass
        with patch('build_sudameris_table.requests.get', return_value=Response()) as request:
            with patch('build_sudameris_table.hashlib.sha256') as digest:
                digest.return_value.hexdigest.return_value = LUISITO_HASH
                rows = reviewed_document_rows(source)
            request.assert_called_once_with(LUISITO_PDF, timeout=45)
        self.assertEqual(len(rows), 1)
        row = rows[0]
        self.assertEqual(row['URL fuente actual'], LUISITO_PDF)
        self.assertNotIn('mensual', row['Montos / topes'].casefold())
        self.assertIn('POS/VPOS', row['Detalle'])
        p = normalize_row('Sudameris', row)
        self.assertEqual(p['promotion_days'], ['martes'])
        self.assertEqual(p['source_verification'], 'official_document')
        self.assertEqual(p['percentages'], ["20%"])
        terms = normalize_terms(p)
        self.assertEqual(terms['starts_on'], '2026-12-01')
        self.assertEqual(terms['ends_on'], '2027-05-31')
        self.assertEqual([(x['kind'], x['amount'], x['period']) for x in terms['limits']], [('purchase', 1000000, None)])
        self.assertTrue(active(p, date(2026, 12, 29)))
        self.assertFalse(active(p, date(2026, 12, 28)))
        old = {**row, 'Vigencia': 'Desde 2026-05-26 hasta 2026-11-30'}
        self.assertEqual(retain_unconfirmed_rows(rows, [old]), rows)
