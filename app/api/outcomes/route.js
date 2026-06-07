const { readDB, recordOutcome } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ outcomes: db.outcomes || [], metrics: db.metrics || {} });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const result = recordOutcome(body);
    return Response.json(result, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
