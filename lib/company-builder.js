const { readDB, writeDB, logEvent } = require("./store");

function slug(v){return String(v||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"").slice(0,90)}
function id(){return crypto.randomUUID()}
function clean(v,n){v=String(v||"").trim(); if(v.length<3) throw new Error(`${n} required`); return v}

const companyTypes = {
  saas: ["auth","dashboard","billing","workspace","api","admin","analytics","support"],
  marketplace: ["seller_portal","buyer_portal","listings","checkout","reviews","messaging","admin"],
  agency: ["offer_page","client_intake","proposal_system","delivery_pipeline","invoice_system","case_studies"],
  media: ["publication","newsletter","content_calendar","sponsorships","memberships","analytics"],
  enterprise: ["admin_console","team_roles","audit_logs","data_model","api_gateway","compliance","billing"]
};

function buildCompany(input={}) {
  const db = readDB();
  db.builtCompanies = db.builtCompanies || [];
  db.productModules = db.productModules || [];
  db.companyValidation = db.companyValidation || [];

  const type = clean(input.type || "saas", "type").toLowerCase();
  const name = clean(input.name, "company name");
  const customer = clean(input.customer, "customer");
  const problem = clean(input.problem, "problem");
  const offer = clean(input.offer, "offer");
  const pricing = clean(input.pricing || "$49/mo starter, $199/mo growth, $999/mo enterprise", "pricing");

  const company = {
    id:id(),
    name,
    slug:slug(name),
    type,
    status:"build_ready",
    createdAt:new Date().toISOString(),
    founder:"© Dakota Lee Jonsgaard",
    customer,
    problem,
    offer,
    pricing,
    moat:[
      "data compounding",
      "workflow lock-in",
      "automation layer",
      "operating history",
      "customer-owned dashboard"
    ],
    realGate:"Requires real customer, payment proof, or signed pilot before Real Revenue.",
    nextAction:"Build MVP module, connect persistence, create payment/intake, validate with one real customer."
  };

  const modules = (companyTypes[type] || companyTypes.saas).map((m,i)=>({
    id:id(),
    companyId:company.id,
    key:m,
    name:m.replaceAll("_"," "),
    status:i < 4 ? "implemented_spec" : "queued",
    route:`/company-builder/${company.id}#${m}`,
    api:`/api/company-builder?companyId=${company.id}&module=${m}`,
    storage:`builtCompanies.${company.id}.${m}`,
    validation:[
      "has real user action",
      "writes to storage",
      "shows measurable KPI",
      "connects to payment or proof gate"
    ],
    createdAt:new Date().toISOString()
  }));

  const validation = {
    id:id(),
    companyId:company.id,
    checks:[
      {name:"real customer defined", passed:Boolean(customer)},
      {name:"real problem defined", passed:Boolean(problem)},
      {name:"monetization defined", passed:Boolean(pricing)},
      {name:"modules generated", passed:modules.length > 0},
      {name:"real revenue proof", passed:false}
    ],
    status:"needs_real_world_validation",
    createdAt:new Date().toISOString()
  };

  db.builtCompanies.unshift(company);
  db.productModules.unshift(...modules);
  db.companyValidation.unshift(validation);
  db.metrics.builtCompanies = db.builtCompanies.length;
  db.metrics.productModules = db.productModules.length;
  writeDB(db);
  logEvent("company_builder.created", { companyId:company.id, type, name });
  return {company, modules, validation};
}

function listBuiltCompanies(){
  const db = readDB();
  return {
    companies:db.builtCompanies || [],
    modules:db.productModules || [],
    validations:db.companyValidation || [],
    metrics:db.metrics || {}
  }
}

function getBuiltCompany(idv){
  const db = readDB();
  const company = (db.builtCompanies || []).find(c=>c.id===idv || c.slug===idv);
  if(!company) return null;
  return {
    company,
    modules:(db.productModules || []).filter(m=>m.companyId===company.id),
    validation:(db.companyValidation || []).find(v=>v.companyId===company.id),
    realPayments:(db.realPayments || []).filter(p=>p.companyId===company.id)
  }
}

module.exports = { buildCompany, listBuiltCompanies, getBuiltCompany };
