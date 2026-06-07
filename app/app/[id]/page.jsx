const { readDB } = require("../../../lib/store");

export default async function OperatorApp({ params }) {
  const { id } = await params;
  const db = readDB();
  const c = (db.companies || []).find(x => x.id === id);
  if (!c) return <main className="p-6">App not found.</main>;

  const modules = ["Ventures","Websites","SEO","Leads","Merchants","Routes","Outcomes","Runtime"];

  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <section className="mx-auto max-w-6xl">
        <a href="/factory" className="text-cyan-300 font-black">← Factory</a>
        <h1 className="mt-5 text-5xl md:text-7xl font-black leading-[.9]">{c.name} Operator App</h1>
        <p className="mt-4 text-white/60">Internal control system for running the enterprise.</p>
        <section className="mt-8 grid gap-4 md:grid-cols-4">
          {modules.map(m=><a key={m} href={`/${m.toLowerCase()}`} className="rounded-3xl border border-white/10 bg-white/5 p-5 font-black hover:bg-cyan-300 hover:text-black">{m}</a>)}
        </section>
      </section>
    </main>
  );
}
