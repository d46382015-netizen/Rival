const { readDB, createEvidence } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ evidence: db.evidence || [], metrics: db.metrics || {} });
}

export async function POST(req) {
  try { return Response.json({ evidence: createEvidence(await req.json()) }, { status: 201 }); }
  catch (err) { return Response.json({ error: err.message }, { status: 400 }); }
}
