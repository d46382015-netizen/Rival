const { readDB, writeDB, logEvent } = require("../../../lib/store");
const { runPortfolioAutopilot } = require("../../../lib/company-os");

function cashApp(db) {
  return (db.paymentMethods || []).find(m => m.id === "cashapp")?.url || "https://cash.app/$DakotaJonsgaard2";
}

function buildQueue() {
  const db = readDB();
  const pay = cashApp(db);
  db.outreachQueue = db.outreachQueue || [];
  const existing = new Set(db.outreachQueue.map(x => `${x.city}::${x.industry}`.toLowerCase()));

  (db.companiesV2 || [])
    .filter(c => !String(c.city || "").toLowerCase().includes("expansion"))
    .forEach(c => {
      const key = `${c.city}::${c.industry}`.toLowerCase();
      if (existing.has(key)) return;
      db.outreachQueue.unshift({
        id: crypto.randomUUID(),
        companyId: c.id,
        city: c.city,
        industry: c.industry,
        status: "approved_draft",
        channel: "gmail_draft_manual_send",
        searchUrl: `https://www.google.com/maps/search/${encodeURIComponent(`${c.city} ${c.industry} contractors`)}`,
        subject: `${c.city} ${c.industry} lead network`,
        message: `Hey, I’m building a local ${c.industry} lead network for ${c.city}. I can list your business free and route quote requests to you. Priority placement is $49/mo. Pay here: ${pay}. Include "${c.city} ${c.industry}" in the note. Reply CLAIM and I’ll set up your profile.`,
        compliance: ["manual review required", "business-to-business only", "no purchased spam lists", "include honest identity", "stop if they say no"],
        createdAt: new Date().toISOString()
      });
    });

  db.metrics.outreachQueued = db.outreachQueue.length;
  writeDB(db);
  logEvent("outreach.queue.built", { count: db.outreachQueue.length });
  return db.outreachQueue;
}

function runCommand(input = {}) {
  const autopilot = runPortfolioAutopilot({
    targetRevenue: input.targetRevenue || 150000,
    maxRuns: input.maxRuns || 5,
    operateRevenue: input.operateRevenue || 7140
  });
  const queue = buildQueue();
  const db = readDB();
  db.autonomousCommandRuns = db.autonomousCommandRuns || [];
  const run = {
    id: crypto.randomUUID(),
    autopilotRunId: autopilot.id,
    outreachQueued: queue.length,
    revenue: autopilot.finalTotals.revenue,
    mrr: autopilot.finalTotals.mrr,
    paidInvoices: autopilot.finalTotals.paidInvoices,
    createdAt: new Date().toISOString(),
    nextAction: "Open Outreach, review Gmail drafts, send only to real relevant businesses, record replies and payments."
  };
  db.autonomousCommandRuns.unshift(run);
  db.metrics.autonomousCommandRuns = db.autonomousCommandRuns.length;
  writeDB(db);
  logEvent("autonomous.command.run", run);
  return { run, autopilot, outreachQueue: queue };
}

export async function GET() {
  const db = readDB();
  return Response.json({ runs: db.autonomousCommandRuns || [], outreachQueue: db.outreachQueue || [], metrics: db.metrics || {} });
}
export async function POST(req) {
  return Response.json(runCommand(await req.json().catch(()=>({}))), { status: 201 });
}
