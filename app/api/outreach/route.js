const { readDB, writeDB, logEvent } = require("../../../lib/store");

export async function GET() {
  const db = readDB();
  return Response.json({ outreachQueue: db.outreachQueue || [], metrics: db.metrics || {} });
}

export async function POST(req) {
  const body = await req.json();
  const db = readDB();
  const item = (db.outreachQueue || []).find(x => x.id === body.id);
  if (!item) return Response.json({ error: "Outreach item not found" }, { status: 404 });
  item.status = body.status || item.status;
  item.reply = body.reply || item.reply || "";
  item.updatedAt = new Date().toISOString();
  writeDB(db);
  logEvent("outreach.updated", { id: item.id, status: item.status });
  return Response.json(item);
}
