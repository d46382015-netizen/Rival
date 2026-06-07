async function getData() {
  const res = await fetch("http://localhost:3000/api/outcomes", { cache: "no-store" });
  return res.json();
}

export default async function Outcomes() {
  const data = await getData();
  const outcomes = data.outcomes || [];
  const metrics = data.metrics || {};

  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <div className="mx-auto max-w-6xl">
        <a href="/dashboard" className="text-cyan-300 font-bold">← Dashboard</a>
        <h1 className="mt-5 text-4xl md:text-6xl font-black">Outcome Learning</h1>
        <p className="mt-3 text-white/60">Rival learns from every lead result and improves routing.</p>

        <section className="grid md:grid-cols-4 gap-4 mt-8">
          <Card label="Outcomes" value={metrics.outcomes || 0} />
          <Card label="Closed Revenue" value={`$${(metrics.closedRevenue || 0).toLocaleString()}`} />
          <Card label="Win Rate" value={`${metrics.winRate || 0}%`} />
          <Card label="Best Merchant" value={metrics.bestMerchant || "None"} />
        </section>

        <section className="mt-8 grid gap-4">
          {outcomes.map(o => (
            <div key={o.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex justify-between gap-3">
                <h2 className="text-2xl font-black">{o.status.toUpperCase()}</h2>
                <b className="text-emerald-300">${o.revenue}</b>
              </div>
              <p className="mt-2 text-white/60">{o.note || "No note"}</p>
              <p className="mt-2 text-white/40">{o.createdAt}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

function Card({ label, value }) {
  return <div className="rounded-3xl bg-white/5 border border-white/10 p-5"><p className="text-white/50">{label}</p><p className="text-2xl font-black mt-2">{value}</p></div>;
}
