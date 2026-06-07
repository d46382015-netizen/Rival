#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
IDEA="${IDEA:-Autonomous local commerce company that captures leads and routes them to merchants}"
CITY="${CITY:-Onalaska}"
NICHE="${NICHE:-home services}"

curl -s -X POST "$BASE/api/factory" \
  -H "Content-Type: application/json" \
  -d "{\"idea\":\"$IDEA\",\"city\":\"$CITY\",\"niche\":\"$NICHE\"}"
echo
