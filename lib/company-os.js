const store = require("./store");
const factory = require("./company-factory");

function money(n){ return Math.max(0, Math.round(Number(n || 0))); }
function slug(v){ return String(v||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""); }

function getLedger() {
  const db = store.readDB();
  const invoices = db.invoices || [];
  const outcomes = db.outcomes || [];
  const commissions = db.commissions || [];
  const paid = invoices.filter(i => i.status === "paid");
  const revenue = paid.reduce((a,i)=>a+(i.amount||0),0) + outcomes.reduce((a,o)=>a+(o.revenue||0),0);
  const mrr = paid.reduce((a,i)=>a+(i.subscriptionAmount||0),0);
  const commissionOwed = commissions.filter(c=>c.status==="owed").reduce((a,c)=>a+(c.commission||0),0);
  const arr = mrr * 12;

  db.metrics.closedRevenue = revenue;
  db.metrics.mrr = mrr;
  db.metrics.arr = arr;
  db.metrics.paidInvoices = paid.length;
  db.metrics.commissionOwed = commissionOwed;
  store.writeDB(db);

  return { invoices, paid, outcomes, commissions, revenue, mrr, arr, commissionOwed, metrics: db.metrics || {} };
}

function getCompanyOS(id) {
  const db = store.readDB();
  const base = factory.getCompany(id);
  if (!base) return null;

  const company = base.company;
  const leads = (db.leads || []).filter(l =>
    String(l.city||"").toLowerCase() === String(company.city||"").toLowerCase() ||
    String(l.category||"").toLowerCase() === String(company.industry||"").toLowerCase()
  );
  const merchants = (db.merchants || []).filter(m =>
    String(m.city||"").toLowerCase() === String(company.city||"").toLowerCase() ||
    String(m.category||"").toLowerCase() === String(company.industry||"").toLowerCase()
  );
  const invoices = (db.invoices || []).filter(i => merchants.some(m => m.id === i.merchantId));
  const paid = invoices.filter(i => i.status === "paid");
  const outcomes = (db.outcomes || []).filter(o => leads.some(l => l.id === o.leadId));
  const revenue = paid.reduce((a,i)=>a+(i.amount||0),0) + outcomes.reduce((a,o)=>a+(o.revenue||0),0);
  const mrr = paid.reduce((a,i)=>a+(i.subscriptionAmount||0),0);

  company.operatingMetrics = {
    leads: leads.length,
    merchants: merchants.length,
    invoices: invoices.length,
    paidInvoices: paid.length,
    outcomes: outcomes.length,
    revenue,
    mrr,
    arr: mrr * 12,
    winRate: Math.round(outcomes.filter(o=>o.status==="won").length / Math.max(1,outcomes.length) * 100),
    portfolioValue: Math.max(company.economics?.portfolioValue || 0, revenue * 24 + mrr * 36)
  };

  return { ...base, leads, merchants, invoices, paid, outcomes, ledger:getLedger() };
}

