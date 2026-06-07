const fs = require("fs");
const path = require("path");

const root = process.cwd();
const dbPath = path.join(root, "data", "rival-db.json");
const logPath = path.join(root, "logs", "rival-events.log");

function ensure() {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  fs.mkdirSync(path.dirname(logPath), { recursive: true });
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({
      ventures: [],
      opportunities: [],
      leads: [],
      merchants: [],
      outcomes: [],
      events: [],
      metrics: {
        createdVentures: 0,
        totalOpportunityValue: 0,
        averageScore: 0
      }
    }, null, 2));
  }
}

function readDB() {
  ensure();
  return JSON.parse(fs.readFileSync(dbPath, "utf8"));
}

function writeDB(db) {
  ensure();
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

function logEvent(type, payload = {}) {
  ensure();
  const event = {
    id: crypto.randomUUID(),
    type,
    payload,
    at: new Date().toISOString()
  };
  fs.appendFileSync(logPath, JSON.stringify(event) + "\n");
  const db = readDB();
  db.events.unshift(event);
  db.events = db.events.slice(0, 200);
  writeDB(db);
  return event;
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80) || "venture";
}

function scoreOpportunity(text) {
  const t = String(text || "").toLowerCase();
  let score = 55;
  ["local", "seo", "subscription", "marketplace", "automation", "ai", "lead", "revenue", "business", "commerce"].forEach(k => {
    if (t.includes(k)) score += 4;
  });
  return Math.min(97, score);
}

function createVenture(input) {
  const idea = String(input.idea || "").trim();
  if (idea.length < 8) throw new Error("Idea must be at least 8 characters.");

  const now = new Date().toISOString();
  const score = scoreOpportunity(idea);
  const slug = slugify(idea);
  const value = Math.round((score * 1200) + idea.length * 77);

  const venture = {
    id: crypto.randomUUID(),
    slug,
    name: idea.split(".")[0].slice(0, 64),
    idea,
    status: "operating",
    score,
    createdAt: now,
    model: {
      customer: "Local businesses, creators, founders, service operators, and niche market owners",
      problem: "They need demand, conversion, automation, and revenue systems without hiring a full team.",
      offer: "Rival builds the venture plan, acquisition assets, landing pages, opportunity map, and operating dashboard.",
      monetization: ["Subscription", "Lead commission", "Setup fee", "Marketplace take-rate", "Performance bonus"],
      wedge: "Start with one high-intent niche and one geography, prove demand, then clone the operating system across categories."
    },
    roadmap: [
      "Create venture positioning and offer",
      "Generate acquisition pages and lead capture",
      "Route leads into CRM workflow",
      "Track conversions and opportunity value",
      "Improve pages, offers, and follow-up weekly"
    ],
    assets: [
      {
        type: "landing_page",
        title: `${idea.slice(0, 42)} — Revenue Page`,
        status: "ready"
      },
      {
        type: "seo_cluster",
        title: `${slug} local intent cluster`,
        status: "ready"
      },
      {
        type: "sales_script",
        title: "Merchant/customer conversion script",
        status: "ready"
      }
    ],
    metrics: {
      estimatedMonthlyValue: value,
      activationScore: score,
      nextAction: "Launch first acquisition page and capture the first qualified lead."
    }
  };

  const opportunity = {
    id: crypto.randomUUID(),
    ventureId: venture.id,
    title: `Capture demand for ${venture.name}`,
    category: "Acquisition",
    score,
    estimatedValue: value,
    status: "queued",
    nextAction: "Publish landing page, add lead form, track calls/messages."
  };

  const db = readDB();
  db.ventures.unshift(venture);
  db.opportunities.unshift(opportunity);
  db.metrics.createdVentures = db.ventures.length;
  db.metrics.totalOpportunityValue = db.opportunities.reduce((a, o) => a + o.estimatedValue, 0);
  db.metrics.averageScore = Math.round(db.opportunities.reduce((a, o) => a + o.score, 0) / db.opportunities.length);
  writeDB(db);
  logEvent("venture.created", { ventureId: venture.id, idea });
  return { venture, opportunity };
}

module.exports = { readDB, writeDB, logEvent, createVenture };


function createLead(input) {
  const name = String(input.name || "").trim();
  const contact = String(input.contact || "").trim();
  const need = String(input.need || "").trim();
  const city = String(input.city || "").trim();
  const category = String(input.category || "").trim();

  if (name.length < 2) throw new Error("Name is required.");
  if (contact.length < 3) throw new Error("Phone or email is required.");
  if (need.length < 5) throw new Error("Need must describe the request.");

  const lead = {
    id: crypto.randomUUID(),
    name,
    contact,
    need,
    city,
    category,
    status: "new",
    score: Math.min(99, 60 + need.length + (contact.includes("@") ? 5 : 0)),
    estimatedValue: Math.max(75, Math.min(2500, need.length * 25)),
    createdAt: new Date().toISOString(),
    nextAction: "Contact lead, qualify request, match to merchant, track outcome."
  };

  const db = readDB();
  db.leads = db.leads || [];
  db.leads.unshift(lead);
  db.metrics.leads = db.leads.length;
  db.metrics.leadPipelineValue = db.leads.reduce((a, l) => a + l.estimatedValue, 0);
  writeDB(db);
  logEvent("lead.created", { leadId: lead.id, city, category });
  return lead;
}

