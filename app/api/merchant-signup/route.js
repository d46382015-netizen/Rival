const { merchantSignup } = require("../../../lib/revenue-assets");
export async function POST(req){ try { return Response.json({ merchant:merchantSignup(await req.json()) }, {status:201}); } catch(e){ return Response.json({error:e.message},{status:400}); } }
