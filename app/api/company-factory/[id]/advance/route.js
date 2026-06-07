const { advanceCompany } = require("../../../../../lib/company-factory");

export async function POST(req, { params }) {
  try {
    const { id } = await params;
    return Response.json({ company: advanceCompany(id) }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
