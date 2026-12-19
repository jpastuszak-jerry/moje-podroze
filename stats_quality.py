"""Data-quality aggregations for the stats dashboard."""

from core import query
from stats_common import _travel_period_clause


def _data_quality(year=None, limit=8):
    main_clause, main_params = _travel_period_clause(year, 't')
    rows = [dict(r) for r in query(f"""
        SELECT t.*,
               COUNT(l.id) AS loc_count
        FROM travels t
        LEFT JOIN travel_locations tl ON tl.travel_id = t.id
        LEFT JOIN locations l ON l.id = tl.location_id AND l.deleted_at IS NULL
        WHERE {main_clause}
        GROUP BY t.id
        ORDER BY t.start_date DESC
    """, main_params)]

    checks = [
        ('missing_cost', 'brak kosztu', lambda t: float(t.get('amount') or 0) <= 0),
        ('missing_rating', 'brak oceny', lambda t: t.get('rating') is None),
        ('missing_locations', 'brak miejsc', lambda t: int(t.get('loc_count') or 0) == 0),
        ('missing_reflections', 'brak wspomnień', lambda t: not (t.get('reflections') or '').strip()),
        ('missing_album', 'brak albumu', lambda t: not t.get('has_photo_album')),
        ('incomplete_description', 'opis niekompletny', lambda t: not t.get('is_description_complete')),
    ]
    counts = {key: 0 for key, _, _ in checks}
    needs_attention = []

    for t in rows:
        missing = []
        for key, label, predicate in checks:
            if predicate(t):
                counts[key] += 1
                missing.append(label)
        if missing:
            needs_attention.append({
                'id': t['id'],
                'name': t.get('name') or '(bez nazwy)',
                'start_date': str(t['start_date']) if t.get('start_date') else None,
                'missing': missing,
                'missing_keys': [key for key, _, predicate in checks if predicate(t)],
                'missing_count': len(missing),
            })

    needs_attention.sort(key=lambda t: (t['missing_count'], t['start_date'] or ''), reverse=True)
    complete_count = len(rows) - len(needs_attention)
    if limit is not None:
        needs_attention = needs_attention[:limit]
    return {
        'total': len(rows),
        'complete': complete_count,
        'counts': counts,
        'needs_attention': needs_attention,
        'labels': {key: label for key, label, _ in checks},
    }


def _location_data_quality():
    row = query("""
        WITH visited_locations AS (
            SELECT l.id AS location_id
            FROM travel_locations tl
            JOIN locations l ON l.id = tl.location_id AND l.deleted_at IS NULL
            JOIN travels t ON t.id = tl.travel_id AND t.deleted_at IS NULL
            UNION
            SELECT parent.id AS location_id
            FROM travel_locations tl
            JOIN locations child ON child.id = tl.location_id AND child.deleted_at IS NULL
            JOIN locations parent ON parent.id = child.parent_location_id AND parent.deleted_at IS NULL
            JOIN travels t ON t.id = tl.travel_id AND t.deleted_at IS NULL
        )
        SELECT COUNT(*)::int AS total,
               COUNT(*) FILTER (WHERE l.latitude IS NULL OR l.longitude IS NULL)::int AS missing_gps,
               COUNT(*) FILTER (WHERE NULLIF(BTRIM(COALESCE(l.address, '')), '') IS NULL)::int AS missing_address,
               COUNT(*) FILTER (WHERE NULLIF(BTRIM(COALESCE(l.notes, '')), '') IS NULL)::int AS missing_notes,
               COUNT(*) FILTER (WHERE vl.location_id IS NULL)::int AS not_visited,
               COUNT(*) FILTER (
                   WHERE l.latitude IS NOT NULL
                     AND l.longitude IS NOT NULL
                     AND NULLIF(BTRIM(COALESCE(l.address, '')), '') IS NOT NULL
                     AND NULLIF(BTRIM(COALESCE(l.notes, '')), '') IS NOT NULL
                     AND vl.location_id IS NOT NULL
               )::int AS complete
        FROM locations l
        LEFT JOIN visited_locations vl ON vl.location_id = l.id
        WHERE l.deleted_at IS NULL
    """, one=True) or {}

    return {
        'total': int(row.get('total') or 0),
        'complete': int(row.get('complete') or 0),
        'counts': {
            'missing_gps': int(row.get('missing_gps') or 0),
            'missing_address': int(row.get('missing_address') or 0),
            'missing_notes': int(row.get('missing_notes') or 0),
            'not_visited': int(row.get('not_visited') or 0),
        },
        'labels': {
            'missing_gps': 'Bez GPS',
            'missing_address': 'Bez adresu/opisu',
            'missing_notes': 'Bez notatek',
            'not_visited': 'Bez wizyt',
        },
    }
