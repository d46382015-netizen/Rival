const { readDB, writeDB, logEvent, createMerchant, createInvoice } = require("../../../../../lib/store");

export async function POST(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const db = readDB();
    const item = (db.outreachQueue || []).find(x => x.id === id);
    if (!item) return Response.json({ error: "Outreach item not found" }, { status: 404 });

    const name = String(body.name || "").trim();
    const contact = String(body.contact || "").trim();
    if (name.length < 3) throw new Error("Real merchant name required.");
    if (contact.length < 5 || contact.includes("example.com") || contact.includes(".local")) throw new Error("Real merchant contact required.");

    const merchant = createMerchant({
      name,
      city: item.city,
      category: item.industry,
      contact,
      offer: body.offer || `Claimed priority listing for ${item.city} ${item.industry}`
    });

    const invoice = createInvoice({
      merchantId: merchant.id,
      plan: body.plan || "starter",
      setupFee: Number(body.setupFee || 0),
      leadFees: Number(body.leadFees || 0),
      revenueShare: Number(body.revenueShare || 0)
    });

    const db2 = readDB();
    const q = (db2.outreachQueue || []).find(x => x.id === id);
    if (q) {
      q.status = "claimed_invoice_unpaid";
      q.replyStatus = "claimed";
      q.paymentStatus = "unpaid";
      q.realMerchantId = merchant.id;
      q.invoiceId = invoice.id;
      q.updatedAt = new Date().toISOString();
    }
    writeDB(db2);
    logEvent("outreach.claimed", { outreachId: id, merchantId: merchant.id, invoiceId: invoice.id });
    return Response.json({ merchant, invoice, outreach: q }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
