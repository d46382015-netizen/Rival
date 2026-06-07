#!/usr/bin/env bash
set -e
BASE="${BASE:-http://localhost:3000}"

curl -s -X POST "$BASE/api/merchants" -H "Content-Type: application/json" -d '{"name":"Onalaska Eats Partner","city":"Onalaska","category":"food delivery","contact":"owner@onalaskaeats.local","offer":"Fast local restaurant ordering, delivery coordination, and customer follow-up."}' >/dev/null
curl -s -X POST "$BASE/api/merchants" -H "Content-Type: application/json" -d '{"name":"La Crosse Home Pros","city":"La Crosse","category":"home services","contact":"dispatch@lacrossehomepros.local","offer":"Home service intake, quote routing, and emergency provider coordination."}' >/dev/null
curl -s -X POST "$BASE/api/leads" -H "Content-Type: application/json" -d '{"name":"Test Customer","contact":"test@example.com","need":"I need food delivery tonight near Onalaska.","city":"Onalaska","category":"food delivery"}' >/dev/null

echo "Seeded Rival with real merchants and a lead."
