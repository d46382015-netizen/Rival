const { allocateCapital } = require("../../../lib/opportunity");

export async function POST(req) {
  try {
    return Response.json(allocateCapital(await req.json()), { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
