const { readDB, writeDB, logEvent } = require("../../../lib/store");
const { createCompany } = require("../../../lib/company-factory");

function clean(v,name){
  v = String(v || "").trim();
  if (v.length < 2) throw new Error(`${name} required`);
  if (v.includes("example.com") || v.includes(".local") || v.toLowerCase().includes("test")) throw new Error(`${name} must be real`);
  return v;
}

export async function POST(req){
  try {
    const body = await req.json();
    const merchantName = clean(body.merchantName, "Real merchant name");
    const merchantContact = clean(body.merchantContact, "Real merchant contact");
    const city = clean(body.city, "City");
    const industry = clean(body.industry || "HVAC", "Industry");

    const created = createCompany({
      name: `${city} ${industry} Network`,
      city,
      industry,
      idea: `Real company attached to ${merchantName}. Capture demand, route leads, invoice, verify payment.`
    });

    const db = readDB();
    const company = (db.companiesV2 || []).find(c=>c.id === created.company.id);
    if (company) {
      company.realStatus = "customer_attached";
      company.realMerchantName = merchantName;
      company.realMerchantContact = merchantContact;
      company.stage = "validate";
      company.nextAction = "Collect first real payment proof before counting revenue.";
    }

    db.realMerchants = db.realMerchants || [];
    db.realMerchants.unshift({
      id: crypto.randomUUID(),
      companyId: created.company.id,
      merchantName,
      merchantContact,
      city,
      industry,
      status: "attached_unpaid",
      createdAt: new Date().toISOString()
    });

    writeDB(db);
    logEvent("real.company.created", { companyId: created.company.id, merchantName, city, industry });
    return Response.json(created, { status:201 });
  } catch(e) {
    return Response.json({ error:e.message }, { status:400 });
  }
}
