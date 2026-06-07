import { Shell, Card, KPI } from "../../components/OS";

async function getData() {
  const [leads, merchants, routes] = await Promise.all([
    fetch("http://localhost:3000/api/leads",{cache:"no-store"}).then(r=>r.json()),
    fetch("http://localhost:3000/api/merchants",{cache:"no-store"}).then(r=>r.json()),
    fetch("http://localhost:3000/api/routes",{cache:"no-store"}).then(r=>r.json())
  ]);
  return { leads: leads.leads || [], merchants: merchants.merchants || [], routes: routes.routes || [] };
}

export default async function Routes() {
  const data = await getData();
  return (
    <Shell title="Lead Routing" subtitle="Route real leads to real merchants and create measurable outbound value.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Leads" value={data.leads.length} />
        <KPI label="Merchants" value={data.merchants.length} />
        <KPI label="Routes Sent" value={data.routes.length} />
        <KPI label="Coverage" value={`${Math.min(100, data.merchants.length * 20)}%`} />
      </section>

      <section className="mt-5 grid gap-4">
        {data.leads.map(l=>(
          <Card key={l.id}>
            <h2 className="text-2xl font-black">{l.name}</h2>
            <p className="text-white/60">{l.city} · {l.category} · {l.contact}</p>
            <p className="mt-2 text-white/80">{l.need}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {data.merchants.map(m=>(
                <a key={m.id} className="rounded-xl bg-cyan-300 px-3 py-2 font-black text-black" href={`/api/route-ui?leadId=${l.id}&merchantId=${m.id}`}>
                  Route to {m.name}
                </a>
              ))}
            </div>
          </Card>
        ))}
      </section>

      <h2 className="mt-8 text-3xl font-black">Recent Routes</h2>
      <section className="mt-4 grid gap-3">
        {data.routes.map(r=><pre key={r.id} className="overflow-auto rounded-2xl bg-black/40 p-4 text-xs text-white/70">{JSON.stringify(r,null,2)}</pre>)}
      </section>
    </Shell>
  );
}
