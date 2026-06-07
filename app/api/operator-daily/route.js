const { readDB, runDailyOperator } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ runs: db.dailyOperatorRuns || [], metrics: db.metrics || {} });
}

export async function POST() {
  try {
    return Response.json(runDailyOperator(), { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
