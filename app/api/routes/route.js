const { readDB, routeLeadToMerchant } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ routes: db.routes || [] });
}

export async function POST(req) {
  try {
    const result = routeLeadToMerchant(await req.json());
    return Response.json(result, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
