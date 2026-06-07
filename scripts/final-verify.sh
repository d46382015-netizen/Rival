#!/usr/bin/env bash
set -e
node -c lib/store.js
curl -fsS http://localhost:3000/api/health >/dev/null
curl -fsS http://localhost:3000/api/runtime >/dev/null
curl -fsS http://localhost:3000/sitemap.xml >/dev/null
curl -fsS http://localhost:3000/robots.txt >/dev/null
curl -fsS http://localhost:3000/api/export/leads >/dev/null
echo "Rival final verification passed."
