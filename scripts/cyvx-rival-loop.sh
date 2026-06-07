#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
CITY="${CITY:-Onalaska}"

curl -s -X POST "$BASE/api/opportunity-graph" -H "Content-Type: application/json" -d "{\"city\":\"$CITY\"}" >/dev/null
curl -s -X POST "$BASE/api/allocation" -H "Content-Type: application/json" -d '{"capital":1000}' >/dev/null
curl -s -X POST "$BASE/api/capital" -H "Content-Type: application/json" -d '{"capital":1000}'
echo
