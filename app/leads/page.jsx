import OutcomeButtons from "../../components/OutcomeButtons";
import { Shell, Card, KPI } from "../../components/OS";

async function getData() {
  const res = await fetch("http://localhost:3000/api/leads", { cache: "no-store" });
  return res.json();
}

export default async function Leads() {
  const data = await getData();
  const leads = data.leads || [];
  const value = leads.reduce((a,l)=>a+l.estimatedValue,0);

  return (
    <Shell title="Lead Command Center" subtitle="Captured demand from SEO pages, assets, merchants, and local intent funnels.">
      <a href="/api/export/leads" className="mt-5 inline-block rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Export Leads CSV</a>

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Leads" value={leads.length} />
        <KPI label="Pipeline" value={`$${value.toLocaleString()}`} />
        <KPI label="Avg Lead Value" value={`$${Math.round(value / Math.max(1, leads.length)).toLocaleString()}`} />
        <KPI label="Matched" value={leads.filter(l=>["matched","routed","won"].includes(l.status)).length} />
      </section>

      <section className="mt-5 grid gap-4">
        {leads.map(l => (
          <Card key={l.id}>
            <div className="flex flex-wrap justify-between gap-3">
              <h2 className="text-2xl font-black">{l.name}</h2>
              <b className="text-emerald-300">${l.estimatedValue}</b>
            </div>
            <p className="mt-1 font-bold text-cyan-300">{l.category} · {l.city} · {l.status} · Score {l.score}</p>
            <p className="mt-3 text-white/70">{l.need}</p>
            <p className="mt-3 text-white/50">{l.contact}</p>
            <p className="mt-3 font-bold text-emerald-300">{l.nextAction}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`/api/match-ui?leadId=${l.id}`} className="rounded-xl bg-cyan-300 px-4 py-2 font-black text-black">Auto Match</a>
              <a href="/routes" className="rounded-xl border border-white/15 px-4 py-2 font-bold">Manual Route</a>
            </div>
            <OutcomeButtons leadId={l.id} />
          </Card>
        ))}
        {!leads.length && <p className="text-white/50">No leads yet. Submit one from a local SEO page.</p>}
      </section>
    </Shell>
  );
}
