const { getCompany } = require("../../../lib/company-factory");
import LeadForm from "../../../components/LeadForm";

export default async function CompanyPage({ params }){
  const { id } = await params;
  const data = getCompany(id);
  if(!data) return <main className="p-6">Company not found.</main>;
  const { company, assets, listing, expansionPlan } = data;

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="mx-auto max-w-6xl px-5 py-10">
        <p className="font-black text-cyan-700">Rival Operating Company · {company.stage}</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-black leading-[.9]">{company.name}</h1>
        <p className="mt-5 max-w-3xl text-xl text-slate-600">{company.model.offer}</p>

        <section className="mt-10 grid gap-4 md:grid-cols-4">
          <Card title="Expected Revenue" text={`$${company.economics.expectedMonthlyRevenue}/mo`} />
          <Card title="Expected MRR" text={`$${company.economics.expectedMRR}/mo`} />
          <Card title="Profit" text={`$${company.economics.expectedProfit}/mo`} />
          <Card title="Portfolio Value" text={`$${company.economics.portfolioValue}`} />
        </section>

        <section className="mt-10 rounded-[2rem] bg-slate-950 p-6 text-white">
          <h2 className="text-3xl font-black">Company Assets</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {assets.map(a=><div id={a.type} key={a.id} className="rounded-2xl bg-white/10 p-4"><b>{a.name}</b><p className="text-white/60">{a.status} · score {a.valueScore}</p></div>)}
          </div>
        </section>

        <section className="mt-10 rounded-[2rem] border p-6">
          <h2 className="text-3xl font-black">Customer Demand Capture</h2>
          <LeadForm city={company.city} category={company.industry}/>
        </section>

        <section className="mt-10 rounded-[2rem] bg-slate-950 p-6 text-white">
          <h2 className="text-3xl font-black">Expansion Plan</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {(expansionPlan?.targets || []).map(t=><div key={t.city} className="rounded-2xl bg-white/10 p-4"><b>{t.city}</b><p>${t.expectedMonthlyRevenue}/mo · priority {t.priority}</p></div>)}
          </div>
        </section>

        {listing && <p className="mt-8 text-slate-500">Marketplace value: ${listing.askingPrice}. Status: {listing.status}.</p>}
      </section>
    </main>
  )
}

function Card({title,text}){return <div className="rounded-3xl border p-5"><h3 className="text-xl font-black">{title}</h3><p className="mt-2 text-slate-600">{text}</p></div>}
