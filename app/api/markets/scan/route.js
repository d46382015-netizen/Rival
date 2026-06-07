const { scanMarkets } = require("../../../../lib/store");

export async function POST(req) {
  try { return Response.json(scanMarkets(await req.json()), { status: 201 }); }
  catch (err) { return Response.json({ error: err.message }, { status: 400 }); }
}