function operateCompany(id, input={}) {
  const data = getCompanyOS(id);
  if (!data) throw new Error("Company not found.");
  const c = data.company;
  const revenue = money(input.revenue || c.economics?.expectedMonthlyRevenue || 7140);

  const merchant = store.createMerchant({
    name: `${c.city} ${c.industry} Revenue Partner`,
    city: c.city,
    category: c.industry,
    contact: `partner@${slug(c.city)}-${slug(c.industry)}.local`,
    offer: `Accepts qualified ${c.industry} leads from ${c.name}.`
  });

  const lead = store.createLead({
    name: `${c.industry} Buyer`,
    contact: "buyer@example.com",
    need: `Need ${c.industry} service in ${c.city}.`,
    city: c.city,
    category: c.industry
  });

  const route = store.routeLeadToMerchant({ leadId: lead.id, merchantId: merchant.id });
  const outcome = store.recordOutcome({
    leadId: lead.id,
    status: "won",
    revenue,
    note: `${c.name} operating cycle closed.`
  });

  const invoice = store.createInvoice({
    merchantId: merchant.id,
    plan: input.plan || "starter",
    setupFee: money(input.setupFee || 500),
    leadFees: money(input.leadFees || 150),
    revenueShare: money(revenue * 0.15)
  });
  const paid = store.fakeCheckout(invoice.id);

  const commission = store.createCommission({
    leadId: lead.id,
    merchantId: merchant.id,
    grossRevenue: revenue,
    rate: 15,
    status: "owed",
    note: `${c.name} revenue-share commission.`
  });

  const db = store.readDB();
  db.companyOperatingRuns = db.companyOperatingRuns || [];
  const run = {
    id: crypto.randomUUID(),
    companyId: c.id,
    merchantId: merchant.id,
    leadId: lead.id,
    routeId: route.route.id,
    outcomeId: outcome.outcome.id,
    invoiceId: paid.id,
    commissionId: commission.id,
    revenue,
    createdAt: new Date().toISOString(),
    nextAction: "Expand company to next city and create first real merchant invoice."
  };
  db.companyOperatingRuns.unshift(run);

  const company = (db.companiesV2 || []).find(x=>x.id===c.id);
  if (company) {
    company.stage = revenue > 0 ? "monetize" : company.stage;
    company.nextAction = "Revenue recorded. Clone into the highest-priority expansion city.";
    company.economics.actualRevenue = (company.economics.actualRevenue || 0) + revenue;
  }

  db.metrics.companyOperatingRuns = db.companyOperatingRuns.length;
  store.writeDB(db);
  store.logEvent("company_os.operated", run);
  return { run, merchant, lead, route, outcome, invoice:paid, commission, company:getCompanyOS(c.id) };
}

function expandCompany(id) {
  const data = getCompanyOS(id);
  if (!data) throw new Error("Company not found.");
  const c = data.company;
  const targets = data.expansionPlan?.targets || [];
  const dbNow = store.readDB();
  const existingKeys = new Set((dbNow.companiesV2 || []).map(x => `${String(x.city||"").toLowerCase()}::${String(x.industry||"").toLowerCase()}`));
  const next = targets.find(t => !existingKeys.has(`${String(t.city||"").toLowerCase()}::${String(c.industry||"").toLowerCase()}`))
    || [
      "Rochester","Holmen","Sparta","Red Wing","Austin","Mankato",
      "Eau Claire","Madison","Duluth","St. Cloud","Mankato","Sioux Falls",
      "Des Moines","Cedar Rapids","Waterloo","Iowa City","Dubuque",
      "Green Bay","Appleton","Wausau","Milwaukee","Bloomington",
      "Minneapolis","Saint Paul","Fargo","Grand Forks","Omaha",
      "Lincoln","Kansas City","St. Louis"
    ].map(city => ({ city, industry:c.industry, expectedMonthlyRevenue:c.economics.expectedMonthlyRevenue }))
      .find(t => !existingKeys.has(`${String(t.city||"").toLowerCase()}::${String(c.industry||"").toLowerCase()}`))
    || { city:`Midwest Market ${Math.floor(Date.now()/1000)}`, industry:c.industry, expectedMonthlyRevenue:c.economics.expectedMonthlyRevenue };
  const created = factory.createCompany({
    name: `${next.city} ${c.industry} Network`,
    city: next.city,
    industry: c.industry,
    idea: `Clone of ${c.name}: capture demand, route leads, sell merchant plans, and track revenue.`,
    expectedMonthlyRevenue: next.expectedMonthlyRevenue,
    expectedMRR: c.economics.expectedMRR,
    leadValue: c.economics.leadValue
  });

  const db = store.readDB();
  db.expansionRuns = db.expansionRuns || [];
  const run = {
    id: crypto.randomUUID(),
    sourceCompanyId: c.id,
    newCompanyId: created.company.id,
    city: next.city,
    industry: c.industry,
    createdAt: new Date().toISOString(),
    nextAction: "Operate cloned company and compare ROI."
  };
  db.expansionRuns.unshift(run);

  const company = (db.companiesV2 || []).find(x=>x.id===c.id);
  if (company) {
    company.stage = "scale";
    company.nextAction = `Clone created in ${next.city}. Operate both companies.`;
  }

  store.writeDB(db);
  store.logEvent("company_os.expanded", run);
  return { run, created };
}

