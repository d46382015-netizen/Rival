const { createAsset } = require("../../../../lib/store");

export async function POST(req) {
  try {
    const body = await req.json();
    const ideas = Array.isArray(body.ideas) ? body.ideas : [];
    const assets = ideas.filter(Boolean).map(idea => createAsset({ idea }));
    return Response.json({ assets }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
