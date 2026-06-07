const { complianceState, addApproval, addOptOut } = require("../../../lib/compliance");

export async function GET() {
  return Response.json(complianceState());
}

export async function POST(req) {
  try {
    const body = await req.json();
    if (body.kind === "optout") return Response.json(addOptOut(body), { status: 201 });
    return Response.json(addApproval(body), { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
