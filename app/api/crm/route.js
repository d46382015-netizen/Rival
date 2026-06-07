const { readDB, createCRMDeal } = require("../../../lib/store");
export async function GET(){ const db=readDB(); return Response.json({ deals: db.crm || [], metrics: db.metrics || {} }); }
export async function POST(req){ try { return Response.json({ deal:createCRMDeal(await req.json()) }, {status:201}); } catch(err){ return Response.json({error:err.message},{status:400}); } }
