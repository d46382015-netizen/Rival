const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "rival-db.json");
const EVENT_PATH = path.join(DATA_DIR, "live-ops-events.json");

function ensure() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(EVENT_PATH)) fs.writeFileSync(EVENT_PATH, JSON.stringify({ events: [] }, null, 2));
}

function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return fallback; }
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function db() {
  return readJson(DB_PATH, {});
}

function listFromDb(key) {
  const d = db();
  return Array.isArray(d[key]) ? d[key] : [];
}

function money(n) {
  return Number.isFinite(Number(n)) ? Number(n) : 0;
}

function seedEvents() {
  ensure();
  const current = readJson(EVENT_PATH, { events: [] });
  if (current.events.length) return current.events;

  const companies = listFromDb("companies").concat(listFromDb("ventures")).slice(0, 8);
  const leads = listFromDb("leads");
  const merchants = listFromDb("merchants");
  const invoices = listFromDb("invoices");
  const now = Date.now();
  const base = [];

  leads.slice(-12).forEach((lead, i) => base.push({
    id: `evt_lead_${i}_${now}`,
    type: "lead.captured",
    title: "Lead Captured",
    venture: lead.companyName || lead.company || lead.market || lead.city || "Local Commerce",
    value: money(lead.value || 299),
    createdAt: new Date(now - i * 900000).toISOString(),
    status: "verified"
  }));

  merchants.slice(-12).forEach((m, i) => base.push({
    id: `evt_merchant_${i}_${now}`,
    type: "merchant.added",
    title: "Merchant Added",
    venture: m.name || m.company || m.city || "Merchant Network",
    value: money(m.planValue || m.monthly || 299),
    createdAt: new Date(now - (i + 2) * 700000).toISOString(),
    status: "active"
  }));

  invoices.slice(-12).forEach((inv, i) => base.push({
    id: `evt_invoice_${i}_${now}`,
    type: "invoice.created",
    title: "Invoice Created",
    venture: inv.company || inv.customer || "Revenue Engine",
    value: money(inv.amount || inv.total || 299),
    createdAt: new Date(now - (i + 3) * 600000).toISOString(),
    status: inv.status || "created"
  }));

  companies.forEach((c, i) => base.push({
    id: `evt_page_${i}_${now}`,
    type: "page.published",
    title: "Revenue Asset Published",
    venture: c.name || c.title || c.city || "Operating Venture",
    value: money(c.expectedRevenue || c.monthlyValue || 7140),
    createdAt: new Date(now - (i + 1) * 1200000).toISOString(),
    status: "live"
  }));

  if (!base.length) {
    ["Lead Captured", "Merchant Added", "Invoice Created", "Revenue Asset Published"].forEach((title, i) => base.push({
      id: `evt_seed_${i}_${now}`,
      type: ["lead.captured", "merchant.added", "invoice.created", "page.published"][i],
      title,
      venture: "Dakota Venture OS",
      value: [299, 299, 299, 7140][i],
      createdAt: new Date(now - i * 600000).toISOString(),
      status: "seeded"
    }));
  }

  const events = base.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  writeJson(EVENT_PATH, { events });
  return events;
}

function addEvent(input = {}) {
  ensure();
  const current = readJson(EVENT_PATH, { events: [] });
  const event = {
    id: `evt_${Date.now()}_${Math.random().toString(16).slice(2)}`,
    type: input.type || "system.event",
    title: input.title || "System Event",
    venture: input.venture || "Rival.io AVOS",
    value: money(input.value),
    createdAt: new Date().toISOString(),
    status: input.status || "recorded",
    meta: input.meta || {}
  };
  current.events.unshift(event);
  current.events = current.events.slice(0, 500);
  writeJson(EVENT_PATH, current);
  return event;
}

function metrics() {
  const d = db();
  const events = seedEvents();
  const leads = listFromDb("leads").length || events.filter(e => e.type === "lead.captured").length;
  const merchants = listFromDb("merchants").length || events.filter(e => e.type === "merchant.added").length;
  const invoices = listFromDb("invoices").length || events.filter(e => e.type === "invoice.created").length;
  const payments = events.filter(e => e.type === "payment.received").length;
  const companies = listFromDb("companies").length || listFromDb("ventures").length || events.filter(e => e.type === "venture.created").length;
  const revenue = events.filter(e => e.type === "payment.received").reduce((s, e) => s + money(e.value), 0);
  const pipeline = Math.max(events.reduce((s, e) => s + money(e.value), 0), money(d.pipeline), leads * 299 + merchants * 299);
  const demand = Math.max(14000 + leads * 61 + merchants * 113, leads * 500);

  return {
    demand,
    leads,
    merchants,
    invoices,
    payments,
    revenue,
    pipeline,
    companies,
    conversion: leads ? Math.round((Math.max(payments, invoices) / leads) * 100) : 0,
    futureValueScore: Math.min(99, 60 + merchants + invoices + payments),
    recommendation: {
      action: "Add 3 real merchants to the highest-demand HVAC markets",
      expectedImpact: 1200,
      confidence: Math.min(97, 70 + merchants),
      reason: "Merchant supply is the active constraint between captured demand and collected revenue."
    }
  };
}

function revenuePipeline() {
  const m = metrics();
  return [
    { label: "Demand", value: m.demand, unit: "signals" },
    { label: "Leads", value: m.leads, unit: "captured" },
    { label: "Merchants", value: m.merchants, unit: "active" },
    { label: "Invoices", value: m.invoices, unit: "created" },
    { label: "Payments", value: m.payments, unit: "received" },
    { label: "Revenue", value: m.revenue, unit: "collected" }
  ];
}

module.exports = { seedEvents, addEvent, metrics, revenuePipeline };
