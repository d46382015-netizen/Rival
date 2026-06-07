const { readDB } = require("../../../lib/store");
const { runPortfolioAutopilot } = require("../../../lib/company-os");

export async function GET() {
  const db = readDB();
  return Response.json({ runs: db.portfolioAutopilotRuns || [], metrics: db.metrics || {} });
}

export async function POST(req) {
  try {
    return Response.json(runPortfolioAutopilot(await req.json()), { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
