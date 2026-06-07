const { listMarketplace } = require("../../../lib/company-factory");
export async function GET() { return Response.json(listMarketplace()); }
