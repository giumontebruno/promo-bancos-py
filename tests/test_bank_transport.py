import unittest
from unittest.mock import Mock, patch

import requests

from scrapers.bank_transport import IncompletePayload, load_with_retry
from scrapers.extract_continental import load_merchants
from scrapers.extract_itau import load_detail


DETAIL = "https://www.itau.com.py/beneficios2/Detalle?b=16510&c=30233"
GOOD = "<h2>Totto</h2><li><strong>beneficio:</strong> 6 cuotas sin intereses</li>"
INCOMPLETE = "<h2>Totto</h2><p>Intente más tarde</p>"


class BankTransportTest(unittest.TestCase):
    def setUp(self):
        sleeper = patch("scrapers.bank_transport.time.sleep")
        self.sleep = sleeper.start()
        self.addCleanup(sleeper.stop)

    def test_retries_incomplete_itau_without_weakening_validation(self):
        load = Mock(side_effect=[INCOMPLETE, GOOD])
        raw, parsed = load_detail(load, None, DETAIL)
        self.assertEqual(raw, GOOD)
        self.assertEqual(parsed.h2.get_text(), "Totto")
        self.assertEqual(load.call_count, 2)

    def test_itau_keeps_failure_if_all_responses_are_incomplete(self):
        load = Mock(return_value=INCOMPLETE)
        with self.assertRaises(IncompletePayload):
            load_detail(load, None, DETAIL)
        self.assertEqual(load.call_count, 3)
        self.assertEqual(self.sleep.call_count, 2)

    def test_invalid_itau_cache_fails_without_retries(self):
        load = Mock(return_value=INCOMPLETE)
        with self.assertRaises(IncompletePayload):
            load_detail(load, None, DETAIL, use_cache=True)
        load.assert_called_once()

    def test_continental_recovers_after_connection_reset(self):
        response = Mock()
        response.json.return_value = [{"id": 1626, "nombre": "Innovando"}]
        with patch("scrapers.extract_continental.requests.get",
                   side_effect=[requests.ConnectionError("reset"), response]) as get:
            self.assertEqual(load_merchants(), response.json.return_value)
            self.assertEqual(get.call_count, 2)

    def test_continental_rejects_empty_or_invalid_data(self):
        response = Mock()
        response.json.side_effect = [[], {"message": "Error"}, [{"id": 1}]]
        with patch("scrapers.extract_continental.requests.get", return_value=response):
            with self.assertRaises(IncompletePayload):
                load_merchants()

    def test_continental_recovers_null_name_only_with_agreeing_official_evidence(self):
        item = {"id": 1950, "nombre": None,
                "descripcion": "**Los miércoles, en Supermercado Fernheim.**\n- 20% de reintegro.",
                "logo": {"name": "Supermercado Fernheim"},
                "rubro": {"nombre": "Supermercados"}}
        response = Mock()
        response.json.return_value = [{"id": 1626, "nombre": "Innovando"}, item]
        with patch("scrapers.extract_continental.requests.get", return_value=response):
            rows = load_merchants()
        self.assertEqual(len(rows), 2)
        self.assertEqual(rows[1]["nombre"], "Supermercado Fernheim")
        self.assertEqual(rows[1]["descripcion"], item["descripcion"])
        self.assertIsNone(item["nombre"])
        for wrong in ({**item, "logo": {"name": "Otro comercio"}},
                      {**item, "descripcion": "Otra campaña.\nLos miércoles, en Supermercado Fernheim."},
                      {**item, "logo": None}):
            response.json.return_value = [response.json.return_value[0], wrong]
            with patch("scrapers.extract_continental.requests.get", return_value=response):
                with self.assertRaises(IncompletePayload):
                    load_merchants()

    def test_does_not_retry_access_denial_or_rate_limit(self):
        for code in (403, 429):
            response = requests.Response()
            response.status_code = code
            fn = Mock(side_effect=requests.HTTPError(response=response))
            with self.assertRaises(requests.HTTPError):
                load_with_retry(fn)
            fn.assert_called_once()

    def test_retries_transient_http_response(self):
        response = requests.Response()
        response.status_code = 503
        fn = Mock(side_effect=[requests.HTTPError(response=response), "ok"])
        self.assertEqual(load_with_retry(fn), "ok")
        self.assertEqual(fn.call_count, 2)


if __name__ == "__main__":
    unittest.main()
