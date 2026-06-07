const { buildCompany, listBuiltCompanies } = require("../../../lib/company-builder");
export async function GET(){ return Response.json(listBuiltCompanies()); }
export async function POST(req){
  try { return Response.json(buildCompany(await req.json()), {status:201}); }
  catch(e){ return Response.json({error:e.message}, {status:400}); }
}
