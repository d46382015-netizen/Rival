const { readDB } = require("../../../lib/store");
import LeadForm from "../../../components/LeadForm";

export default async function WebsitePage({ params }) {
  const { id } = await params;
  const db = readDB();
  const c = (db.companies || []).find(x => x.id === id);
  if (!c) return <main className="p-6">Website not found.</main>;

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="mx-auto max-w-6xl px-5 py-12">
        <p className="font-black text-cyan-700">{c.city} · {c.niche}</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-black leading-[.9]">{c.name}</h1>
        <p className="mt-5 max-w-3xl text-xl text-slate-600">{c.model.offer}</p>
        <div className="mt-8 rounded-3xl bg-slate-950 p-6 text-white">
          <h2 className="text-3xl font-black">Request Match</h2>
          <LeadForm city={c.city} category={c.niche} />
        </div>
      </section>
    </main>
  );
}
