const { createRevenueAsset, listRevenueAssets } = require("../../../lib/revenue-assets");
export async function GET(){ return Response.json(listRevenueAssets()); }
export async function POST(req){ try { return Response.json({ asset:createRevenueAsset(await req.json()) }, {status:201}); } catch(e){ return Response.json({error:e.message},{status:400}); } }
