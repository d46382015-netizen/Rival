const { readDB, writeDB, logEvent } = require("./store");

const rules = [
  "Only contact relevant real businesses.",
  "Use manually reviewed messages unless an approved API and consent basis exists.",
  "No purchased spam lists.",
  "Do not use deceptive identity, false claims, or fake revenue claims.",
  "Stop contacting anyone who opts out or says no.",
  "SMS requires opt-in.",
  "Mass email requires permission basis, unsubscribe handling, and provider compliance.",
  "Real revenue requires payment proof."
];

function complianceState() {
  const db = readDB();
  db.complianceRules = db.complianceRules || rules;
  db.optOuts = db.optOuts || [];
  db.approvals = db.approvals || [];
  writeDB(db);
  return {
    rules: db.complianceRules,
    optOuts: db.optOuts,
    approvals: db.approvals,
    metrics: db.metrics || {}
  };
}

function addApproval(input = {}) {
  const db = readDB();
  db.approvals = db.approvals || [];
  const approval = {
    id: crypto.randomUUID(),
    type: input.type || "manual_send_approval",
    outreachId: input.outreachId || null,
    approvedBy: input.approvedBy || "Dakota Lee Jonsgaard",
    note: input.note || "Approved after manual review.",
    createdAt: new Date().toISOString()
  };
  db.approvals.unshift(approval);
  writeDB(db);
  logEvent("compliance.approval", approval);
  return approval;
}

function addOptOut(input = {}) {
  const db = readDB();
  db.optOuts = db.optOuts || [];
  const opt = {
    id: crypto.randomUUID(),
    contact: String(input.contact || "").trim(),
    reason: input.reason || "Requested no contact",
    createdAt: new Date().toISOString()
  };
  if (!opt.contact) throw new Error("contact required");
  db.optOuts.unshift(opt);
  writeDB(db);
  logEvent("compliance.optout", opt);
  return opt;
}

module.exports = { complianceState, addApproval, addOptOut };
