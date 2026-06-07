const { readDB, createVenture } = require("../../../lib/store");

export async function GET() {
  return Response.json(readDB());
}

export async function POST(req) {
  try {
    const body = await req.json();
    const result = createVenture(body);
    return Response.json(result, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
