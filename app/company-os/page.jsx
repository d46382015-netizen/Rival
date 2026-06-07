import { Shell, Card, KPI } from "../../components/OS";
async function getData(){ return fetch("http://localhost:3000/api/company-os",{cache:"no-store"}).then(r=>r.json()); }
export default async function CompanyOS(){
  const data = await getData();
  const companies = data.companies || [];
  return (
    <Shell title="Company OS" subtitle="Operate real companies: leads, merchants, routes, invoices, payments, commissions, revenue, MRR, expansion, and portfolio value.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Companies" value={companies.length}/>
        <KPI label="Expected Revenue" value={`$${(data.metrics.expectedCompanyRevenue||0).toLocaleString()}`}/>
        <KPI label="Closed Revenue" value={`$${(data.metrics.closedRevenue||0).toLocaleString()}`}/>
        <KPI label="MRR" value={`$${(data.metrics.mrr||0).toLocaleString()}`}/>
      </section>
      <section className="mt-5 grid gap-4">
        {companies.map(c=>(
          <Card key={c.id}>
            <p className="text-xs font-black uppercase text-cyan-300">{c.city} · {c.industry} · {c.stage}</p>
            <h2 className="mt-2 text-3xl font-black">{c.name}</h2>
            <p className="mt-2 text-white/60">{c.nextAction}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`/company-os/${c.id}`} className="rounded-xl bg-cyan-300 px-4 py-2 font-black text-black">Operate</a>
              <a href={`/company-factory/${c.id}`} className="rounded-xl border border-white/15 px-4 py-2 font-bold">Factory Page</a>
            </div>
          </Card>
        ))}
      </section>
    </Shell>
  )
}
