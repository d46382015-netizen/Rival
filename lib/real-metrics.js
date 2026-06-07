const { readDB, writeDB } = require("./store");

function realMetrics() {
  const db = readDB();
  db.realPayments = db.realPayments || [];
  db.realMerchants = db.realMerchants || [];

  const realRevenue = db.realPayments.reduce((a,p)=>a + Number(p.amount || 0), 0);
  const realPaidInvoices = db.realPayments.length;
  const realMRR = db.realPayments
    .filter(p => String(p.kind || "subscription").includes("subscription") || Number(p.amount || 0) === 49)
    .reduce((a,p)=>a + Math.min(Number(p.amount || 0), 49), 0);

  const verifiedMerchants = db.realMerchants.length;
  const realCompanies = (db.companiesV2 || []).filter(c => c.realStatus === "verified" || c.realStatus === "customer_attached").length;

  db.metrics.realRevenue = realRevenue;
  db.metrics.realPaidInvoices = realPaidInvoices;
  db.metrics.realMRR = realMRR;
  db.metrics.realARR = realMRR * 12;
  db.metrics.verifiedMerchants = verifiedMerchants;
  db.metrics.realCompanies = realCompanies;
  writeDB(db);

  return {
    realRevenue,
    realPaidInvoices,
    realMRR,
    realARR: realMRR * 12,
    verifiedMerchants,
    realCompanies,
    simulatedRevenue: db.metrics.closedRevenue || 0,
    simulatedMRR: db.metrics.mrr || 0,
    outreachQueued: (db.outreachQueue || []).length,
    realPayments: db.realPayments,
    realMerchants: db.realMerchants
  };
}

module.exports = { realMetrics };
