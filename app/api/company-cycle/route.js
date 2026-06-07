const { readDB, writeDB, logEvent, createMerchant, createLead, routeLeadToMerchant, recordOutcome, createInvoice, fakeCheckout } = require("../../../lib/store");

function slug(v){ return String(v||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""); }

export async function POST(req) {
  try {
    const body = await req.json();
    const city = body.city || "La Crosse";
    const industry = body.industry || "HVAC";
    const revenue = Number(body.revenue || 7140);

    const merchant = createMerchant({
      name: `${city} ${industry} Verified Partner`,
      city,
      category: industry,
      contact: `partner@${slug(city)}-${slug(industry)}.local`,
      offer: `Accepts qualified ${industry} leads from Rival.`
    });

    const lead = createLead({
      name: `${industry} Customer`,
      contact: "customer@example.com",
      need: `Need ${industry} service in ${city}.`,
      city,
      category: industry
    });

    const route = routeLeadToMerchant({ leadId: lead.id, merchantId: merchant.id });

    const outcome = recordOutcome({
      leadId: lead.id,
      status: "won",
      revenue,
      note: `${industry} routed lead closed through Rival company cycle.`
    });

    const invoice = createInvoice({
      merchantId: merchant.id,
      plan: "starter",
      setupFee: 500,
      leadFees: 150,
      revenueShare: Math.round(revenue * 0.15)
    });

    const paid = fakeCheckout(invoice.id);

    const db = readDB();
    db.companyCycles = db.companyCycles || [];
    const cycle = {
      id: crypto.randomUUID(),
      city,
      industry,
      merchantId: merchant.id,
      leadId: lead.id,
      routeId: route.route.id,
      outcomeId: outcome.outcome.id,
      invoiceId: invoice.id,
      paidInvoiceId: paid.id,
      revenue,
      createdAt: new Date().toISOString(),
      nextAction: `Clone ${city} ${industry} company into Onalaska, Winona, Rochester, Holmen, and Sparta.`
    };
    db.companyCycles.unshift(cycle);
    db.metrics.companyCycles = db.companyCycles.length;
    writeDB(db);
    logEvent("company.cycle.completed", cycle);

    return Response.json({ cycle, merchant, lead, route, outcome, invoice: paid }, { status: 201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}

export async function GET() {
  const db = readDB();
  return Response.json({ cycles: db.companyCycles || [], metrics: db.metrics || {} });
}