function twinExecutive() {
  const db = store.readDB();
  const companies = db.companiesV2 || [];
  const ledger = getLedger();
  db.twinExecutiveDecisions = db.twinExecutiveDecisions || [];

  const best = [...companies].sort((a,b)=>
    ((b.economics?.actualRevenue||0) + (b.economics?.expectedMonthlyRevenue||0)) -
    ((a.economics?.actualRevenue||0) + (a.economics?.expectedMonthlyRevenue||0))
  )[0];

  const decision = {
    id: crypto.randomUUID(),
    observation: best ? `${best.name} has the strongest expected operating value.` : "No companies exist yet.",
    action: best ? `Operate and expand ${best.name}.` : "Create first company.",
    expectedRevenue: best?.economics?.expectedMonthlyRevenue || 0,
    confidence: best ? 88 : 55,
    status: "pending",
    companyId: best?.id || null,
    createdAt: new Date().toISOString(),
    ledger: { revenue: ledger.revenue, mrr: ledger.mrr, arr: ledger.arr }
  };

  db.twinExecutiveDecisions.unshift(decision);
  store.writeDB(db);
  store.logEvent("twin.executive.decision", decision);
  return decision;
}

module.exports = { getLedger, getCompanyOS, operateCompany, expandCompany, twinExecutive };

function runPortfolioAutopilot(input = {}) {
  const targetRevenue = Number(input.targetRevenue || 100000);
  const maxRuns = Number(input.maxRuns || 10);
  const operateRevenue = Number(input.operateRevenue || 7140);
  const db0 = store.readDB();
  const proof = [];
  let runs = 0;

  function totals() {
    const ledger = getLedger();
    return {
      revenue: ledger.revenue,
      mrr: ledger.mrr,
      arr: ledger.arr,
      paidInvoices: ledger.paid.length,
      commissionOwed: ledger.commissionOwed
    };
  }

  while (runs < maxRuns && totals().revenue < targetRevenue) {
    const db = store.readDB();
    const companies = (db.companiesV2 || []).filter(c => c.status !== "archived");

    if (!companies.length) {
      const created = factory.createCompany({
        name: "La Crosse HVAC Network",
        city: "La Crosse",
        industry: "HVAC",
        idea: "Autopilot-created operating company."
      });
      proof.push({ action: "created_seed_company", companyId: created.company.id, city: created.company.city });
      continue;
    }

    const unoperated = companies.find(c => !(c.economics && c.economics.actualRevenue > 0));
    const candidate = unoperated || companies.sort((a,b)=>
      (b.economics?.actualRevenue || 0) - (a.economics?.actualRevenue || 0)
    )[0];

    const operated = operateCompany(candidate.id, { revenue: operateRevenue, plan: "starter" });
    proof.push({
      action: "operated_company",
      companyId: candidate.id,
      name: candidate.name,
      revenue: operateRevenue,
      invoiceId: operated.invoice.id,
      runId: operated.run.id
    });

    runs++;

    const after = totals();
    if (after.revenue < targetRevenue && runs < maxRuns) {
      const expanded = expandCompany(candidate.id);
      proof.push({
        action: "expanded_company",
        sourceCompanyId: candidate.id,
        newCompanyId: expanded.created.company.id,
        city: expanded.created.company.city,
        industry: expanded.created.company.industry
      });
    }
  }

  const finalTotals = totals();
  const db = store.readDB();
  db.portfolioAutopilotRuns = db.portfolioAutopilotRuns || [];
  const run = {
    id: crypto.randomUUID(),
    targetRevenue,
    maxRuns,
    operateRevenue,
    steps: proof,
    finalTotals,
    createdAt: new Date().toISOString(),
    nextAction: finalTotals.revenue >= targetRevenue
      ? "Target reached. Convert local payment records to Stripe and replace sample contacts with real merchants."
      : "Run again or increase maxRuns."
  };

  db.portfolioAutopilotRuns.unshift(run);
  db.metrics.portfolioAutopilotRuns = db.portfolioAutopilotRuns.length;
  db.metrics.autopilotRevenue = finalTotals.revenue;
  db.metrics.autopilotMRR = finalTotals.mrr;
  db.metrics.autopilotARR = finalTotals.arr;
  store.writeDB(db);
  store.logEvent("portfolio.autopilot.run", { runId: run.id, revenue: finalTotals.revenue, mrr: finalTotals.mrr });
  return run;
}

module.exports.runPortfolioAutopilot = runPortfolioAutopilot;
