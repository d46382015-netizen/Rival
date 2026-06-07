#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"

curl -s -X POST "$BASE/api/operator" \
-H "Content-Type: application/json" \
-d '{
  "city":"Onalaska",
  "niche":"home services",
  "idea":"Autonomous local commerce network"
}'
echo