module.exports.createLead = createLead;


function createMerchant(input) {
  const name = String(input.name || "").trim();
  const city = String(input.city || "").trim();
  const category = String(input.category || "").trim();
  const contact = String(input.contact || "").trim();
  const offer = String(input.offer || "").trim();

  if (name.length < 2) throw new Error("Merchant name is required.");
  if (city.length < 2) throw new Error("City is required.");
  if (category.length < 2) throw new Error("Category is required.");
  if (contact.length < 3) throw new Error("Contact is required.");

  const merchant = {
    id: crypto.randomUUID(),
    name,
    city,
    category,
    contact,
    offer: offer || `Local ${category} provider in ${city}`,
    status: "active",
    score: Math.min(99, 65 + name.length + offer.length),
    createdAt: new Date().toISOString(),
    revenueModel: "subscription + lead commission",
    nextAction: "Verify availability, add offer, connect lead routing."
  };

  const db = readDB();
  db.merchants = db.merchants || [];
  db.merchants.unshift(merchant);
  db.metrics.merchants = db.merchants.length;
  writeDB(db);
  logEvent("merchant.created", { merchantId: merchant.id, city, category });
  return merchant;
}

function matchLead(leadId) {
  const db = readDB();
  db.leads = db.leads || [];
  db.merchants = db.merchants || [];
  const lead = db.leads.find(l => l.id === leadId) || db.leads[0];
  if (!lead) throw new Error("No lead found.");

  const city = String(lead.city || "").toLowerCase();
  const category = String(lead.category || "").toLowerCase();

  const candidates = db.merchants
    .filter(m => String(m.city || "").toLowerCase() === city || String(m.category || "").toLowerCase() === category)
    .map(m => ({
      ...m,
      matchScore:
        (String(m.city || "").toLowerCase() === city ? 40 : 0) +
        (String(m.category || "").toLowerCase() === category ? 45 : 0) +
        Math.round((m.score || 60) / 10)
    }))
    .sort((a,b) => b.matchScore - a.matchScore);

  const match = candidates[0] || null;
  lead.status = match ? "matched" : "unmatched";
  lead.matchedMerchantId = match?.id || null;
  lead.matchScore = match?.matchScore || 0;
  lead.nextAction = match
    ? `Send lead to ${match.name}, confirm response, record outcome.`
    : "No matching merchant yet. Add providers for this city/category.";

  writeDB(db);
  logEvent("lead.matched", { leadId: lead.id, merchantId: match?.id || null });
  return { lead, match, candidates: candidates.slice(0, 5) };
}

module.exports.createMerchant = createMerchant;
module.exports.matchLead = matchLead;


function recordOutcome(input) {
  const leadId = String(input.leadId || "").trim();
  const status = String(input.status || "").trim();
  const revenue = Number(input.revenue || 0);
  const note = String(input.note || "").trim();

  if (!leadId) throw new Error("leadId is required.");
  if (!["won", "lost", "pending"].includes(status)) throw new Error("status must be won, lost, or pending.");

  const db = readDB();
  db.leads = db.leads || [];
  db.merchants = db.merchants || [];
  db.outcomes = db.outcomes || [];

  const lead = db.leads.find(l => l.id === leadId);
  if (!lead) throw new Error("Lead not found.");

  const merchant = db.merchants.find(m => m.id === lead.matchedMerchantId);

  const outcome = {
    id: crypto.randomUUID(),
    leadId,
    merchantId: merchant?.id || null,
    status,
    revenue: Math.max(0, revenue),
    note,
    createdAt: new Date().toISOString()
  };

  lead.status = status;
  lead.revenue = outcome.revenue;
  lead.outcomeId = outcome.id;
  lead.nextAction = status === "won"
    ? "Ask for review, upsell merchant subscription, create similar SEO pages."
    : status === "lost"
      ? "Improve matching, add stronger merchant, update page intent."
      : "Follow up until closed.";

  if (merchant) {
    merchant.totalLeads = (merchant.totalLeads || 0) + 1;
    merchant.wonLeads = (merchant.wonLeads || 0) + (status === "won" ? 1 : 0);
    merchant.revenue = (merchant.revenue || 0) + outcome.revenue;
    merchant.closeRate = Math.round((merchant.wonLeads / merchant.totalLeads) * 100);
    merchant.score = Math.min(99, 60 + merchant.closeRate + Math.round((merchant.revenue || 0) / 100));
  }

  db.outcomes.unshift(outcome);

  const won = db.outcomes.filter(o => o.status === "won");
  db.metrics.outcomes = db.outcomes.length;
  db.metrics.closedRevenue = db.outcomes.reduce((a,o)=>a+(o.revenue||0),0);
  db.metrics.winRate = Math.round((won.length / Math.max(1, db.outcomes.length)) * 100);
  db.metrics.bestMerchant = [...db.merchants].sort((a,b)=>(b.score||0)-(a.score||0))[0]?.name || null;

  writeDB(db);
  logEvent("outcome.recorded", { leadId, merchantId: merchant?.id || null, status, revenue });
  return { outcome, lead, merchant };
}

