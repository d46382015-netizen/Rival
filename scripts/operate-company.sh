#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
COMPANY_ID="${COMPANY_ID:?Set COMPANY_ID}"
REVENUE="${REVENUE:-7140}"
curl -s -X POST "$BASE/api/company-os/$COMPANY_ID/operate" \
  -H "Content-Type: application/json" \
  -d "{\"revenue\":$REVENUE,\"plan\":\"starter\"}"
echo
