#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
COMPANY_ID="${COMPANY_ID:?Set COMPANY_ID}"
curl -s -X POST "$BASE/api/company-os/$COMPANY_ID/expand"
echo
