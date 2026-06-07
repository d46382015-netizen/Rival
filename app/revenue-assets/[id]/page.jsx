const { readDB } = require("../../../lib/store");
import LeadForm from "../../../components/LeadForm";

export default async function RevenueAssetPage({ params }){
  const { id } = await params;
  const db = readDB();
  const a = (db.revenueAssets || []).find(x=>x.id===id || x.slug===id);
  if(!a) return <main className="p-6">Revenue asset not found.</main>;

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="mx-auto max-w-6xl px-5 py-10">
        <p className="font-black text-cyan-700">Rival Verified Lead Network · {a.city}</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-black leading-[.9]">{a.headline}</h1>
        <p className="mt-5 max-w-3xl text-xl text-slate-600">{a.subheadline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#merchant" className="rounded-2xl bg-slate-950 px-5 py-3 font-black text-white">Merchant Signup</a>
          <a href="#customer" className="rounded-2xl border px-5 py-3 font-black">Need Service?</a>
        </div>

        <section className="mt-10 grid gap-4 md:grid-cols-4">
          <Card title="Expected Leads" text={`${a.economics.expectedLeads}/mo`} />
          <Card title="Lead Value" text={`$${a.economics.expectedValuePerLead}`} />
          <Card title="Avg Job" text={`$${a.economics.avgTicket}`} />
          <Card title="Expected Revenue" text={`$${a.economics.expectedMonthlyRevenue}/mo`} />
        </section>

        <section id="merchant" className="mt-10 rounded-[2rem] bg-slate-950 p-6 text-white">
          <h2 className="text-3xl font-black">For {a.category} Businesses</h2>
          <p className="mt-2 text-white/70">{a.merchantOffer.promise}</p>
          <div className="mt-5 grid gap-3 md:grid-cols-5">
            {Object.entries(a.pricing).map(([k,v])=><div key={k} className="rounded-2xl bg-white/10 p-4"><b className="capitalize">{k}</b><p>${v}/mo</p></div>)}
          </div>
          <form action="/api/merchant-signup" method="post" className="mt-6 grid gap-3">
            <p className="text-sm text-white/50">Use /merchant-portal after signup to invoice and collect.</p>
          </form>
        </section>

        <section id="customer" className="mt-10 rounded-[2rem] border p-6">
          <h2 className="text-3xl font-black">{a.customerOffer}</h2>
          <LeadForm city={a.city} category={a.category} />
        </section>

        <section className="mt-10 rounded-[2rem] bg-slate-950 p-6 text-white">
          <h2 className="text-3xl font-black">Operating State</h2>
          <div className="mt-5 flex flex-wrap gap-2">{a.stages.map(s=><span key={s} className={`rounded-full px-3 py-2 text-xs font-black ${s===a.stage?"bg-cyan-300 text-black":"bg-white/10"}`}>{s}</span>)}</div>
          <p className="mt-5 text-emerald-300 font-bold">Next: {a.nextAction}</p>
        </section>
      </section>
    </main>
  )
}

function Card({title,text}){ return <div className="rounded-3xl border p-5"><h3 className="text-xl font-black">{title}</h3><p className="mt-2 text-slate-600">{text}</p></div> }
