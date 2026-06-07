const { readDB, writeDB, logEvent } = require("../../../lib/store");

const defaults = [
  { id:"cashapp", name:"Cash App Payment Link", enabled:false, url:"", note:"Paste your Cash App payment link or $cashtag instructions." },
  { id:"paypal", name:"PayPal / PayPal.Me", enabled:false, url:"", note:"Paste your PayPal.Me or PayPal invoice link." },
  { id:"venmo", name:"Venmo Business", enabled:false, url:"", note:"Paste your Venmo business profile or QR/payment instructions." },
  { id:"zelle", name:"Zelle", enabled:false, url:"", note:"Use business email/phone instructions. Confirm manually." },
  { id:"cash", name:"Cash / Local", enabled:true, url:"", note:"Record offline cash payments manually." }
];

export async function GET() {
  const db = readDB();
  db.paymentMethods = db.paymentMethods || defaults;
  return Response.json({ paymentMethods: db.paymentMethods, metrics: db.metrics || {} });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const db = readDB();
    db.paymentMethods = db.paymentMethods || defaults;
    db.paymentMethods = db.paymentMethods.map(m => m.id === body.id ? {
      ...m,
      enabled: body.enabled ?? true,
      url: body.url ?? m.url,
      note: body.note ?? m.note
    } : m);
    writeDB(db);
    logEvent("payment.method.updated", { id: body.id });
    return Response.json({ paymentMethods: db.paymentMethods }, { status:201 });
  } catch (err) {
    return Response.json({ error: err.message }, { status:400 });
  }
}
