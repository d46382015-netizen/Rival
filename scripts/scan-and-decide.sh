#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
CITY="${CITY:-Onalaska}"

curl -s -X POST "$BASE/api/markets/scan" -H "Content-Type: application/json" -d "{\"city\":\"$CITY\"}" >/dev/null
curl -s "$BASE/api/revenue-map" >/dev/null
curl -s -X POST "$BASE/api/twin-decisions" >/dev/null
echo "Scanned market, scored revenue routes, updated genome, generated Twin decision."
