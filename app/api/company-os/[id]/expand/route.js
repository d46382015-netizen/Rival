const { expandCompany } = require("../../../../../lib/company-os");
export async function POST(req,{params}){
  try {
    const { id } = await params;
    return Response.json(expandCompany(id), { status:201 });
  } catch(e){ return Response.json({ error:e.message }, { status:400 }); }
}
