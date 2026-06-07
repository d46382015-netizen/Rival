const { routeLeadToMerchant } = require("../../../lib/store");

export async function GET(req) {
  const url = new URL(req.url);
  routeLeadToMerchant({
    leadId: url.searchParams.get("leadId"),
    merchantId: url.searchParams.get("merchantId")
  });
  return Response.redirect(new URL("/routes", req.url));
}