function getRuntime() {
  const db = readDB();
  const leads = db.leads || [];
  const merchants = db.merchants || [];
  const outcomes = db.outcomes || [];
  const ventures = db.ventures || [];

  const recommendations = [];

  if (!ventures.length) recommendations.push("Create the first venture from /chat.");
  if (!merchants.length) recommendations.push("Add 3 merchants per target category.");
  if (!leads.length) recommendations.push("Submit test leads from /local/onalaska/food-delivery.");
  if (leads.some(l => l.status === "unmatched")) recommendations.push("Add merchants for unmatched lead categories.");
  if (outcomes.filter(o=>o.status==="won").length) recommendations.push("Clone winning city/category pages and expand internal links.");

  return {
    metrics: db.metrics || {},
    counts: {
      ventures: ventures.length,
      leads: leads.length,
      merchants: merchants.length,
      outcomes: outcomes.length
    },
    recommendations,
    recentEvents: (db.events || []).slice(0, 20)
  };
}

module.exports.recordOutcome = recordOutcome;
module.exports.getRuntime = getRuntime;


function subscribeMerchant(input) {
  const merchantId = String(input.merchantId || "").trim();
  const plan = String(input.plan || "starter").trim();
  const db = readDB();
  const merchant = (db.merchants || []).find(m => m.id === merchantId);
  if (!merchant) throw new Error("Merchant not found.");

  const prices = { starter: 99, growth: 299, market: 999 };
  merchant.subscription = {
    plan,
    monthlyPrice: prices[plan] || 99,
    status: "active",
    startedAt: new Date().toISOString()
  };

  db.metrics.mrr = (db.merchants || []).reduce((a,m)=>a+(m.subscription?.monthlyPrice || 0),0);
  writeDB(db);
  logEvent("merchant.subscribed", { merchantId, plan, monthlyPrice: merchant.subscription.monthlyPrice });
  return merchant;
}

function getPipeline() {
  const db = readDB();
  const leads = db.leads || [];
  return {
    stages: {
      new: leads.filter(l=>l.status==="new").length,
      matched: leads.filter(l=>l.status==="matched").length,
      pending: leads.filter(l=>l.status==="pending").length,
      won: leads.filter(l=>l.status==="won").length,
      lost: leads.filter(l=>l.status==="lost").length,
      unmatched: leads.filter(l=>l.status==="unmatched").length
    },
    leads,
    metrics: db.metrics || {}
  };
}

module.exports.subscribeMerchant = subscribeMerchant;
module.exports.getPipeline = getPipeline;

function createAsset(input) {
  const idea = String(input.idea || "").trim();
  if (idea.length < 8) throw new Error("Asset idea required.");

  const db = readDB();
  db.assets = db.assets || [];

  const slug = slugify(idea);
  const asset = {
    id: crypto.randomUUID(),
    slug,
    idea,
    title: idea.slice(0, 80),
    type: "revenue_asset",
    status: "live_local",
    url: `/assets/${slug}`,
    monetization: ["lead capture", "merchant subscription", "commission", "SEO traffic"],
    createdAt: new Date().toISOString(),
    nextAction: "Publish, capture leads, route to merchants, record revenue."
  };

  db.assets.unshift(asset);
  db.metrics.assets = db.assets.length;
  writeDB(db);
  logEvent("asset.created", { assetId: asset.id, slug });
  return asset;
}

function routeLeadToMerchant(input) {
  const db = readDB();
  const lead = (db.leads || []).find(l => l.id === input.leadId);
  const merchant = (db.merchants || []).find(m => m.id === input.merchantId);
  if (!lead) throw new Error("Lead not found.");
  if (!merchant) throw new Error("Merchant not found.");

  db.routes = db.routes || [];
  const route = {
    id: crypto.randomUUID(),
    leadId: lead.id,
    merchantId: merchant.id,
    status: "sent",
    createdAt: new Date().toISOString(),
    message: `New Rival lead for ${merchant.name}: ${lead.name} needs ${lead.need}. Contact: ${lead.contact}`
  };

  lead.status = "routed";
  lead.matchedMerchantId = merchant.id;
  lead.nextAction = `Follow up with ${merchant.name} and confirm close/win/loss.`;

  db.routes.unshift(route);
  db.metrics.routes = db.routes.length;
  writeDB(db);
  logEvent("lead.routed", { leadId: lead.id, merchantId: merchant.id });
  return { route, lead, merchant };
}

module.exports.createAsset = createAsset;
module.exports.routeLeadToMerchant = routeLeadToMerchant;

const assetBlueprints = [
  {
    type: "local_lead_engine",
    value: 95,
    title: "Emergency Service Lead Engine",
    useCase: "Capture urgent local demand for plumbers, HVAC, roofers, locksmiths, towing, dentists.",
    monetization: ["pay-per-lead", "merchant subscription", "exclusive territory"],
    examples: ["emergency plumber", "24 hour HVAC", "roof leak repair", "tooth pain dentist"]
  },
  {
    type: "merchant_os",
    value: 92,
    title: "Merchant Growth OS",
    useCase: "Give businesses lead tracking, review capture, booking, SMS follow-up, and profile pages.",
    monetization: ["$99/mo", "$299/mo", "$999/mo"],
    examples: ["restaurant ordering", "home service CRM", "fitness studio booking"]
  },
  {
    type: "seo_market_cluster",
    value: 90,
    title: "SEO Market Cluster",
    useCase: "Generate city + category pages around high-commercial-intent searches.",
    monetization: ["lead routing", "affiliate", "ads", "merchant sponsorship"],
    examples: ["pizza delivery in Onalaska", "best roofers La Crosse", "dentist near me"]
  },
  {
    type: "data_product",
    value: 87,
    title: "Local Demand Intelligence Report",
    useCase: "Turn captured search/lead data into paid market reports for merchants and investors.",
    monetization: ["paid report", "subscription", "agency upsell"],
    examples: ["top searched services", "underserved cities", "merchant gaps"]
  },
  {
    type: "deal_marketplace",
    value: 84,
    title: "Local Deal Marketplace",
    useCase: "Businesses publish offers; customers submit intent; Rival routes demand.",
    monetization: ["featured placement", "commission", "monthly merchant plan"],
    examples: ["lunch deals", "roofing discounts", "new patient dental offers"]
  }
];

