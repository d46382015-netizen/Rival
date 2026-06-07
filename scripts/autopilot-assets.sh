#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
CITY="${CITY:-Onalaska}"
NICHE="${NICHE:-local commerce}"
COUNT="${COUNT:-8}"

curl -s -X POST "$BASE/api/autopilot" \
  -H "Content-Type: application/json" \
  -d "{\"city\":\"$CITY\",\"niche\":\"$NICHE\",\"count\":$COUNT}"
echo
