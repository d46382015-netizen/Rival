const { subscribeMerchant } = require("../../../../lib/store");
const { requireAdmin } = require("../../../../lib/auth");

export async function POST(req) {
  try {
    requireAdmin(req);
    const body = await req.json();
    const merchant = subscribeMerchant(body);
    return Response.json({ merchant });
  } catch (err) {
    return Response.json({ error: err.message }, { status: err.message.includes("Unauthorized") ? 401 : 400 });
  }
}
