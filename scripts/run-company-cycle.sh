#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
CITY="${CITY:-La Crosse}"
INDUSTRY="${INDUSTRY:-HVAC}"
REVENUE="${REVENUE:-7140}"

curl -s -X POST "$BASE/api/company-cycle" \
  -H "Content-Type: application/json" \
  -d "{\"city\":\"$CITY\",\"industry\":\"$INDUSTRY\",\"revenue\":$REVENUE}"
echo
