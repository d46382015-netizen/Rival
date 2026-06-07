import { Shell, Card, KPI } from "../../components/OS";

async function getData() {
  const res = await fetch("http://localhost:3000/api/runtime", { cache: "no-store" });
  return res.json();
}

export default async function Runtime() {
  const data = await getData();

  return (
    <Shell title="Rival Runtime" subtitle="The live learning loop: build, launch, acquire, match, measure, improve, monetize.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {Object.entries(data.counts || {}).map(([k,v]) => <KPI key={k} label={k} value={v} />)}
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card>
          <h2 className="text-3xl font-black">Next Best Actions</h2>
          <div className="mt-4 grid gap-3">
            {(data.recommendations || []).map((r,i)=><p key={i} className="rounded-2xl bg-black/30 p-4 font-bold text-emerald-300">→ {r}</p>)}
          </div>
        </Card>

        <Card>
          <h2 className="text-3xl font-black">Runtime State</h2>
          <pre className="mt-4 overflow-auto rounded-2xl bg-black/40 p-4 text-xs text-white/70">{JSON.stringify(data.metrics || {}, null, 2)}</pre>
        </Card>
      </section>

      <section className="mt-5">
        <Card>
          <h2 className="text-3xl font-black">Recent Events</h2>
          <div className="mt-4 grid gap-2">
            {(data.recentEvents || []).map(e => (
              <pre key={e.id} className="overflow-auto rounded-2xl bg-black/40 p-3 text-xs text-white/70">{JSON.stringify(e,null,2)}</pre>
            ))}
          </div>
        </Card>
      </section>
    </Shell>
  );
}
