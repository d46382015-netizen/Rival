const { readDB, makeTwinDecision } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ decisions: db.twinDecisions || [] });
}

export async function POST() {
  try { return Response.json({ decision: makeTwinDecision() }, { status: 201 }); }
  catch (err) { return Response.json({ error: err.message }, { status: 400 }); }
}
