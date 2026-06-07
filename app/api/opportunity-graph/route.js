const { buildOpportunityGraph, getCapitalIntelligence } = require("../../../lib/opportunity");

export async function GET() {
  return Response.json(getCapitalIntelligence());
}

export async function POST(req) {
  try {
    return Response.json(buildOpportunityGraph(await req.json()), { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
