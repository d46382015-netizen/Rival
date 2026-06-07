const { realMetrics } = require("../../../lib/real-metrics");
export async function GET(){ return Response.json(realMetrics()); }
