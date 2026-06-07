const { readDB } = require("../../../lib/store");

export async function generateMetadata({ params }) {
  const { id } = await params;
  const db = readDB();
  const m = (db.merchants || []).find(x => x.id === id);
  return {
    title: m ? `${m.name} | Rival Merchant Profile` : "Merchant Profile | Rival.io",
    description: m ? `${m.name} serves ${m.category} in ${m.city}.` : "Rival merchant profile."
  };
}

export default async function MerchantProfile({ params }) {
  const { id } = await params;
  const db = readDB();
  const m = (db.merchants || []).find(x => x.id === id);

  if (!m) return <main className="min-h-screen bg-[#050816] text-white p-6">Merchant not found.</main>;

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="mx-auto max-w-5xl px-5 py-12">
        <p className="font-black text-cyan-700">Rival Verified Merchant</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-black">{m.name}</h1>
        <p className="mt-4 text-xl text-slate-600">{m.offer}</p>
        <section className="grid md:grid-cols-4 gap-4 mt-10">
          <Card label="City" value={m.city} />
          <Card label="Category" value={m.category} />
          <Card label="Score" value={m.score} />
          <Card label="Close Rate" value={`${m.closeRate || 0}%`} />
        </section>
        <section className="mt-10 rounded-3xl bg-slate-950 text-white p-6">
          <h2 className="text-3xl font-black">Request Service</h2>
          <p className="mt-2 text-white/70">Contact: {m.contact}</p>
          <a className="inline-block mt-5 rounded-2xl bg-cyan-300 px-5 py-3 text-black font-black" href={`/local/${String(m.city).toLowerCase().replaceAll(" ","-")}/${String(m.category).toLowerCase().replaceAll(" ","-")}`}>Open Local Lead Page</a>
        </section>
      </section>
    </main>
  );
}

function Card({ label, value }) {
  return <div className="rounded-3xl border p-5"><p className="text-slate-500">{label}</p><p className="text-2xl font-black mt-2">{value}</p></div>;
}
