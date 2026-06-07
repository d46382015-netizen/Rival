#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
curl -fsS "$BASE/api/health" >/dev/null
curl -fsS "$BASE/api/real-metrics" >/dev/null
curl -fsS "$BASE/api/product-module" >/dev/null
echo "healthcheck passed"
