#!/usr/bin/env bash
set -e

echo "== Rival predeploy check =="

test -f package.json
test -f lib/store.js
test -f app/dashboard/page.jsx
test -f app/api/health/route.js

node -c lib/store.js
node -c lib/company-builder.js
node -c lib/product-executor.js
node -c lib/real-metrics.js
node -c lib/integrations.js
node -c lib/compliance.js

mkdir -p backups
cp data/rival-db.json "backups/rival-db-$(date +%Y%m%d-%H%M%S).json"

find app -name page.jsx -o -name route.js | sort > deploy/routes.txt

echo "Routes:"
wc -l deploy/routes.txt

echo "DB backup created."
echo "Predeploy check passed."
