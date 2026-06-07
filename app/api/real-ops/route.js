const { readDB, writeDB, logEvent, createMerchant, createInvoice } = require("../../../lib/store");

function requireReal(v, name) {
  if (!v || String(v).trim().length < 3) throw new Error(`${name} required`);
  if (String(v).includes("example.com") || String(v).includes(".local") || String(v).toLowerCase().includes("test")) {
    throw new Error(`${name} must be real`);
  }
  return String(v).trim();
}

export async function GET() {
  const db = readDB();
  return Response.json({
    realMerchants: db.realMerchants || [],
    realPayments: db.realPayments || [],
    outreachQueue: db.outreachQueue || [],
    metrics: db.metrics || {}
  });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const merchant = createMerchant({
      name: requireReal(body.name, "Merchant name"),
      city: requireReal(body.city, "City"),
      category: requireReal(body.category, "Category"),
      contact: requireReal(body.contact, "Real phone/email/contact"),
      offer: body.offer || `Verified ${body.category} provider in ${body.city}`
    });

    const invoice = createInvoice({
      merchantId: merchant.id,
      plan: body.plan || "starter",
      setupFee: Number(body.setupFee || 0),
      leadFees: Number(body.leadFees || 0),
      revenueShare: Number(body.revenueShare || 0)
    });

    const db = readDB();
    db.realMerchants = db.realMerchants || [];
    db.realMerchants.unshift({
      id: crypto.randomUUID(),
      merchantId: merchant.id,
      invoiceId: invoice.id,
      source: "real_ops",
      status: "invoice_created_unpaid",
      createdAt: new Date().toISOString()
    });
    writeDB(db);
    logEvent("real_ops.merchant_created", { merchantId: merchant.id, invoiceId: invoice.id });

    return Response.json({ merchant, invoice }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
