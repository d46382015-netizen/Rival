const { readDB, createCommission } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ commissions: db.commissions || [], metrics: db.metrics || {} });
}

export async function POST(req) {
  try {
    const commission = createCommission(await req.json());
    return Response.json({ commission }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
