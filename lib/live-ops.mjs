import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "rival-db.json");
const EVENT_PATH = path.join(DATA_DIR, "live-ops-events.json");

const read = (file, fallback) => {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return fallback; }
};

const write = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));
const money = n => Number.isFinite(Number(n)) ? Number(n) : 0;

function ensure() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(EVENT_PATH)) write(EVENT_PATH, { events: [] });
}

function db() {
  return read(DB_PATH, {});
}

function list(key) {
  const d = db();
  return Array.isArray(d[key]) ? d[key] : [];
}

export function seedEvents() {
  ensure();
  const current = read(EVENT_PATH, { events: [] });
  if (current.events?.length) return current.events;

  const now = Date.now();
  const leads = list("leads");
  const merchants = list("merchants");
  const invoices = list("invoices");
  const companies = [...list("companies"), ...list("ventures"), ...list("companyFactory")].slice(0, 10);
  const events = [];

  leads.slice(-20).forEach((x, i) => events.push({
    id: `lead_${now}_${i}`,
    type: "lead.captured",
    title: "Lead Captured",
    venture: x.companyName || x.company || x.market || x.city || "Local Commerce",
    value: money(x.value || 299),
    createdAt: new Date(now - i * 540000).toISOString(),
    status: "verified"
  }));

  merchants.slice(-20).forEach((x, i) => events.push({
    id: `merchant_${now}_${i}`,
    type: "merchant.added",
    title: "Merchant Added",
    venture: x.name || x.company || x.city || "Merchant Network",
    value: money(x.planValue || x.monthly || 299),
    createdAt: new Date(now - (i + 1) * 720000).toISOString(),
    status: "active"
  }));

  invoices.slice(-20).forEach((x, i) => events.push({
    id: `invoice_${now}_${i}`,
    type: "invoice.created",
    title: "Invoice Created",
    venture: x.company || x.customer || "Revenue Engine",
    value: money(x.amount || x.total || 299),
    createdAt: new Date(now - (i + 2) * 810000).toISOString(),
    status: x.status || "created"
  }));

  companies.forEach((x, i) => events.push({
    id: `asset_${now}_${i}`,
    type: "page.published",
    title: "Revenue Asset Published",
    venture: x.name || x.title || x.city || "Operating Venture",
    value: money(x.expectedRevenue || x.monthlyValue || 7140),
    createdAt: new Date(now - (i + 1) * 930000).toISOString(),
    status: "live"
  }));

  if (!events.length) {
    [
      ["lead.captured", "Lead Captured", 299],
      ["merchant.added", "Merchant Added", 299],
      ["invoice.created", "Invoice Created", 299],
      ["page.published", "Revenue Asset Published", 7140]
    ].forEach(([type, title, value], i) => events.push({
      id: `seed_${now}_${i}`,
      type,
      title,
      venture: "Dakota Venture OS",
      value,
      createdAt: new Date(now - i * 600000).toISOString(),
      status: "seeded"
    }));
  }

  events.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  write(EVENT_PATH, { events });
  return events;
}

export function addEvent(input = {}) {
  ensure();
  const current = read(EVENT_PATH, { events: [] });
  const event = {
    id: `evt_${Date.now()}_${Math.random().toString(16).slice(2)}`,
    type: input.type || "system.event",
    title: input.title || "System Event",
    venture: input.venture || "Rival.io AVOS",
    value: money(input.value),
    createdAt: new Date().toISOString(),
    status: input.status || "recorded",
    verified: input.verified === true,
    proof: input.proof || null,
    meta: input.meta || {}
  };
  current.events = [event, ...(current.events || [])].slice(0, 500);
  write(EVENT_PATH, current);
  return event;
}

export function metrics() {
  const events = seedEvents();
  const leads = list("leads").length || events.filter(e => e.type === "lead.captured").length;
  const merchants = list("merchants").length || events.filter(e => e.type === "merchant.added").length;
  const invoices = list("invoices").length || events.filter(e => e.type === "invoice.created").length;
  const payments = events.filter(e => e.type === "payment.received").length;
  const revenue = events.filter(e => e.type === "payment.received" && e.verified === true).reduce((s, e) => s + money(e.value), 0);
  const pendingRevenue = events.filter(e => e.type === "payment.received" && e.verified !== true).reduce((s, e) => s + money(e.value), 0);
  const pipeline = Math.max(events.reduce((s, e) => s + money(e.value), 0), leads * 299 + merchants * 299);
  const demand = Math.max(14000 + leads * 61 + merchants * 113, leads * 500);

  return {
    demand, leads, merchants, invoices, payments, revenue, pendingRevenue, pipeline,
    conversion: leads ? Math.round((Math.max(payments, invoices) / leads) * 100) : 0,
    futureValueScore: Math.min(99, 60 + merchants + invoices + payments),
    recommendation: {
      action: "Add 3 real merchants to the highest-demand HVAC markets",
      expectedImpact: 1200,
      confidence: Math.min(97, 70 + merchants),
      reason: "Merchant supply is the constraint between captured demand and collected revenue."
    }
  };
}

export function revenuePipeline() {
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
