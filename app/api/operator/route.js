const { readDB, runOperator } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({
    runs: db.operatorRuns || []
  });
}

export async function POST(req) {
  try {
    const result = runOperator(await req.json());
    return Response.json(result, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
