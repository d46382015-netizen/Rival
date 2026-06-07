const { createCompany, listCompanies } = require("../../../lib/company-factory");

export async function GET() {
  return Response.json(listCompanies());
}

export async function POST(req) {
  try {
    return Response.json(createCompany(await req.json()), { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
