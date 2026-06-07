# Adding Real Merchants + Routing Real Leads

## Real Merchant Intake

Use `/import-merchants`.

CSV format:

name,city,category,contact,offer

Example:

Onalaska Pizza Co,Onalaska,food delivery,owner@example.com,Online ordering and delivery leads

## Real Lead Capture

Use generated local pages:

- `/local/onalaska/food-delivery`
- `/local/la-crosse/home-services`
- `/local/winona/restaurants`

Every submitted form stores a lead in `data/rival-db.json`.

## Routing

Use `/routes`.

Pick a lead and route it to a merchant. Rival stores the route record and updates the lead status.

## Closing Revenue

Use `/leads`.

Mark outcomes won/lost/pending and enter revenue.

## Live Deployment

Push to GitHub, then deploy to Vercel/Netlify/Render.

For Vercel CLI:

npm install -g vercel
vercel
vercel --prod

Before public launch, set:

RIVAL_ADMIN_KEY
RIVAL_PUBLIC_URL
