#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
CITY="${CITY:-La Crosse}"
CATEGORY="${CATEGORY:-hvac}"
LEADS="${LEADS:-20}"
curl -s -X POST "$BASE/api/revenue-assets" \
  -H "Content-Type: application/json" \
  -d "{\"city\":\"$CITY\",\"category\":\"$CATEGORY\",\"expectedLeads\":$LEADS}"
echo
