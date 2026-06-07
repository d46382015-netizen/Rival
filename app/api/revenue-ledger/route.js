const { getLedger } = require("../../../lib/company-os");
export async function GET(){ return Response.json(getLedger()); }
