#!/usr/bin/env bash
set -e
node -c lib/product-executor.js
test -f app/product-executor/page.jsx
test -f app/api/product-module/route.js
test -f app/api/product-module/[companyId]/[moduleKey]/route.js
echo "product executor verified"
