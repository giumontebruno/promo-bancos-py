import unittest
from bs4 import BeautifulSoup
from scrapers.extract_itau import benefit_identity

CATEGORY = "https://www.itau.com.py/beneficios2/categoria/9"


class ItauCardIdentityTests(unittest.TestCase):
    @staticmethod
    def parse(onclick):
        html = f'<a class="item-oferta" onclick="{onclick}"><h6>Merchant</h6></a>'
        card = BeautifulSoup(html, "html.parser").select_one("a.item-oferta")
        return benefit_identity(card, CATEGORY)

    def test_live_womensecret_escaped_apostrophe(self):
        self.assertEqual(
            self.parse("buscar('10875','30040','Women&#39;secret')"),
            ("10875", "30040", "Women'secret"),
        )

    def test_existing_merchant(self):
        self.assertEqual(
            self.parse("buscar('10875','31792','Jack &amp; Jones')"),
            ("10875", "31792", "Jack & Jones"),
        )

    def test_formatting_and_double_quotes(self):
        self.assertEqual(
            self.parse(" buscar( &quot;17041&quot; , '32051', 'H&amp;M (PY)' ); "),
            ("17041", "32051", "H&M (PY)"),
        )

    def test_unverified_card_refused(self):
        for onclick in ("", "other('1','2','x')", "buscar('1&amp;bad','2','x')",
                        "buscar('1','2?','x')", "buscar('1','2','x') + other()"):
            with self.subTest(onclick=onclick), self.assertRaisesRegex(ValueError, "preserving previous export"):
                self.parse(onclick)
