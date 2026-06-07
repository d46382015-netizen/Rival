#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
NAME="${NAME:-La Crosse HVAC Network}"
CITY="${CITY:-La Crosse}"
INDUSTRY="${INDUSTRY:-HVAC}"
IDEA="${IDEA:-Operate a local company with website, CRM, billing, lead capture, merchant network, data assets, and expansion plan.}"

curl -s -X POST "$BASE/api/company-factory" \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"$NAME\",\"city\":\"$CITY\",\"industry\":\"$INDUSTRY\",\"idea\":\"$IDEA\"}"
echo
