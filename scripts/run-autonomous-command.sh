#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
TARGET_REVENUE="${TARGET_REVENUE:-150000}"
MAX_RUNS="${MAX_RUNS:-5}"
OPERATE_REVENUE="${OPERATE_REVENUE:-7140}"
curl -s -X POST "$BASE/api/autonomous-command" \
  -H "Content-Type: application/json" \
  -d "{\"targetRevenue\":$TARGET_REVENUE,\"maxRuns\":$MAX_RUNS,\"operateRevenue\":$OPERATE_REVENUE}"
echo
