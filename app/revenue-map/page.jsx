import { Shell, Card, KPI } from "../../components/OS";

async function getData() {
  const r = await fetch("http://localhost:3000/api/revenue-map", { cache:"no-store" });
  return r.json();
}

export default async function RevenueMap() {
  const data = await getData();
  return (
    <Shell title="Revenue Map" subtitle="See where money is expected to come from: SEO, merchants, evidence, closed deals, referrals, and paid channels.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Total Mapped" value={`$${data.total.toLocaleString()}`} />
        <KPI label="Expected" value={`$${(data.metrics.expectedRevenue || 0).toLocaleString()}`} />
        <KPI label="Closed" value={`$${(data.metrics.closedRevenue || 0).toLocaleString()}`} />
        <KPI label="MRR" value={`$${(data.metrics.mrr || 0).toLocaleString()}`} />
      </section>
      <section className="mt-5 grid gap-4">
        {data.sources.map(s=><Card key={s.source}><div className="flex justify-between"><h2 className="text-2xl font-black">{s.source}</h2><b className="text-emerald-300">${s.revenue.toLocaleString()}</b></div></Card>)}
      </section>
    </Shell>
  );
}
