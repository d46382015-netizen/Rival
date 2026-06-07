const { readDB, generateAutonomousAssets, assetBlueprints } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({
    autopilot: db.autopilot || [],
    blueprints: assetBlueprints,
    assets: (db.assets || []).filter(a => a.autonomous)
  });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const result = generateAutonomousAssets(body);
    return Response.json(result, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
