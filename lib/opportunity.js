const store = require("./store");

function money(n) {
  return Math.max(0, Math.round(Number(n || 0)));
}

function priorityScore(o) {
  const revenue = Math.min(100, o.expectedRevenue / 500);
  const profit = Math.min(100, o.expectedProfit / 250);
  const confidence = o.confidence || 50;
  const capitalEfficiency = o.capitalRequired ? Math.min(100, (o.expectedProfit / o.capitalRequired) * 10) : 80;
  const speed = Math.max(0, 100 - (o.timeToRevenue || 30));
  return Math.round(revenue * .25 + profit * .25 + confidence * .2 + capitalEfficiency * .2 + speed * .1);
}

function buildOpportunityGraph(input = {}) {
  const db = store.readDB();
  const city = input.city || "Onalaska";
  const opportunities = [];

  for (const m of db.merchants || []) {
    const expectedRevenue = money((m.expectedValuePerLead || 150) * (m.capacity || 10));
    opportunities.push({
      id: crypto.randomUUID(),
      type: "merchant",
      title: `${m.name} Growth Opportunity`,
      market: m.category,
      city: m.city,
      expectedRevenue,
      expectedProfit: money(expectedRevenue * .45),
      capitalRequired: 100,
      confidence: m.score || 70,
      timeToRevenue: 7,
      constraints: ["merchant response", "lead volume", "offer proof"],
      recommendedAction: "Create invoice, route leads, record evidence.",
      sourceId: m.id
    });
  }

  for (const lead of db.leads || []) {
    opportunities.push({
      id: crypto.randomUUID(),
      type: "lead",
      title: `${lead.category} lead in ${lead.city}`,
      market: lead.category,
      city: lead.city,
      expectedRevenue: money(lead.estimatedValue || 100),
      expectedProfit: money((lead.estimatedValue || 100) * .35),
      capitalRequired: 25,
      confidence: lead.score || 60,
      timeToRevenue: 3,
      constraints: ["merchant match", "contact speed", "close tracking"],
      recommendedAction: "Route to highest-value merchant today.",
      sourceId: lead.id
    });
  }

  for (const v of db.ventures || []) {
    const value = money(v.metrics?.estimatedMonthlyValue || v.score * 1000);
    opportunities.push({
      id: crypto.randomUUID(),
      type: "venture",
      title: v.name,
      market: v.model?.customer || "venture",
      city,
      expectedRevenue: value,
      expectedProfit: money(value * .4),
      capitalRequired: 500,
      confidence: v.score || 70,
      timeToRevenue: 21,
      constraints: ["merchant density", "traffic", "evidence", "payments"],
      recommendedAction: "Launch, route demand, sell merchant plan, clone winner.",
      sourceId: v.id
    });
  }

  for (const a of db.assets || []) {
    const genome = a.genome || {};
    const expectedRevenue = money((genome.leads || 1) * 150 + (genome.roi || 1) * 250);
    opportunities.push({
      id: crypto.randomUUID(),
      type: "asset",
      title: a.title,
      market: genome.sourceMarket || a.blueprint || "asset",
      city,
      expectedRevenue,
      expectedProfit: money(expectedRevenue * .5),
      capitalRequired: 75,
      confidence: genome.cloneRecommendation ? 85 : 62,
      timeToRevenue: 14,
      constraints: ["traffic", "conversion", "merchant routing"],
      recommendedAction: genome.cloneRecommendation ? "Clone this asset family." : "Drive traffic and record outcomes.",
      sourceId: a.id
    });
  }

  for (const o of opportunities) o.priorityScore = priorityScore(o);
  opportunities.sort((a,b)=>b.priorityScore-a.priorityScore);

  db.opportunityGraph = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    city,
    opportunities,
    topOpportunity: opportunities[0] || null
  };

  db.metrics.opportunitiesDiscovered = opportunities.length;
  db.metrics.topOpportunityScore = opportunities[0]?.priorityScore || 0;
  db.metrics.expectedPortfolioRevenue = opportunities.reduce((a,o)=>a+o.expectedRevenue,0);
  store.writeDB(db);
  store.logEvent("opportunity.graph.built", { count: opportunities.length, top: opportunities[0]?.title });
  return db.opportunityGraph;
}

function allocateCapital(input = {}) {
  const db = store.readDB();
  const capital = money(input.capital || 1000);
  const graph = db.opportunityGraph || buildOpportunityGraph(input);
  const top = (graph.opportunities || []).slice(0, 5);
  const totalScore = top.reduce((a,o)=>a+o.priorityScore,0) || 1;

  const allocations = top.map(o => ({
    id: crypto.randomUUID(),
    opportunityId: o.id,
    title: o.title,
    type: o.type,
    priorityScore: o.priorityScore,
    allocatedCapital: money(capital * (o.priorityScore / totalScore)),
    expectedRevenue: o.expectedRevenue,
    expectedROI: o.capitalRequired ? Math.round((o.expectedProfit / Math.max(1,o.capitalRequired))*100)/100 : 1,
    action: o.recommendedAction
  }));

  db.allocations = db.allocations || [];
  const run = {
    id: crypto.randomUUID(),
    capital,
    allocations,
    createdAt: new Date().toISOString(),
    nextAction: allocations[0]?.action || "Build opportunity graph first."
  };
  db.allocations.unshift(run);
  db.metrics.allocatedCapital = capital;
  db.metrics.allocationExpectedRevenue = allocations.reduce((a,x)=>a+x.expectedRevenue,0);
  store.writeDB(db);
  store.logEvent("capital.allocated", { capital, count: allocations.length });
  return run;
}

function deployTopOpportunity(input = {}) {
  const db = store.readDB();
  const graph = db.opportunityGraph || buildOpportunityGraph(input);
  const top = graph.topOpportunity;
  if (!top) throw new Error("No opportunity available.");

  const result = store.createEnterprise({
    idea: `${top.title} — ${top.recommendedAction}`,
    city: top.city || input.city || "Onalaska",
    niche: top.market || "local commerce"
  });

  const allocation = allocateCapital({ capital: input.capital || 1000 });

  const decision = {
    id: crypto.randomUUID(),
    opportunityId: top.id,
    action: "deployed_top_opportunity",
    companyId: result.company.id,
    expectedRevenue: top.expectedRevenue,
    priorityScore: top.priorityScore,
    confidence: top.confidence,
    createdAt: new Date().toISOString()
  };

  db.capitalDecisions = db.capitalDecisions || [];
  db.capitalDecisions.unshift(decision);
  store.writeDB(db);
  store.logEvent("opportunity.deployed", decision);
  return { decision, opportunity: top, enterprise: result, allocation };
}

function getCapitalIntelligence() {
  const db = store.readDB();
  return {
    graph: db.opportunityGraph || null,
    allocations: db.allocations || [],
    capitalDecisions: db.capitalDecisions || [],
    metrics: db.metrics || {}
  };
}

module.exports = { buildOpportunityGraph, allocateCapital, deployTopOpportunity, getCapitalIntelligence };
