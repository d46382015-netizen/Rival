#!/usr/bin/env bash
set -e
node <<'NODE'
const { readDB, writeDB } = require("./lib/store");
const db = readDB();
const seen = new Set();
db.outreachQueue = (db.outreachQueue || []).filter(x => {
  const key = `${String(x.city||"").toLowerCase()}::${String(x.industry||"").toLowerCase()}`;
  if (seen.has(key)) return false;
  seen.add(key);
  x.status = x.status || "approved_draft";
  x.replyStatus = x.replyStatus || "none";
  x.paymentStatus = x.paymentStatus || "unpaid";
  return true;
});
db.metrics.outreachQueued = db.outreachQueue.length;
writeDB(db);
console.log(JSON.stringify({ outreachQueued: db.outreachQueue.length }, null, 2));
NODE
