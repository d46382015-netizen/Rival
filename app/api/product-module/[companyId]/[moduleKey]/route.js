const { executeModule } = require("../../../../../lib/product-executor");

export async function GET(req,{params}) {
  const { companyId, moduleKey } = await params;
  return Response.json(executeModule(companyId, moduleKey, { source:"GET verification" }));
}

export async function POST(req,{params}) {
  try {
    const { companyId, moduleKey } = await params;
    const body = await req.json().catch(()=>({}));
    return Response.json(executeModule(companyId, moduleKey, body), { status:201 });
  } catch(e) {
    return Response.json({ error:e.message }, { status:400 });
  }
}
