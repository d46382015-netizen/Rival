#!/usr/bin/env bash
set -e

BASE="${BASE:-http://localhost:3000}"
COMPANY_ID="${COMPANY_ID:-$(node -e 'const {readDB}=require("./lib/store"); console.log((readDB().builtCompanies||[])[0]?.id||"")')}"

if [ -z "$COMPANY_ID" ]; then
  echo "No built company found. Run scripts/build-company.sh first."
  exit 1
fi

MODULES="${MODULES:-$(COMPANY_ID="$COMPANY_ID" node -e 'const {readDB}=require("./lib/store"); const db=readDB(); const id=process.env.COMPANY_ID; console.log((db.productModules||[]).filter(m=>m.companyId===id).map(m=>m.key).join(" "))')}"

if [ -z "$MODULES" ]; then
  echo "No modules found for $COMPANY_ID"
  node -e 'const {readDB}=require("./lib/store"); const db=readDB(); console.log(JSON.stringify({builtCompanies:(db.builtCompanies||[]).map(c=>({id:c.id,name:c.name})), productModules:(db.productModules||[]).slice(0,20).map(m=>({companyId:m.companyId,key:m.key}))}, null, 2))'
  exit 1
fi

for m in $MODULES; do
  echo "Executing $m..."
  curl -s -X POST "$BASE/api/product-module/$COMPANY_ID/$m" \
    -H "Content-Type: application/json" \
    -d "{\"source\":\"script\",\"companyId\":\"$COMPANY_ID\",\"module\":\"$m\"}" >/dev/null
done

echo "Executed modules for $COMPANY_ID"
curl -s "$BASE/api/product-module" | head -c 1000
echo
