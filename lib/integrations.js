const { readDB, writeDB, logEvent } = require("./store");

const providers = [
  {
    id: "gmail",
    name: "Gmail Drafts",
    type: "email_draft",
    approvedUse: "Create reviewed drafts only. User manually sends.",
    envRequired: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "GOOGLE_REFRESH_TOKEN"],
    enabled: false
  },
  {
    id: "resend",
    name: "Resend",
    type: "permission_email",
    approvedUse: "Transactional or permission-based email only.",
    envRequired: ["RESEND_API_KEY"],
    enabled: false
  },
  {
    id: "postmark",
    name: "Postmark",
    type: "transactional_email",
    approvedUse: "Transactional email only.",
    envRequired: ["POSTMARK_SERVER_TOKEN"],
    enabled: false
  },
  {
    id: "twilio",
    name: "Twilio",
    type: "opt_in_sms",
    approvedUse: "SMS only for opt-in contacts.",
    envRequired: ["TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN", "TWILIO_FROM_NUMBER"],
    enabled: false
  },
  {
    id: "cashapp",
    name: "Cash App",
    type: "manual_payment",
    approvedUse: "Manual payment collection and proof verification.",
    envRequired: [],
    enabled: true
  }
];

function getIntegrations() {
  const db = readDB();
  db.integrations = db.integrations || providers;
  const enriched = db.integrations.map(p => ({
    ...p,
    configured: (p.envRequired || []).every(k => Boolean(process.env[k])),
    active: Boolean(p.enabled) && (p.envRequired || []).every(k => Boolean(process.env[k]))
  }));
  db.integrations = enriched;
  writeDB(db);
  return enriched;
}

function setIntegration(input = {}) {
  const db = readDB();
  db.integrations = db.integrations || providers;
  db.integrations = db.integrations.map(p => p.id === input.id ? {
    ...p,
    enabled: Boolean(input.enabled),
    approvedUse: input.approvedUse || p.approvedUse,
    updatedAt: new Date().toISOString()
  } : p);
  writeDB(db);
  logEvent("integration.updated", { id: input.id, enabled: input.enabled });
  return getIntegrations();
}

function createApprovedDraft(outreachId) {
  const db = readDB();
  const integrations = getIntegrations();
  const gmail = integrations.find(x => x.id === "gmail");
  const item = (db.outreachQueue || []).find(x => x.id === outreachId);
  if (!item) throw new Error("Outreach item not found.");
  if (!gmail?.active) throw new Error("Gmail API not configured. Use manual mailto draft until OAuth env vars are added.");

  db.apiDrafts = db.apiDrafts || [];
  const draft = {
    id: crypto.randomUUID(),
    provider: "gmail",
    outreachId,
    to: "",
    subject: item.subject,
    body: item.message,
    status: "created_locally_pending_provider_send",
    complianceStatus: "requires_manual_recipient_review",
    createdAt: new Date().toISOString()
  };
  db.apiDrafts.unshift(draft);
  item.status = "gmail_api_draft_ready";
  item.draftId = draft.id;
  writeDB(db);
  logEvent("gmail.draft.prepared", { outreachId, draftId: draft.id });
  return draft;
}

module.exports = { getIntegrations, setIntegration, createApprovedDraft };
