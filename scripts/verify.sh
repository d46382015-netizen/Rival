#!/usr/bin/env bash
set -e
node -c lib/store.js
npm run lint || true
node tests/smoke.mjs
