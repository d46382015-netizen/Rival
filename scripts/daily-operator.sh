#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
curl -s -X POST "$BASE/api/operator-daily"
echo
