const store = require("./store");

const STAGES = ["discover","validate","build","launch","capture","route","monetize","scale","sell"];

function slug(v){ return String(v||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,80); }
function money(n){ return Math.max(0, Math.round(Number(n||0))); }

const assetClasses = [
  "website",
  "landing_page",
  "seo_cluster",
  "lead_magnet",
  "crm",
  "billing",
  "analytics",
  "newsletter",
  "social_content",
  "playbook",
  "dataset",
  "automation",
  "membership_pass",
  "partner_badge",
  "access_token"
];

function createCompany(input={}) {
  const db = store.readDB();
  const name = String(input.name || `${input.city || "Local"} ${input.industry || "Commerce"} Network`).trim();
  const city = String(input.city || "La Crosse").trim();
  const industry = String(input.industry || "HVAC").trim();
  const idea = String(input.idea || `Build and operate a ${industry} company in ${city}.`).trim();

  const company = {
    id: crypto.randomUUID(),
    name,
    slug: slug(name),
    city,
    industry,
    idea,
    stage: "build",
    stages: STAGES,
    status: "operating",
    createdAt: new Date().toISOString(),
    economics: {
      expectedMonthlyRevenue: money(input.expectedMonthlyRevenue || 7140),
      expectedMRR: money(input.expectedMRR || 499),
      expectedProfit: money((input.expectedMonthlyRevenue || 7140) * 0.42),
      setupFee: money(input.setupFee || 500),
      leadValue: money(input.leadValue || 357),
      portfolioValue: money((input.expectedMonthlyRevenue || 7140) * 24)
    },
    model: {
      customer: `${industry} merchants and customers in ${city}`,
      offer: `A full operating company that captures demand, routes customers, sells merchant plans, and tracks revenue.`,
      monetization: ["free listing", "$49 starter", "$199 growth", "$499 pro", "$999 enterprise", "lead fees", "setup fees", "revenue share"],
      wedge: `Own ${industry} demand in ${city}, then clone nearby.`
    },
    nextAction: "Launch website, capture leads, onboard merchants, create invoice, record outcome."
  };

  const assets = assetClasses.map(type => ({
    id: crypto.randomUUID(),
    companyId: company.id,
    type,
    name: `${company.name} ${type.replaceAll("_"," ")}`,
    status: ["website","landing_page","seo_cluster","crm","billing","analytics"].includes(type) ? "live_local" : "planned",
    url: type === "website" ? `/company-factory/${company.id}` : `/company-factory/${company.id}#${type}`,
    valueScore: type === "crm" || type === "billing" || type === "dataset" ? 92 : 80,
    createdAt: new Date().toISOString()
  }));

  const marketplaceListing = {
    id: crypto.randomUUID(),
    companyId: company.id,
    title: `${company.name} Operating Company`,
    type: "business",
    askingPrice: company.economics.portfolioValue,
    status: "not_listed",
    description: `${company.name} includes website, lead engine, merchant CRM, billing, analytics, data assets, and expansion plan.`
  };

  const expansionPlan = {
    id: crypto.randomUUID(),
    companyId: company.id,
    strategy: "city-category-clone",
    targets: ["Onalaska","Winona","Rochester","Holmen","Sparta"].filter(x=>x!==city).map(targetCity => ({
      city: targetCity,
      industry,
      expectedMonthlyRevenue: company.economics.expectedMonthlyRevenue,
      priority: 80
    }))
  };

  db.companiesV2 = db.companiesV2 || [];
  db.companyAssets = db.companyAssets || [];
  db.marketplaceListings = db.marketplaceListings || [];
  db.expansionPlans = db.expansionPlans || [];

  db.companiesV2.unshift(company);
  db.companyAssets.unshift(...assets);
  db.marketplaceListings.unshift(marketplaceListing);
  db.expansionPlans.unshift(expansionPlan);

  db.metrics.companiesV2 = db.companiesV2.length;
  db.metrics.companyAssets = db.companyAssets.length;
  db.metrics.marketplaceListings = db.marketplaceListings.length;
  db.metrics.expectedCompanyRevenue = db.companiesV2.reduce((a,c)=>a+(c.economics?.expectedMonthlyRevenue||0),0);
  db.metrics.expectedPortfolioValue = db.companiesV2.reduce((a,c)=>a+(c.economics?.portfolioValue||0),0);

  store.writeDB(db);
  store.logEvent("company_factory.company_created", { companyId: company.id, name: company.name });
  return { company, assets, marketplaceListing, expansionPlan };
}

function advanceCompany(id) {
  const db = store.readDB();
  const company = (db.companiesV2 || []).find(c=>c.id===id || c.slug===id);
  if (!company) throw new Error("Company not found.");
  const i = STAGES.indexOf(company.stage);
  company.stage = STAGES[Math.min(STAGES.length-1, Math.max(0, i+1))];
  company.nextAction = {
    validate:"Validate merchant demand and price.",
    build:"Build website, CRM, billing, analytics.",
    launch:"Publish company site and merchant offer.",
    capture:"Capture customer demand.",
    route:"Route leads to merchants.",
    monetize:"Create invoices, commissions, and subscriptions.",
    scale:"Clone winner into nearby city.",
    sell:"Package as portfolio asset or keep compounding."
  }[company.stage] || "Operate company.";
  store.writeDB(db);
  store.logEvent("company_factory.company_advanced", { companyId: company.id, stage: company.stage });
  return company;
}

function listCompanies() {
  const db = store.readDB();
  return {
    companies: db.companiesV2 || [],
    assets: db.companyAssets || [],
    listings: db.marketplaceListings || [],
    expansionPlans: db.expansionPlans || [],
    metrics: db.metrics || {}
  };
}

function getCompany(id) {
  const db = store.readDB();
  const company = (db.companiesV2 || []).find(c=>c.id===id || c.slug===id);
  if (!company) return null;
  return {
    company,
    assets: (db.companyAssets || []).filter(a=>a.companyId===company.id),
    listing: (db.marketplaceListings || []).find(l=>l.companyId===company.id),
    expansionPlan: (db.expansionPlans || []).find(p=>p.companyId===company.id)
  };
}

function listMarketplace() {
  const db = store.readDB();
  return {
    listings: db.marketplaceListings || [],
    metrics: db.metrics || {}
  };
}

module.exports = { createCompany, advanceCompany, listCompanies, getCompany, listMarketplace, assetClasses, STAGES };
