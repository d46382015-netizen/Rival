const { matchLead } = require("../../../lib/store");

export async function POST(req) {
  try {
    const body = await req.json();
    const result = matchLead(body.leadId);
    return Response.json(result);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
