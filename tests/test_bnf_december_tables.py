import unittest
from scrapers.extract_bnf import BNF_BASE, benefit_rows, official_pdf_link
from promo_backend.normalize import normalize_row
from promo_backend.quality import deduplicate

URL = BNF_BASE + '/uploads/current.pdf'
TEXT = '''Vigencia: Jueves 03, 10, 17, 24, 31 de diciembre de 2026
Beneficios y Porcentajes promocionales:
Tarjeta % Reintegro % Adicional - QR Tope de compra Tope de reintegro
Visa Clásica BNF 15% 5% Gs. 1.000.000 Gs. 200.000
Visa Oro y Platinum BNF 25% 5% Gs. 1.500.000 Gs. 450.000
Obs.: Por cuenta, titular y adicionales de forma conjunta.
Condiciones de Aplicación y Procesamiento: Pago con tarjeta física o pago QR en POS de Bancard.
Exclusiones: No aplica a tarjetas de débito ni compras financiadas.
Listado de locales de Fixture adheridos.'''

class BnfDecemberTests(unittest.TestCase):
    def parse(self, text=TEXT):
        return benefit_rows({'categoria':'Supermercados','dia':'Todos los días','pdf':URL},text,[{'merchant_name':'Fixture'}])

    def test_wrapped_official_pdf_link(self):
        for desc in ['[Ver](\n/uploads/current.pdf)\n\n','[Ver](/uploads/current.pdf )','[Ver](https://bnf.gov.py/uploads/current.pdf)']:
            self.assertEqual(official_pdf_link(desc),URL)
        for desc in ['[Ver](https://bnf.gov.py.example.com/uploads/current.pdf)','[Ver](/uploads/a.pdf) [Ver](/uploads/b.pdf)','[Ver](/uploads/current.docx)']:
            self.assertIsNone(official_pdf_link(desc))

    def test_qr_increment_tiers_caps_and_validity(self):
        rows=self.parse()
        self.assertEqual(len(rows),2)
        terms=deduplicate([normalize_row('BNF',row) for row in rows])[0]
        self.assertEqual([r['benefit_summary'] for r in terms],[
            '15% de reintegro con tarjeta física; 20% de reintegro con QR',
            '25% de reintegro con tarjeta física; 30% de reintegro con QR'])
        self.assertEqual([r['terms']['starts_on'] for r in terms],['2026-12-03']*2)
        self.assertEqual([r['terms']['ends_on'] for r in terms],['2026-12-31']*2)
        self.assertEqual([r['promotion_days'] for r in terms],[['jueves']]*2)
        self.assertEqual([{x['kind']:x['amount'] for x in r['terms']['limits']} for r in terms],[{'purchase':1000000,'refund':200000},{'purchase':1500000,'refund':450000}])
        for row in rows:
            self.assertIn('Tope de reintegro mensual máximo con QR',row['Detalle'])
            self.assertIn('de forma conjunta',row['Detalle'])

    def test_qr_unknown_or_contradictory_fails_closed(self):
        for text in [TEXT.replace('450.000','500.000'),TEXT.replace('tarjeta física o pago QR','otro medio'),TEXT.replace('% Adicional - QR','% desconocido')]:
            with self.assertRaises(ValueError): self.parse(text)
