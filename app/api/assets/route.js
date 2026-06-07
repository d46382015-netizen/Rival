const { readDB, createAsset } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ assets: db.assets || [] });
}

export async function POST(req) {
  try {
    const asset = createAsset(await req.json());
    return Response.json({ asset }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
