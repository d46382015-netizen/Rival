const { readDB, writeDB, logEvent } = require("../../../../../lib/store");

export async function POST(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const proof = String(body.proof || "").trim();
    const amount = Number(body.amount || 0);
    if (amount <= 0) throw new Error("Real payment amount required.");
    if (proof.length < 4) throw new Error("Payment proof/reference required.");

    const db = readDB();
    const item = (db.outreachQueue || []).find(x => x.id === id);
    if (!item) return Response.json({ error: "Outreach item not found" }, { status: 404 });

    const invoice = (db.invoices || []).find(i => i.id === item.invoiceId);
    if (!invoice) throw new Error("Invoice missing for outreach item.");

    invoice.status = "paid";
    invoice.amount = amount;
    invoice.paidAt = new Date().toISOString();
    invoice.paymentMethod = body.method || "manual";
    invoice.paymentProof = proof;

    item.status = "paid_verified";
    item.paymentStatus = "paid";
    item.paymentProof = proof;
    item.paidAt = invoice.paidAt;

    db.realPayments = db.realPayments || [];
    db.realPayments.unshift({
      id: crypto.randomUUID(),
      outreachId: id,
      invoiceId: invoice.id,
      merchantId: item.realMerchantId || invoice.merchantId,
      amount,
      method: invoice.paymentMethod,
      proof,
      createdAt: invoice.paidAt
    });

    db.metrics.realRevenue = db.realPayments.reduce((a,p)=>a+(p.amount||0),0);
    db.metrics.realPaidInvoices = db.realPayments.length;
    db.metrics.mrr = (db.invoices || []).filter(i=>i.status==="paid").reduce((a,i)=>a+(i.subscriptionAmount||0),0);
    db.metrics.closedRevenue = (db.invoices || []).filter(i=>i.status==="paid").reduce((a,i)=>a+(i.amount||0),0)
      + (db.outcomes || []).reduce((a,o)=>a+(o.revenue||0),0);

    writeDB(db);
    logEvent("outreach.payment.verified", { outreachId: id, invoiceId: invoice.id, amount });
    return Response.json({ outreach: item, invoice, realRevenue: db.metrics.realRevenue }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
