const { readDB, createInvoice } = require("../../../lib/store");
export async function GET(){ const db=readDB(); return Response.json({ invoices: db.invoices || [], metrics: db.metrics || {} }); }
export async function POST(req){ try { return Response.json({ invoice:createInvoice(await req.json()) }, {status:201}); } catch(err){ return Response.json({error:err.message},{status:400}); } }
