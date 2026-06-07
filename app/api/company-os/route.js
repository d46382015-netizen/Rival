const { twinExecutive } = require("../../../lib/company-os");
const { listCompanies } = require("../../../lib/company-factory");
export async function GET(){ return Response.json(listCompanies()); }
export async function POST(){ return Response.json({ decision:twinExecutive() }, { status:201 }); }
