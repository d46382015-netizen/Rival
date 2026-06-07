const { readDB, createMerchant } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ merchants: db.merchants || [], metrics: db.metrics || {} });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const merchant = createMerchant(body);
    return Response.json({ merchant }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
