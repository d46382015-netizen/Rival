const { readDB } = require("../../../lib/store");

export default async function CompanyPage({ params }) {
  const { id } = await params;
  const db = readDB();
  const c = (db.companies || []).find(x => x.id === id);
  if (!c) return <main className="p-6">Company not found.</main>;

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="mx-auto max-w-6xl px-5 py-12">
        <p className="font-black text-cyan-700">Rival Operating Company</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-black leading-[.9]">{c.name}</h1>
        <p className="mt-5 max-w-3xl text-xl text-slate-600">{c.model.offer}</p>
        <section className="mt-10 grid gap-4 md:grid-cols-3">
          <Card title="Customer" text={c.model.customer} />
          <Card title="Wedge" text={c.model.wedge} />
          <Card title="Value" text={`$${c.estimatedMonthlyValue.toLocaleString()}/mo potential`} />
        </section>
        <section className="mt-10 rounded-[2rem] bg-slate-950 p-6 text-white">
          <h2 className="text-3xl font-black">Revenue Model</h2>
          <div className="mt-4 grid gap-3">{c.model.monetization.map(x=><p key={x} className="rounded-2xl bg-white/10 p-4 font-bold">• {x}</p>)}</div>
        </section>
      </section>
    </main>
  );
}
function Card({title,text}){return <div className="rounded-3xl border p-5"><h2 className="text-xl font-black">{title}</h2><p className="mt-2 text-slate-600">{text}</p></div>}
