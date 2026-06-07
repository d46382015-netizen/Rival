const { readDB, createEnterprise } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({
    companies: db.companies || [],
    websites: db.websites || [],
    apps: db.apps || [],
    enterprises: db.enterprises || [],
    metrics: db.metrics || {}
  });
}

export async function POST(req) {
  try {
    const result = createEnterprise(await req.json());
    return Response.json(result, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
