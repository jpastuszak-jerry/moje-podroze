import unittest
from unittest.mock import patch

import stats


class StatsCacheTests(unittest.TestCase):
    def setUp(self):
        stats.clear_stats_cache()

    def tearDown(self):
        stats.clear_stats_cache()

    def test_stats_payload_reuses_cache_until_db_write_version_changes(self):
        calls = []
        versions = iter([0, 0, 1])

        def build_payload(year):
            calls.append(year)
            return {'year': year, 'call': len(calls), 'items': []}

        with (
            patch.object(stats, 'STATS_CACHE_TTL_SECONDS', 30),
            patch.object(stats, 'get_db_write_version', side_effect=lambda: next(versions)),
            patch.object(stats, '_build_stats_payload', side_effect=build_payload),
        ):
            first = stats._stats_payload(2025)
            first['items'].append('mutated outside cache')
            second = stats._stats_payload(2025)
            third = stats._stats_payload(2025)

        self.assertEqual(first['call'], 1)
        self.assertEqual(second['call'], 1)
        self.assertEqual(second['items'], [])
        self.assertEqual(third['call'], 2)
        self.assertEqual(calls, [2025, 2025])

    def test_stats_cache_retains_multiple_years_for_same_write_version(self):
        calls = []

        def build_payload(year):
            calls.append(year)
            return {'year': year, 'call': len(calls)}

        with (
            patch.object(stats, 'STATS_CACHE_TTL_SECONDS', 30),
            patch.object(stats, 'get_db_write_version', return_value=7),
            patch.object(stats, '_build_stats_payload', side_effect=build_payload),
        ):
            all_first = stats._stats_payload(None)
            y2025 = stats._stats_payload(2025)
            y2024 = stats._stats_payload(2024)
            all_second = stats._stats_payload(None)
            y2025_second = stats._stats_payload(2025)

        self.assertEqual(calls, [None, 2025, 2024])
        self.assertEqual(all_first, all_second)
        self.assertEqual(y2025, y2025_second)
        self.assertEqual(y2024['year'], 2024)

    def test_multi_currency_rankings_do_not_mix_currencies_and_include_trip_ids(self):
        import stats_hall_of_fame

        fake_travels = [
            {
                'id': 10, 'name': 'Praga', 'start_date': '2025-03-01', 'end_date': '2025-03-02',
                'amount': 5000, 'currency': 'CZK', 'rating': 4.0, 'number_of_flights': 0,
                'has_photo_album': False, 'is_description_complete': True, 'purpose': 'Weekend',
            },
            {
                'id': 11, 'name': 'Sycylia', 'start_date': '2025-06-01', 'end_date': '2025-06-05',
                'amount': 4000, 'currency': 'PLN', 'rating': 5.0, 'number_of_flights': 2,
                'has_photo_album': True, 'is_description_complete': True, 'purpose': 'Wakacje',
            },
            {
                'id': 12, 'name': 'Tatry', 'start_date': '2025-08-01', 'end_date': '2025-08-03',
                'amount': 1500, 'currency': 'PLN', 'rating': 4.5, 'number_of_flights': 0,
                'has_photo_album': False, 'is_description_complete': True, 'purpose': 'Wakacje',
            },
        ]

        def fake_query(sql, params=(), one=False):
            if 'COUNT(DISTINCT c.id) AS countries' in sql:
                return {'countries': 2, 'visited_locations': 3}
            if 'JOIN travel_locations' in sql or 'FROM travel_locations' in sql:
                return []
            if 'FROM travels' in sql:
                return fake_travels
            return []

        with (
            patch.object(stats, 'query', side_effect=fake_query),
            patch.object(stats_hall_of_fame, 'query', side_effect=fake_query),
        ):
            period, _, _, _ = stats._period_base(2025)
            hof = stats_hall_of_fame._hall_of_fame()

        # Dominant currency is PLN (2 trips vs 1 in CZK): 5000 CZK must not beat 4000 PLN!
        self.assertEqual(hof['priciest']['id'], 11)
        self.assertEqual(hof['priciest']['currency'], 'PLN')
        self.assertEqual(hof['priciest']['currencies_count'], 2)

        by_cur = {g['currency']: g['items'] for g in period['top_expensive_by_currency']}
        self.assertEqual(list(by_cur.keys()), ['PLN', 'CZK'])
        self.assertEqual([item['id'] for item in by_cur['PLN']], [11, 12])
        self.assertEqual([item['id'] for item in by_cur['CZK']], [10])
        self.assertEqual(period['top_expensive'][0]['id'], 11)
        self.assertEqual(period['cost_per_day'][0]['id'], 11)


if __name__ == '__main__':
    unittest.main()
