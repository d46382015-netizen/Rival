#!/usr/bin/env bash
set -e

BASE="${BASE:-http://localhost:3000}"
CITY="${CITY:-La Crosse}"
NICHE="${NICHE:-HVAC}"
REVENUE="${REVENUE:-7140}"

echo "Creating merchant..."
MERCHANT=$(curl -s -X POST "$BASE/api/merchants" \
-H "Content-Type: application/json" \
-d "{
\"name\":\"${CITY} ${NICHE} Partner\",
\"city\":\"${CITY}\",
\"category\":\"${NICHE}\",
\"contact\":\"merchant@${CITY}.local\",
\"offer\":\"${NICHE} service leads\"
}")

echo "$MERCHANT"

echo "Creating lead..."
LEAD=$(curl -s -X POST "$BASE/api/leads" \
-H "Content-Type: application/json" \
-d "{
\"name\":\"Test Customer\",
\"contact\":\"customer@example.com\",
\"need\":\"Need ${NICHE} service urgently\",
\"city\":\"${CITY}\",
\"category\":\"${NICHE}\"
}")

echo "$LEAD"

echo ""
echo "Revenue cycle seeded."
echo "Open:"
echo "$BASE/dashboard"
echo "$BASE/merchants"
echo "$BASE/leads"
echo "$BASE/revenue-assets"
