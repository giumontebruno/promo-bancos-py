import unittest

from scrapers.build_gnb_live_offers import build_rows, category


class GnbCategoryTests(unittest.TestCase):
    def test_compumarket_is_technology_not_puma_fuel(self):
        self.assertEqual(category("CompuMarket", "Hasta 12 cuotas sin intereses todos los dias."), "Tecnolog\u00eda")
        rows, _ = build_rows()
        matches = [row for row in rows if row["Variante"] == "gnb-364-0"]
        self.assertEqual([row["Categoria"] for row in matches], ["Tecnolog\u00eda"])

    def test_puma_fuel_brand_still_classifies(self):
        self.assertEqual(category("Puma Energy", "12 cuotas sin intereses"), "Combustible")
