#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
curl -s -X POST "$BASE/api/assets/bulk" \
  -H "Content-Type: application/json" \
  -d '{"ideas":["Onalaska pizza delivery lead capture asset","La Crosse emergency plumber lead capture asset","Winona restaurants open now SEO asset","Rochester HVAC emergency booking asset","Holmen home services quote request asset"]}'
echo
