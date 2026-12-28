"""Regression tests for explicit bank suspension and independent map rebuild."""
import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from promo_backend import run_all as runner


class SuspendedSourceTests(unittest.TestCase):
    def test_explicit_suspension_keeps_history_without_fake_attempt(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / 'public').mkdir()
            (root / 'outputs').mkdir()
            (root / 'public/promotion-suspensions.json').write_text('{"banks":["ueno bank"]}')
            previous = {'ueno bank': {'status': 'failed', 'checked_at': '2026-11-30T20:27:49Z',
                                      'attempted_at': '2026-12-27T14:29:30Z',
                                      'records': 338, 'coverage_complete': True, 'failed_step': 'old'}}
            status = root / 'public/source_status.json'
            status.write_text(json.dumps(previous))
            history = root / 'outputs/ueno_beneficios_por_categoria.csv'
            history.write_text('Comercio\nArchived offer\n')
            with patch.object(runner, 'ROOT', root), patch.object(runner, 'run_step') as run, \
                 patch.object(runner.sys, 'argv', ['run_all.py', 'ueno']):
                self.assertEqual(runner.main(), 0)
                run.assert_called_once_with('promo_backend/normalize.py')
            row = json.loads(status.read_text())['ueno bank']
            self.assertEqual(row['status'], 'suspended')
            self.assertEqual(row['records'], 338)
            self.assertFalse(row['coverage_complete'])
            self.assertEqual(row['attempted_at'], previous['ueno bank']['attempted_at'])
            self.assertEqual(row['checked_at'], previous['ueno bank']['checked_at'])
            self.assertNotIn('failed_step', row)
            self.assertEqual(history.read_text(), 'Comercio\nArchived offer\n')

    def test_live_failure_cannot_keep_old_complete_coverage(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / 'public').mkdir()
            (root / 'outputs').mkdir()
            status = root / 'public/source_status.json'
            status.write_text(json.dumps({'GNB': {'status': 'fetched', 'coverage_complete': True}}))
            def run(script):
                if script == 'scrapers/extract_gnb.py':
                    raise subprocess.CalledProcessError(1, script)
            with patch.object(runner, 'ROOT', root), patch.object(runner, 'run_step', side_effect=run), \
                 patch.object(runner.sys, 'argv', ['run_all.py', 'gnb']):
                self.assertEqual(runner.main(), 1)
            self.assertFalse(json.loads(status.read_text())['GNB']['coverage_complete'])


class LocationTransactions(unittest.TestCase):
    def test_map_keeps_completed_inventory_if_google_fails(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / 'public').mkdir()
            (root / 'outputs').mkdir()
            csv, js = root / 'outputs/locations.csv', root / 'public/locations.json'
            csv.write_text('old csv')
            js.write_text('old json')
            def run(script):
                if script.endswith('build_locations.py'):
                    csv.write_text('rebuilt csv')
                    js.write_text('rebuilt json')
                elif script.endswith('enrich_locations_google.py'):
                    js.write_text('incomplete google result')
                    raise subprocess.CalledProcessError(1, script)
            with patch.object(runner, 'ROOT', root), patch.object(runner, 'run_step', side_effect=run):
                self.assertEqual(runner.refresh_locations(), ['location_enrichment'])
            self.assertEqual(csv.read_text(), 'rebuilt csv')
            self.assertEqual(js.read_text(), 'rebuilt json')

    def test_map_failed_inventory_retains_prior_catalog(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / 'public').mkdir()
            (root / 'outputs').mkdir()
            csv, js = root / 'outputs/locations.csv', root / 'public/locations.json'
            csv.write_text('old csv')
            js.write_text('old json')
            def run(script):
                js.write_text('partial build')
                raise subprocess.CalledProcessError(1, script)
            with patch.object(runner, 'ROOT', root), patch.object(runner, 'run_step', side_effect=run) as step:
                self.assertEqual(runner.refresh_locations(), ['location_inventory'])
                step.assert_called_once_with('scrapers/build_locations.py')
            self.assertEqual(csv.read_text(), 'old csv')
            self.assertEqual(js.read_text(), 'old json')


if __name__ == '__main__':
    unittest.main()


class ZeroBudgetMapTests(unittest.TestCase):
    def test_zero_budget_does_not_require_key_or_touch_map(self):
        import sys
        sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scrapers'))
        import enrich_locations_google as enrichment
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            with patch.object(enrichment, 'ROOT', root), patch.object(enrichment, 'LIMIT', 0), \
                 patch.object(enrichment, 'GOOGLE_KEY', None), patch.object(enrichment, 'load_json') as read, \
                 patch.object(enrichment, 'google_text_search') as request:
                enrichment.main()
                request.assert_not_called()
                read.assert_not_called()
            report = json.loads((root / 'outputs/google_enrichment_report.json').read_text())
            self.assertEqual(report['attempted'], 0)
            self.assertEqual(report['skipped'], 'zero_lookup_budget')
