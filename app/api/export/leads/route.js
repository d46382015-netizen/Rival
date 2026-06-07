const { readDB } = require("../../../../lib/store");

function esc(v) {
  return `"${String(v ?? "").replaceAll('"', '""')}"`;
}

export async function GET() {
  const db = readDB();
  const leads = db.leads || [];
  const header = ["id","name","contact","city","category","status","score","estimatedValue","revenue","need","createdAt"];
  const rows = leads.map(l => header.map(k => esc(l[k])).join(","));
  const csv = [header.join(","), ...rows].join("\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=rival-leads.csv"
    }
  });
}
