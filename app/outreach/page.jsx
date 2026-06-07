const { readDB } = require("../../lib/store");

export default function Outreach() {
  const db = readDB();
  const queue = db.outreachQueue || [];
  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href="/dashboard" className="font-black text-cyan-300">← Dashboard</a>
      <h1 className="mt-5 text-5xl font-black">Approved Outreach Queue</h1>
      <p className="mt-3 text-white/60">Gmail-ready drafts. Review each business before sending. Do not spam.</p>

      <section className="mt-6 grid gap-4">
        {queue.map(item => {
          const mailto = `mailto:?subject=${encodeURIComponent(item.subject)}&body=${encodeURIComponent(item.message)}`;
          return (
            <div key={item.id} className="rounded-[2rem] border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-black uppercase text-cyan-300">{item.city} · {item.industry} · {item.status}</p>
              <h2 className="mt-2 text-3xl font-black">{item.subject}</h2>
              <p className="mt-3 whitespace-pre-wrap text-white/70">{item.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a className="rounded-xl bg-cyan-300 px-4 py-2 font-black text-black" href={item.searchUrl}>Find Real Businesses</a>
                <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href={mailto}>Open Gmail Draft</a>
                <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href={`/company-os/${item.companyId}`}>Company</a>
              </div>
              <ul className="mt-4 list-disc pl-5 text-sm text-white/50">
                {item.compliance.map(x => <li key={x}>{x}</li>)}
              </ul>
            </div>
          )
        })}
      </section>
    </main>
  );
}
