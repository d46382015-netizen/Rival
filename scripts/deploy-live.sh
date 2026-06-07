#!/usr/bin/env bash
set -e
npm run build
echo "Build passed."
echo "Deploy with:"
echo "npm install -g vercel && vercel && vercel --prod"
