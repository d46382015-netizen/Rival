const { advanceRevenueAsset, cloneWinner } = require("../../../../../lib/revenue-assets");
export async function POST(req,{params}){
  try {
    const { id } = await params;
    const body = await req.json().catch(()=>({}));
    if (body.action === "clone") return Response.json(cloneWinner(id), {status:201});
    return Response.json({ asset:advanceRevenueAsset(id, body.action) }, {status:201});
  } catch(e){ return Response.json({error:e.message},{status:400}); }
}
