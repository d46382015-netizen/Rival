const { readDB, createLead } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ leads: db.leads || [], metrics: db.metrics || {} });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const lead = createLead(body);
    return Response.json({ lead }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
