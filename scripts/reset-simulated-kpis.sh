#!/usr/bin/env bash
set -e
node <<'NODE'
const { readDB, writeDB } = require("./lib/store");
const db = readDB();
db.metrics = db.metrics || {};
db.metrics.realRevenue = db.realPayments?.reduce((a,p)=>a+(p.amount||0),0) || 0;
db.metrics.realPaidInvoices = db.realPayments?.length || 0;
db.metrics.realMRR = db.realPayments?.filter(p=>p.amount===49).reduce((a,p)=>a+p.amount,0) || 0;
db.metrics.realARR = db.metrics.realMRR * 12;
db.metrics.sandboxRevenue = db.metrics.closedRevenue || 0;
db.metrics.sandboxMRR = db.metrics.mrr || 0;
writeDB(db);
console.log(JSON.stringify({
  realRevenue: db.metrics.realRevenue,
  sandboxRevenue: db.metrics.sandboxRevenue,
  note: "Dashboard now prioritizes real verified payments."
}, null, 2));
NODE
