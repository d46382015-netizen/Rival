const { readDB } = require("../../../lib/store");

export default async function LaunchPage({ params }) {
  const resolved = await params;
  const db = readDB();
  const v = db.ventures.find(x => x.id === resolved.id) || db.ventures[0];

  if (!v) return <main className="p-6">No venture found.</main>;

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="mx-auto max-w-6xl px-5 py-10">
        <p className="font-black text-cyan-700">Powered by Rival.io</p>
        <h1 className="mt-4 text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">{v.name}</h1>
        <p className="mt-5 max-w-3xl text-xl text-slate-600">{v.model.offer}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a className="rounded-2xl bg-slate-950 px-5 py-3 font-black text-white" href="/leads">Request Access</a>
          <a className="rounded-2xl border px-5 py-3 font-black" href="/dashboard">Back to Dashboard</a>
        </div>

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          <Card title="Offer" text={v.model.offer} />
          <Card title="Customer" text={v.model.customer} />
          <Card title="Next Action" text={v.metrics.nextAction} />
        </section>

        <section className="mt-10 rounded-[2rem] bg-slate-950 p-6 text-white">
          <h2 className="text-3xl font-black">Launch Roadmap</h2>
          <div className="mt-5 grid gap-3">
            {v.roadmap.map((x, i) => (
              <div key={i} className="rounded-2xl bg-white/10 p-4 font-bold">{i + 1}. {x}</div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

function Card({ title, text }) {
  return <div className="rounded-3xl border p-5"><h3 className="text-xl font-black">{title}</h3><p className="mt-2 text-slate-600">{text}</p></div>;
}
