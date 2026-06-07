#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
TARGET_REVENUE="${TARGET_REVENUE:-100000}"
MAX_RUNS="${MAX_RUNS:-10}"
OPERATE_REVENUE="${OPERATE_REVENUE:-7140}"

curl -s -X POST "$BASE/api/portfolio-runner" \
  -H "Content-Type: application/json" \
  -d "{\"targetRevenue\":$TARGET_REVENUE,\"maxRuns\":$MAX_RUNS,\"operateRevenue\":$OPERATE_REVENUE}"
echo
