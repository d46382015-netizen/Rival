const { getCompanyOS } = require("../../../lib/company-os");

export default async function CompanyOperatingPage({ params }){
  const { id } = await params;
  const data = getCompanyOS(id);
  if(!data) return <main className="p-6">Company not found.</main>;
  const c = data.company;
  const m = c.operatingMetrics;
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <section className="mx-auto max-w-7xl px-4 py-6">
        <a href="/company-os" className="font-black text-cyan-300">← Company OS</a>
        <h1 className="mt-5 text-5xl md:text-7xl font-black leading-[.9]">{c.name}</h1>
        <p className="mt-4 text-white/60">{c.model.offer}</p>

        <section className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <K label="Revenue" value={`$${m.revenue.toLocaleString()}`}/>
          <K label="MRR" value={`$${m.mrr.toLocaleString()}`}/>
          <K label="Leads" value={m.leads}/>
          <K label="Merchants" value={m.merchants}/>
          <K label="Invoices" value={m.invoices}/>
          <K label="Paid" value={m.paidInvoices}/>
          <K label="Win Rate" value={`${m.winRate}%`}/>
          <K label="Portfolio Value" value={`$${m.portfolioValue.toLocaleString()}`}/>
        </section>

        <section className="mt-6 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
          <h2 className="text-3xl font-black">Operating Actions</h2>
          <p className="mt-2 text-white/65">{c.nextAction}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <form action={`/api/company-os/${c.id}/operate`} method="post"><button className="rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Operate Revenue Cycle</button></form>
            <form action={`/api/company-os/${c.id}/expand`} method="post"><button className="rounded-2xl border border-white/15 px-5 py-3 font-black">Expand Company</button></form>
            <a href="/merchant-portal" className="rounded-2xl border border-white/15 px-5 py-3 font-black">Invoices</a>
          </div>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <Panel title="Assets">{data.assets.map(a=><Row key={a.id} a={a.name} b={`${a.status} · ${a.type}`}/>)}</Panel>
          <Panel title="Expansion">{(data.expansionPlan?.targets||[]).map(t=><Row key={t.city} a={t.city} b={`$${t.expectedMonthlyRevenue}/mo · ${t.priority}`}/>)}</Panel>
          <Panel title="Merchants">{data.merchants.map(x=><Row key={x.id} a={x.name} b={x.contact}/>)}</Panel>
          <Panel title="Invoices">{data.invoices.map(x=><Row key={x.id} a={`${x.merchantName} · ${x.status}`} b={`$${x.amount}`}/>)}</Panel>
        </section>
      </section>
    </main>
  )
}
function K({label,value}){return <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">{label}</p><p className="mt-2 text-2xl font-black">{value}</p></div>}
function Panel({title,children}){return <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5"><h2 className="text-2xl font-black mb-4">{title}</h2><div className="grid gap-2">{children}</div></div>}
function Row({a,b}){return <div className="rounded-2xl bg-black/25 p-3"><b>{a}</b><p className="text-white/50">{b}</p></div>}
