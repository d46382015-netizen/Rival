import { Shell, Card, KPI } from "../../components/OS";
async function getData(){ return fetch("http://localhost:3000/api/portfolio",{cache:"no-store"}).then(r=>r.json()); }
export default async function Portfolio(){
  const data=await getData();
  const v=data.ventures||[];
  return (
    <Shell title="Venture Portfolio" subtitle="Compare ventures by stage, expected revenue, closed revenue, MRR, and clone potential.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Ventures" value={v.length}/>
        <KPI label="Expected" value={`$${(data.metrics.expectedRevenue||0).toLocaleString()}`}/>
        <KPI label="Closed" value={`$${(data.metrics.closedRevenue||0).toLocaleString()}`}/>
        <KPI label="MRR" value={`$${(data.metrics.mrr||0).toLocaleString()}`}/>
      </section>
      <section className="mt-5 grid gap-4">{v.map(x=><Card key={x.id}><div className="flex justify-between"><h2 className="text-2xl font-black">{x.name}</h2><b className="text-cyan-300">{x.stage}</b></div><p className="mt-2 text-white/60">Expected ${x.expected} · Revenue ${x.revenue} · MRR ${x.mrr}</p></Card>)}</section>
      <p className="mt-8 text-white/45">{data.copyright}. Creator & Architect: {data.creator}.</p>
    </Shell>
  )
}
