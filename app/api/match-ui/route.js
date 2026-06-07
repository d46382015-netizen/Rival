const { matchLead } = require("../../../lib/store");

export async function GET(req) {
  const url = new URL(req.url);
  const leadId = url.searchParams.get("leadId");
  try {
    matchLead(leadId);
  } catch {}
  return Response.redirect(new URL("/leads", req.url));
}