function generateAutonomousAssets(input = {}) {
  const city = String(input.city || "Onalaska").trim();
  const niche = String(input.niche || "local commerce").trim();
  const count = Number(input.count || 8);

  const ideas = assetBlueprints
    .sort((a,b)=>b.value-a.value)
    .flatMap(b => b.examples.map(ex => ({
      blueprint: b,
      idea: `${city} ${ex} ${niche} revenue asset`
    })))
    .slice(0, count);

  const assets = ideas.map(x => {
    const asset = createAsset({ idea: x.idea });
    asset.blueprint = x.blueprint.type;
    asset.valueScore = x.blueprint.value;
    asset.useCase = x.blueprint.useCase;
    asset.monetization = x.blueprint.monetization;
    asset.autonomous = true;
    return asset;
  });

  const db = readDB();
  db.assets = db.assets || [];
  for (const updated of assets) {
    const i = db.assets.findIndex(a => a.id === updated.id);
    if (i >= 0) db.assets[i] = updated;
  }

  db.autopilot = db.autopilot || [];
  db.autopilot.unshift({
    id: crypto.randomUUID(),
    city,
    niche,
    count: assets.length,
    createdAt: new Date().toISOString(),
    nextAction: "Open assets, drive traffic from SEO pages, capture leads, route to merchants, record outcomes."
  });

  db.metrics.autonomousAssets = (db.assets || []).filter(a=>a.autonomous).length;
  writeDB(db);
  logEvent("autopilot.assets.generated", { city, niche, count: assets.length });
  return { assets, blueprints: assetBlueprints };
}

module.exports.generateAutonomousAssets = generateAutonomousAssets;
module.exports.assetBlueprints = assetBlueprints;

function createEnterprise(input = {}) {
  const idea = String(input.idea || "").trim();
  const city = String(input.city || "Onalaska").trim();
  const niche = String(input.niche || "local commerce").trim();

  if (idea.length < 8) throw new Error("Enterprise idea required.");

  const now = new Date().toISOString();
  const base = slugify(`${city}-${niche}-${idea}`);
  const score = scoreOpportunity(`${idea} ${city} ${niche}`);
  const value = Math.round(score * 2500);

  const company = {
    id: crypto.randomUUID(),
    type: "company",
    name: `${titleCaseSafe(niche)} Venture Network`,
    slug: base,
    city,
    niche,
    idea,
    status: "operating",
    score,
    estimatedMonthlyValue: value,
    model: {
      customer: "Local merchants, service providers, creators, operators, and buyers with urgent commercial intent.",
      offer: "Rival creates the business, website, app shell, SEO network, lead engine, merchant routing, and revenue pipeline.",
      monetization: ["subscriptions", "pay-per-lead", "booking fees", "marketplace take-rate", "data reports", "sponsorships"],
      wedge: "Start with one geography and one high-intent service category, then clone the playbook."
    },
    createdAt: now
  };

  const website = {
    id: crypto.randomUUID(),
    companyId: company.id,
    type: "website",
    title: `${company.name} Website`,
    url: `/website/${company.id}`,
    pages: ["home", "merchant signup", "lead capture", "pricing", "local SEO index"],
    status: "live_local"
  };

  const app = {
    id: crypto.randomUUID(),
    companyId: company.id,
    type: "app",
    title: `${company.name} Operator App`,
    url: `/app/${company.id}`,
    modules: ["ventures", "assets", "leads", "merchants", "routes", "outcomes", "runtime"],
    status: "live_local"
  };

  const seoIdeas = [
    `${city} ${niche} near me`,
    `best ${niche} in ${city}`,
    `${city} emergency ${niche}`,
    `${city} affordable ${niche}`,
    `${city} ${niche} open now`,
    `${city} ${niche} deals`
  ];

  const generatedAssets = seoIdeas.map(x => createAsset({ idea: `${x} acquisition page` }));

  const venture = createVenture({ idea: `${idea} — ${city} ${niche} enterprise` });

  const db = readDB();
  db.companies = db.companies || [];
  db.websites = db.websites || [];
  db.apps = db.apps || [];
  db.enterprises = db.enterprises || [];

  db.companies.unshift(company);
  db.websites.unshift(website);
  db.apps.unshift(app);
  db.enterprises.unshift({
    id: crypto.randomUUID(),
    companyId: company.id,
    ventureId: venture.venture.id,
    websiteId: website.id,
    appId: app.id,
    assetIds: generatedAssets.map(a => a.id),
    status: "operating",
    createdAt: now,
    nextAction: "Add merchants, publish SEO pages, capture leads, route demand, record revenue."
  });

  db.metrics.companies = db.companies.length;
  db.metrics.websites = db.websites.length;
  db.metrics.apps = db.apps.length;
  db.metrics.enterprises = db.enterprises.length;
  db.metrics.enterpriseValue = (db.metrics.enterpriseValue || 0) + value;

  writeDB(db);
  logEvent("enterprise.created", { companyId: company.id, idea, city, niche, value });

  return { company, website, app, venture: venture.venture, opportunity: venture.opportunity, assets: generatedAssets };
}

