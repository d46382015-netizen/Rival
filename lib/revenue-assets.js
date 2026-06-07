const store = require("./store");

const CATEGORIES = {
  hvac: { label:"HVAC", ticket:8500, commission:15, closeRate:28 },
  roofing: { label:"Roofing", ticket:11500, commission:15, closeRate:24 },
  plumbing: { label:"Plumbing", ticket:2400, commission:12, closeRate:34 },
  electrical: { label:"Electrical", ticket:1800, commission:12, closeRate:31 },
  legal: { label:"Legal", ticket:7000, commission:10, closeRate:18 },
  dental: { label:"Dental", ticket:3200, commission:10, closeRate:22 }
};

const STAGES = ["discover","validate","launch","capture","route","close","revenue","clone","expand"];

function slug(v){ return String(v||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,80); }
function title(v){ return String(v||"").replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase()); }

function createRevenueAsset(input={}) {
  const db = store.readDB();
  const city = String(input.city || "La Crosse").trim();
  const categoryKey = slug(input.category || "hvac");
  const category = CATEGORIES[categoryKey] || CATEGORIES.hvac;
  const territory = `${city} ${category.label}`;
  const leadValue = Math.round(category.ticket * (category.closeRate/100) * (category.commission/100));
  const expectedLeads = Number(input.expectedLeads || 20);
  const expectedRevenue = leadValue * expectedLeads;

  const asset = {
    id: crypto.randomUUID(),
    type: "revenue_asset",
    family: "local-lead-network",
    city,
    category: category.label,
    slug: slug(`${city}-${category.label}-lead-network`),
    name: `${territory} Lead Network`,
    headline: `Exclusive ${category.label} Leads Delivered Directly To Your Team`,
    subheadline: `Rival captures local demand in ${city}, routes qualified opportunities to verified ${category.label} providers, and tracks revenue outcomes.`,
    stage: "capture",
    stages: STAGES,
    pricing: {
      free: 0,
      starter: 49,
      growth: 199,
      pro: 499,
      enterprise: 999
    },
    economics: {
      avgTicket: category.ticket,
      closeRate: category.closeRate,
      commissionPercent: category.commission,
      expectedLeads,
      expectedValuePerLead: leadValue,
      expectedMonthlyRevenue: expectedRevenue,
      expectedROI: Math.round((expectedRevenue / 250) * 10) / 10
    },
    pages: [
      `/revenue-assets/${slug(`${city}-${category.label}-lead-network`)}`,
      `/local/${slug(city)}/${slug(category.label)}`,
      `/website/${slug(`${city}-${category.label}`)}`
    ],
    merchantOffer: {
      promise: `Get qualified ${category.label} opportunities in ${city}.`,
      free: "Free profile + 3 leads/month",
      starter: "$49/mo for priority listing + lead inbox",
      growth: "$199/mo for CRM + automated follow-up",
      pro: "$499/mo for priority territory",
      revenueShare: `${category.commission}% commission on closed jobs`
    },
    customerOffer: `Need ${category.label} service in ${city}? Request help and get matched.`,
    metrics: { traffic:0, leads:0, routed:0, won:0, revenue:0 },
    createdAt: new Date().toISOString(),
    nextAction: "Acquire 5 merchants, submit test lead, route demand, record outcome, then clone to nearby cities."
  };

  db.revenueAssets = db.revenueAssets || [];
  db.revenueAssets.unshift(asset);
  db.metrics.revenueAssets = db.revenueAssets.length;
  db.metrics.revenueAssetExpectedRevenue = db.revenueAssets.reduce((a,x)=>a+(x.economics?.expectedMonthlyRevenue||0),0);

  store.writeDB(db);
  store.logEvent("revenue_asset.created", { assetId: asset.id, city, category: category.label, expectedRevenue });
  return asset;
}

function advanceRevenueAsset(id, action="next") {
  const db = store.readDB();
  const a = (db.revenueAssets || []).find(x => x.id === id || x.slug === id);
  if (!a) throw new Error("Revenue asset not found.");
  const i = STAGES.indexOf(a.stage);
  a.stage = STAGES[Math.min(STAGES.length-1, Math.max(0, i+1))];

  if (a.stage === "capture") a.nextAction = "Drive traffic to lead capture page.";
  if (a.stage === "route") a.nextAction = "Route leads to best merchant by expected revenue.";
  if (a.stage === "close") a.nextAction = "Record merchant response, quote, and outcome.";
  if (a.stage === "revenue") a.nextAction = "Create invoice or commission record.";
  if (a.stage === "clone") a.nextAction = "Clone winning page family to nearby city.";
  if (a.stage === "expand") a.nextAction = "Launch same category across region.";

  store.writeDB(db);
  store.logEvent("revenue_asset.advanced", { assetId: a.id, stage: a.stage });
  return a;
}

function merchantSignup(input={}) {
  const merchant = store.createMerchant({
    name: input.name,
    city: input.city,
    category: input.category,
    contact: input.contact,
    offer: input.offer || "Signed up to receive Rival routed leads."
  });

  merchant.capacity = Number(input.capacity || 20);
  merchant.avgTicket = Number(input.avgTicket || 8500);
  merchant.closeRate = Number(input.closeRate || 25);
  merchant.commission = Number(input.commission || 15);
  merchant.expectedValuePerLead = Math.round(merchant.avgTicket * (merchant.closeRate/100) * (merchant.commission/100));
  merchant.plan = input.plan || "free";
  merchant.status = "signed_up";

  const db = store.readDB();
  const idx = db.merchants.findIndex(m=>m.id===merchant.id);
  if (idx >= 0) db.merchants[idx] = merchant;
  store.writeDB(db);
  store.logEvent("merchant.signup", { merchantId: merchant.id, plan: merchant.plan });
  return merchant;
}

function cloneWinner(id) {
  const db = store.readDB();
  const a = (db.revenueAssets || []).find(x => x.id === id || x.slug === id);
  if (!a) throw new Error("Revenue asset not found.");
  const cities = ["Onalaska","Winona","Rochester","Holmen","Sparta"].filter(c=>c!==a.city).slice(0,3);
  const clones = cities.map(city => createRevenueAsset({ city, category: a.category, expectedLeads: a.economics.expectedLeads }));
  a.stage = "expand";
  a.nextAction = "Winner cloned. Add merchants in clone cities.";
  store.writeDB(db);
  store.logEvent("revenue_asset.cloned", { source: a.id, clones: clones.length });
  return { source:a, clones };
}

function listRevenueAssets() {
  const db = store.readDB();
  return { assets: db.revenueAssets || [], metrics: db.metrics || {} };
}

module.exports = { createRevenueAsset, advanceRevenueAsset, merchantSignup, cloneWinner, listRevenueAssets, STAGES, CATEGORIES };
