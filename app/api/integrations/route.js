const { getIntegrations, setIntegration } = require("../../../lib/integrations");

export async function GET() {
  return Response.json({ integrations: getIntegrations() });
}

export async function POST(req) {
  try {
    return Response.json({ integrations: setIntegration(await req.json()) }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