function titleCaseSafe(s) {
  return String(s || "").replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

module.exports.createEnterprise = createEnterprise;

function runOperator(input = {}) {
  const city = String(input.city || "Onalaska");
  const niche = String(input.niche || "home services");
  const idea = String(input.idea || `Autonomous ${niche} network in ${city}`);

  const enterprise = createEnterprise({ city, niche, idea });
  const autopilot = generateAutonomousAssets({ city, niche, count: 12 });

  const tasks = [
    `Import 10 ${niche} merchants in ${city}`,
    `Publish 12 acquisition assets`,
    `Capture first 10 leads`,
    `Route all leads within 24h`,
    `Close first merchant subscription`,
    `Record outcomes and clone winners`
  ];

  const db = readDB();
  db.operatorRuns = db.operatorRuns || [];

  const run = {
    id: crypto.randomUUID(),
    city,
    niche,
    idea,
    createdAt: new Date().toISOString(),
    enterpriseId: enterprise.company.id,
    assetCount: autopilot.assets.length,
    tasks,
    status: "operating"
  };

  db.operatorRuns.unshift(run);
  writeDB(db);

  return {
    run,
    enterprise,
    autopilot,
    nextAction: tasks[0]
  };
}

module.exports.runOperator = runOperator;

const marketCategories = [
  { category:"HVAC", demand:91, competition:62, avgTicket:8500, merchantDensity:74, closeRate:28 },
  { category:"Roofing", demand:88, competition:58, avgTicket:11500, merchantDensity:61, closeRate:24 },
  { category:"Plumbing", demand:86, competition:68, avgTicket:2400, merchantDensity:80, closeRate:34 },
  { category:"Dental", demand:79, competition:72, avgTicket:3200, merchantDensity:57, closeRate:22 },
  { category:"Law Firms", demand:76, competition:81, avgTicket:7000, merchantDensity:43, closeRate:18 },
  { category:"Auto Repair", demand:82, competition:70, avgTicket:900, merchantDensity:86, closeRate:37 },
  { category:"Cleaning", demand:74, competition:54, avgTicket:450, merchantDensity:78, closeRate:41 },
  { category:"Landscaping", demand:77, competition:59, avgTicket:1800, merchantDensity:69, closeRate:30 },
  { category:"Restaurants", demand:83, competition:88, avgTicket:35, merchantDensity:92, closeRate:12 },
  { category:"Insurance", demand:69, competition:76, avgTicket:1600, merchantDensity:55, closeRate:19 }
];

function marketScore(m) {
  return Math.round((m.demand * .28) + ((100 - m.competition) * .18) + (Math.min(100, m.avgTicket / 120) * .24) + (m.merchantDensity * .12) + (m.closeRate * .18));
}

function scanMarkets(input = {}) {
  const city = String(input.city || "Onalaska").trim();
  const db = readDB();
  db.marketScans = db.marketScans || [];

  const markets = marketCategories.map(m => {
    const score = marketScore(m);
    return {
      id: crypto.randomUUID(),
      city,
      ...m,
      score,
      expectedValuePerLead: Math.round(m.avgTicket * (m.closeRate / 100) * 0.12),
      recommendedVenture: `${city} ${m.category} Lead + Merchant Growth Network`,
      nextAction: `Create ${m.category} venture, generate SEO cluster, acquire 5 merchants, route test leads.`
    };
  }).sort((a,b)=>b.score-a.score);

  const scan = {
    id: crypto.randomUUID(),
    city,
    createdAt: new Date().toISOString(),
    topMarket: markets[0],
    markets
  };

  db.marketScans.unshift(scan);
  db.metrics.topMarket = markets[0].category;
  db.metrics.topMarketScore = markets[0].score;
  writeDB(db);
  logEvent("markets.scanned", { city, topMarket: markets[0].category, score: markets[0].score });
  return scan;
}

function createEvidence(input = {}) {
  const db = readDB();
  db.evidence = db.evidence || [];

  const evidence = {
    id: crypto.randomUUID(),
    leadId: input.leadId || null,
    merchantId: input.merchantId || null,
    type: String(input.type || "contact_attempt"),
    channel: String(input.channel || "manual"),
    status: String(input.status || "sent"),
    note: String(input.note || ""),
    revenue: Number(input.revenue || 0),
    createdAt: new Date().toISOString()
  };

  db.evidence.unshift(evidence);

  db.metrics.callsMade = db.evidence.filter(e=>e.channel==="call").length;
  db.metrics.emailsSent = db.evidence.filter(e=>e.channel==="email").length;
  db.metrics.responses = db.evidence.filter(e=>["response","accepted","meeting","quote","won"].includes(e.status)).length;
  db.metrics.meetings = db.evidence.filter(e=>e.status==="meeting").length;
  db.metrics.quotes = db.evidence.filter(e=>e.status==="quote").length;
  db.metrics.deals = db.evidence.filter(e=>e.status==="won").length;
  db.metrics.evidenceRevenue = db.evidence.reduce((a,e)=>a+(e.revenue||0),0);

  writeDB(db);
  logEvent("evidence.created", { evidenceId: evidence.id, type: evidence.type, status: evidence.status });
  return evidence;
}

function enrichMerchantIntelligence() {
  const db = readDB();
  db.merchants = db.merchants || [];

  db.merchants = db.merchants.map(m => {
    const category = String(m.category || "").toLowerCase();
    const market = marketCategories.find(x => category.includes(x.category.toLowerCase())) || marketCategories[0];
    const capacity = m.capacity || Math.max(8, Math.round(m.score / 4));
    const avgJob = m.avgJob || market.avgTicket;
    const closeRate = m.closeRate || market.closeRate;
    const commission = m.commission || 12;
    const expectedValuePerLead = Math.round(avgJob * (closeRate / 100) * (commission / 100));

    return {
      ...m,
      capacity,
      avgJob,
      closeRate,
      commission,
      expectedValuePerLead,
      responseRate: m.responseRate || Math.min(95, 40 + (m.score || 60) / 2),
      lifetimeValue: Math.round(expectedValuePerLead * capacity * 6),
      intelligenceStatus: "scored"
    };
  });

  writeDB(db);
  logEvent("merchant.intelligence.updated", { count: db.merchants.length });
  return db.merchants;
}

function scoreRevenueRoutes() {
  const db = readDB();
  db.leads = db.leads || [];
  db.merchants = db.merchants || [];

  const merchants = enrichMerchantIntelligence();

  db.revenueRoutes = db.leads.map(lead => {
    const matches = merchants.map(m => {
      const cityMatch = String(m.city || "").toLowerCase() === String(lead.city || "").toLowerCase();
      const categoryMatch = String(m.category || "").toLowerCase().includes(String(lead.category || "").toLowerCase()) || String(lead.category || "").toLowerCase().includes(String(m.category || "").toLowerCase());
      const matchScore = (cityMatch ? 35 : 0) + (categoryMatch ? 45 : 0) + Math.round((m.responseRate || 50) / 5);
      const expectedRevenue = Math.round((lead.estimatedValue || 100) + (m.expectedValuePerLead || 100) * (matchScore / 100));
      return { merchantId:m.id, merchantName:m.name, matchScore, expectedRevenue };
    }).sort((a,b)=>b.expectedRevenue-a.expectedRevenue);

    const best = matches[0] || null;
    return {
      id: crypto.randomUUID(),
      leadId: lead.id,
      leadName: lead.name,
      city: lead.city,
      category: lead.category,
      intentScore: lead.score || 60,
      bestMerchant: best,
      expectedValue: best?.expectedRevenue || lead.estimatedValue || 100,
      createdAt: new Date().toISOString()
    };
  }).sort((a,b)=>b.expectedValue-a.expectedValue);

  db.metrics.expectedRevenue = db.revenueRoutes.reduce((a,r)=>a+(r.expectedValue||0),0);
  writeDB(db);
  logEvent("revenue.routes.scored", { count: db.revenueRoutes.length, expectedRevenue: db.metrics.expectedRevenue });
  return db.revenueRoutes;
}

function updateAssetGenome() {
  const db = readDB();
  db.assets = db.assets || [];
  db.leads = db.leads || [];
  db.outcomes = db.outcomes || [];

  db.assets = db.assets.map(a => {
    const keywords = String(a.title || a.idea || "").toLowerCase().split(/[^a-z0-9]+/).filter(x=>x.length>3).slice(0,8);
    const relatedLeads = db.leads.filter(l => keywords.some(k => String(l.need || "").toLowerCase().includes(k) || String(l.category || "").toLowerCase().includes(k)));
    const revenue = relatedLeads.reduce((sum,l)=>sum+(l.revenue||0),0);
    const conversionRate = Math.round((relatedLeads.length / Math.max(1, keywords.length)) * 100);
    const roi = Math.round(((revenue + relatedLeads.length * 100) / 100) * 10) / 10;

    return {
      ...a,
      genome: {
        sourceMarket: a.blueprint || "manual",
        keywords,
        traffic: relatedLeads.length * 37,
        leads: relatedLeads.length,
        revenue,
        conversionRate,
        roi,
        cloneRecommendation: roi >= 2 || relatedLeads.length >= 2
      }
    };
  });

  db.metrics.cloneCandidates = db.assets.filter(a=>a.genome?.cloneRecommendation).length;
  writeDB(db);
  logEvent("asset.genome.updated", { assets: db.assets.length, cloneCandidates: db.metrics.cloneCandidates });
  return db.assets;
}

function makeTwinDecision(input = {}) {
  const db = readDB();
  db.twinDecisions = db.twinDecisions || [];

  const routes = scoreRevenueRoutes();
  const assets = updateAssetGenome();
  const bestRoute = routes[0];
  const bestAsset = [...assets].sort((a,b)=>(b.genome?.roi||0)-(a.genome?.roi||0))[0];

  const decision = {
    id: crypto.randomUUID(),
    observation: bestRoute
      ? `${bestRoute.category} lead in ${bestRoute.city} has expected value $${bestRoute.expectedValue}.`
      : "No revenue routes yet. Need leads and merchants.",
    action: bestAsset?.genome?.cloneRecommendation
      ? `Clone asset family: ${bestAsset.title}`
      : bestRoute
        ? `Route lead to ${bestRoute.bestMerchant?.merchantName}`
        : "Scan market and create first venture.",
    confidence: bestRoute ? Math.min(96, 70 + Math.round(bestRoute.expectedValue / 100)) : 61,
    expectedRevenue: bestRoute?.expectedValue || 0,
    status: "pending_approval",
    createdAt: new Date().toISOString()
  };

  db.twinDecisions.unshift(decision);
  writeDB(db);
  logEvent("twin.decision.created", { decisionId: decision.id, expectedRevenue: decision.expectedRevenue });
  return decision;
}

function getRevenueMap() {
  const db = readDB();
  const sources = [
    { source:"SEO", revenue: db.metrics.expectedRevenue || 0 },
    { source:"Merchant Plans", revenue: db.metrics.mrr || 0 },
    { source:"Evidence Revenue", revenue: db.metrics.evidenceRevenue || 0 },
    { source:"Closed Revenue", revenue: db.metrics.closedRevenue || 0 },
    { source:"Referrals", revenue: 0 },
    { source:"Paid Ads", revenue: 0 }
  ].sort((a,b)=>b.revenue-a.revenue);

  return { sources, total: sources.reduce((a,s)=>a+s.revenue,0), metrics: db.metrics || {} };
}

function updateVentureFactoryStates() {
  const db = readDB();
  db.ventures = db.ventures || [];
  const stages = ["discover","validate","build","launch","route","monetize","scale","clone","acquire"];

  db.ventures = db.ventures.map(v => {
    const leads = (db.leads || []).length;
    const merchants = (db.merchants || []).length;
    const revenue = db.metrics.closedRevenue || 0;
    let stage = "discover";
    if (v.assets?.length) stage = "build";
    if (leads > 0) stage = "route";
    if (merchants > 0) stage = "launch";
    if (revenue > 0) stage = "monetize";
    if ((db.metrics.cloneCandidates || 0) > 0) stage = "clone";

    return { ...v, factoryStage: stage, stageIndex: stages.indexOf(stage), stages };
  });

  writeDB(db);
  logEvent("venture.factory.updated", { ventures: db.ventures.length });
  return db.ventures;
}

module.exports.scanMarkets = scanMarkets;
module.exports.createEvidence = createEvidence;
module.exports.enrichMerchantIntelligence = enrichMerchantIntelligence;
module.exports.scoreRevenueRoutes = scoreRevenueRoutes;
module.exports.updateAssetGenome = updateAssetGenome;
module.exports.makeTwinDecision = makeTwinDecision;
module.exports.getRevenueMap = getRevenueMap;
module.exports.updateVentureFactoryStates = updateVentureFactoryStates;

const { RIVAL_CONFIG } = require("./config");

function createInvoice(input = {}) {
  const db = readDB();
  db.invoices = db.invoices || [];
  const merchant = (db.merchants || []).find(m => m.id === input.merchantId) || null;
  const plan = RIVAL_CONFIG.plans.find(p => p.id === input.plan) || RIVAL_CONFIG.plans[1];
  const setupFee = Number(input.setupFee || 0);
  const leadFees = Number(input.leadFees || 0);
  const revenueShare = Number(input.revenueShare || 0);
  const amount = plan.price + setupFee + leadFees + revenueShare;

  const invoice = {
    id: crypto.randomUUID(),
    merchantId: merchant?.id || null,
    merchantName: merchant?.name || "Manual Customer",
    plan: plan.id,
    subscriptionAmount: plan.price,
    setupFee,
    leadFees,
    revenueShare,
    amount,
    status: "draft",
    checkoutUrl: `/api/payments/checkout?invoiceId=`,
    createdAt: new Date().toISOString(),
    payableNote: "Local MVP payment record. Replace with Stripe Checkout when deploying publicly."
  };
  invoice.checkoutUrl += invoice.id;

  db.invoices.unshift(invoice);
  db.metrics.invoices = db.invoices.length;
  db.metrics.invoicePipeline = db.invoices.reduce((a,i)=>a+(i.amount||0),0);
  writeDB(db);
  logEvent("invoice.created", { invoiceId: invoice.id, amount });
  return invoice;
}

function fakeCheckout(invoiceId) {
  const db = readDB();
  const invoice = (db.invoices || []).find(i => i.id === invoiceId);
  if (!invoice) throw new Error("Invoice not found.");
  invoice.status = "paid";
  invoice.paidAt = new Date().toISOString();

  db.metrics.closedRevenue = (db.metrics.closedRevenue || 0) + invoice.amount;
  db.metrics.mrr = (db.metrics.mrr || 0) + invoice.subscriptionAmount;
  writeDB(db);
  logEvent("invoice.paid", { invoiceId, amount: invoice.amount });
  return invoice;
}

function createCRMDeal(input = {}) {
  const db = readDB();
  db.crm = db.crm || [];
  const deal = {
    id: crypto.randomUUID(),
    name: String(input.name || "New Merchant Deal"),
    merchantId: input.merchantId || null,
    stage: String(input.stage || "prospect"),
    value: Number(input.value || 499),
    probability: Number(input.probability || 25),
    nextAction: String(input.nextAction || "Contact merchant and pitch Rival plan."),
    createdAt: new Date().toISOString()
  };
  db.crm.unshift(deal);
  db.metrics.crmDeals = db.crm.length;
  db.metrics.crmPipeline = db.crm.reduce((a,d)=>a+(d.value*(d.probability/100)),0);
  writeDB(db);
  logEvent("crm.deal.created", { dealId: deal.id, value: deal.value });
  return deal;
}

function runCloneEngine() {
  const db = readDB();
  db.cloneRuns = db.cloneRuns || [];
  const assets = updateAssetGenome();
  const winners = assets.filter(a => a.genome?.cloneRecommendation).slice(0, 5);
  const clones = winners.flatMap(a => ["La Crosse", "Winona", "Rochester"].map(city => createAsset({ idea: `${city} clone of ${a.title}` })));

  const run = {
    id: crypto.randomUUID(),
    winners: winners.map(w => w.id),
    clones: clones.map(c => c.id),
    createdAt: new Date().toISOString(),
    nextAction: "Open cloned assets, connect local SEO pages, add merchants, route leads."
  };
  db.cloneRuns.unshift(run);
  db.metrics.cloneRuns = db.cloneRuns.length;
  db.metrics.clonesCreated = (db.metrics.clonesCreated || 0) + clones.length;
  writeDB(db);
  logEvent("clone.engine.run", { clones: clones.length });
  return { run, winners, clones };
}

function getPortfolio() {
  const db = readDB();
  const ventures = (db.ventures || []).map(v => ({
    id: v.id,
    name: v.name,
    score: v.score || 0,
    stage: v.factoryStage || "discover",
    assets: (v.assets || []).length,
    revenue: db.metrics.closedRevenue || 0,
    expected: db.metrics.expectedRevenue || 0,
    mrr: db.metrics.mrr || 0
  }));
  return {
    ventures,
    metrics: db.metrics || {},
    copyright: RIVAL_CONFIG.copyright,
    creator: RIVAL_CONFIG.creator
  };
}

module.exports.createInvoice = createInvoice;
module.exports.fakeCheckout = fakeCheckout;
module.exports.createCRMDeal = createCRMDeal;
module.exports.runCloneEngine = runCloneEngine;
module.exports.getPortfolio = getPortfolio;
module.exports.RIVAL_CONFIG = RIVAL_CONFIG;

function createCommission(input = {}) {
  const db = readDB();
  db.commissions = db.commissions || [];

  const grossRevenue = Number(input.grossRevenue || 0);
  const rate = Number(input.rate || 15);
  const commission = Math.round(grossRevenue * (rate / 100));

  const record = {
    id: crypto.randomUUID(),
    leadId: input.leadId || null,
    merchantId: input.merchantId || null,
    grossRevenue,
    rate,
    commission,
    status: String(input.status || "owed"),
    note: String(input.note || "Revenue-share commission recorded."),
    createdAt: new Date().toISOString()
  };

  db.commissions.unshift(record);
  db.metrics.commissionsOwed = db.commissions.filter(c=>c.status==="owed").reduce((a,c)=>a+c.commission,0);
  db.metrics.commissionsPaid = db.commissions.filter(c=>c.status==="paid").reduce((a,c)=>a+c.commission,0);
  db.metrics.totalCommissionValue = db.commissions.reduce((a,c)=>a+c.commission,0);

  writeDB(db);
  logEvent("commission.created", { commissionId: record.id, commission });
  return record;
}

function runDailyOperator() {
  const db = readDB();

  const markets = scanMarkets({ city: "Onalaska" });
  enrichMerchantIntelligence();
  const routes = scoreRevenueRoutes();
  updateAssetGenome();
  updateVentureFactoryStates();
  const decision = makeTwinDecision();

  const tasks = [
    createTask({
      title: `Sell $49 Starter plan to one merchant in ${markets.topMarket.category}`,
      type: "sales",
      priority: 100,
      nextAction: "Use merchant portal to create invoice after pitch."
    }),
    createTask({
      title: `Create evidence for 5 merchant contact attempts`,
      type: "evidence",
      priority: 95,
      nextAction: "Log call/email/response in Evidence Engine."
    }),
    createTask({
      title: `Route highest expected-value lead`,
      type: "routing",
      priority: 90,
      nextAction: routes[0] ? `Route lead ${routes[0].leadName} expected at $${routes[0].expectedValue}.` : "Capture a lead first."
    }),
    createTask({
      title: `Clone best-performing asset family`,
      type: "scale",
      priority: 80,
      nextAction: "Run Clone Engine after one win or 2+ qualified leads."
    })
  ];

  db.dailyOperatorRuns = db.dailyOperatorRuns || [];
  const run = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    topMarket: markets.topMarket,
    expectedRevenue: db.metrics.expectedRevenue || 0,
    decisionId: decision.id,
    taskIds: tasks.map(t=>t.id),
    nextAction: tasks[0].nextAction
  };

  db.dailyOperatorRuns.unshift(run);
  db.metrics.dailyOperatorRuns = db.dailyOperatorRuns.length;
  writeDB(db);
  logEvent("daily.operator.run", { runId: run.id, expectedRevenue: run.expectedRevenue });
  return { run, markets, routes, decision, tasks };
}

module.exports.createCommission = createCommission;
module.exports.runDailyOperator = runDailyOperator;
