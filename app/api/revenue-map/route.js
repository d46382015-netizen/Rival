const { scoreRevenueRoutes, getRevenueMap } = require("../../../lib/store");

export async function GET() {
  scoreRevenueRoutes();
  return Response.json(getRevenueMap());
}
