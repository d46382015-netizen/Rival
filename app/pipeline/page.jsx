const { getPipeline } = require("../../lib/store");

export default async function Pipeline() {
  const data = getPipeline();
  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <div className="mx-auto max-w-7xl">
        <a href="/dashboard" className="text-cyan-300 font-bold">← Dashboard</a>
        <h1 className="mt-5 text-5xl font-black">Revenue Pipeline</h1>
        <section className="grid md:grid-cols-6 gap-3 mt-8">
          {Object.entries(data.stages).map(([k,v]) => <Card key={k} label={k} value={v} />)}
        </section>
        <section className="mt-8 grid gap-4">
          {data.leads.map(l => (
            <div key={l.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex justify-between gap-3">
                <h2 className="text-2xl font-black">{l.name}</h2>
                <b className="text-cyan-300">{l.status}</b>
              </div>
              <p className="mt-2 text-white/60">{l.city} · {l.category} · ${l.estimatedValue}</p>
              <p className="mt-3 text-emerald-300 font-bold">{l.nextAction}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
function Card({ label, value }) {
  return <div className="rounded-3xl bg-white/5 border border-white/10 p-4"><p className="capitalize text-white/50">{label}</p><p className="text-3xl font-black">{value}</p></div>;
}
