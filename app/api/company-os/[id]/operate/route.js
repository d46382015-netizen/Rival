const { operateCompany } = require("../../../../../lib/company-os");
export async function POST(req,{params}){
  try {
    const { id } = await params;
    const body = await req.json().catch(()=>({}));
    return Response.json(operateCompany(id, body), { status:201 });
  } catch(e){ return Response.json({ error:e.message }, { status:400 }); }
}
