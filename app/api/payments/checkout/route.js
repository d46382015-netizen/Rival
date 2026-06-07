const { fakeCheckout } = require("../../../../lib/store");
export async function GET(req){
  const url = new URL(req.url);
  try { fakeCheckout(url.searchParams.get("invoiceId")); } catch {}
  return Response.redirect(new URL("/merchant-portal", req.url));
}
