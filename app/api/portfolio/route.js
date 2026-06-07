const { getPortfolio } = require("../../../lib/store");
export async function GET(){ return Response.json(getPortfolio()); }
