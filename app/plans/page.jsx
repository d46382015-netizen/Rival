async function getPlans() {
  const res = await fetch("http://localhost:3000/api/billing/plans", { cache: "no-store" });
  return res.json();
}
export default async function Plans() {
  const data = await getPlans();
  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <div className="mx-auto max-w-6xl">
        <a href="/dashboard" className="text-cyan-300 font-bold">← Dashboard</a>
        <h1 className="mt-5 text-5xl font-black">Merchant Plans</h1>
        <section className="grid md:grid-cols-3 gap-4 mt-8">
          {data.plans.map(p => (
            <div key={p.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-3xl font-black">{p.name}</h2>
              <p className="mt-3 text-5xl font-black">${p.price}<span className="text-base text-white/50">/mo</span></p>
              <div className="mt-5 grid gap-2">{p.features.map(f=><p key={f} className="text-white/70">• {f}</p>)}</div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
