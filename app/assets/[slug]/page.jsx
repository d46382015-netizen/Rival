const { readDB } = require("../../../lib/store");

export default async function AssetPage({ params }) {
  const { slug } = await params;
  const db = readDB();
  const asset = (db.assets || []).find(a => a.slug === slug);

  if (!asset) {
    return (
      <main className="min-h-screen bg-[#050816] text-white p-6">
        <a href="/assets" className="text-cyan-300 font-black">← Assets</a>
        <h1 className="mt-6 text-4xl font-black">Asset not found.</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="mx-auto max-w-6xl px-5 py-12">
        <p className="font-black text-cyan-700">Rival Revenue Asset</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-black leading-[.9]">{asset.title}</h1>
        <p className="mt-5 max-w-3xl text-xl text-slate-600">
          Built to capture demand, route leads, monetize merchant relationships, and compound into a local acquisition asset.
        </p>

        <section className="mt-10 grid gap-4 md:grid-cols-4">
          <Card label="Status" value={asset.status} />
          <Card label="Type" value={asset.type} />
          <Card label="Monetization" value={asset.monetization.length} />
          <Card label="Next" value="Route leads" />
        </section>

        <section className="mt-10 rounded-[2rem] bg-slate-950 p-6 text-white">
          <h2 className="text-3xl font-black">Asset Operating Loop</h2>
          <div className="mt-5 grid gap-3">
            {["Publish asset", "Capture demand", "Route lead", "Close revenue", "Clone what works"].map((x,i)=>(
              <div key={x} className="rounded-2xl bg-white/10 p-4 font-bold">{i+1}. {x}</div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/seo" className="rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Open SEO Network</a>
            <a href="/routes" className="rounded-2xl border border-white/20 px-5 py-3 font-black">Route Leads</a>
          </div>
        </section>
      </section>
    </main>
  );
}

function Card({ label, value }) {
  return <div className="rounded-3xl border p-5"><p className="text-slate-500">{label}</p><p className="mt-2 text-2xl font-black">{value}</p></div>;
}
