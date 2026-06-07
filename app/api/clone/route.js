const { readDB, runCloneEngine } = require("../../../lib/store");
export async function GET(){ const db=readDB(); return Response.json({ runs: db.cloneRuns || [], metrics: db.metrics || {} }); }
export async function POST(){ try { return Response.json(runCloneEngine(), {status:201}); } catch(err){ return Response.json({error:err.message},{status:400}); } }
