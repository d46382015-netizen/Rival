#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"
TYPE="${TYPE:-saas}"
NAME="${NAME:?Set NAME}"
CUSTOMER="${CUSTOMER:?Set CUSTOMER}"
PROBLEM="${PROBLEM:?Set PROBLEM}"
OFFER="${OFFER:?Set OFFER}"
PRICING="${PRICING:-$49/mo starter, $199/mo growth, $999/mo enterprise}"
curl -s -X POST "$BASE/api/company-builder" \
  -H "Content-Type: application/json" \
  -d "{\"type\":\"$TYPE\",\"name\":\"$NAME\",\"customer\":\"$CUSTOMER\",\"problem\":\"$PROBLEM\",\"offer\":\"$OFFER\",\"pricing\":\"$PRICING\"}"
echo
