const { readDB } = require("../../lib/store");

const bad = city => String(city || "").toLowerCase().includes("expansion");

export default function CloseKit() {
  const db = readDB();
  const methods = db.paymentMethods || [];
  const cashapp = methods.find(m => m.id === "cashapp")?.url || "https://cash.app/$DakotaJonsgaard2";

  const seen = new Set();
  const companies = (db.companiesV2 || [])
    .filter(c => !bad(c.city))
    .filter(c => {
      const key = `${String(c.city).toLowerCase()}::${String(c.industry).toLowerCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 20);

  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href="/dashboard" className="font-black text-cyan-300">← Dashboard</a>
      <h1 className="mt-5 text-5xl font-black leading-[.9]">Merchant Closing Kit</h1>
      <p className="mt-3 max-w-3xl text-white/60">No fake markets. No duplicate cities. Use this to find real HVAC merchants, send the pitch, collect $49, and mark the invoice paid.</p>

      <section className="mt-6 grid gap-4">
        {companies.map(c => {
          const q = encodeURIComponent(`${c.city} ${c.industry} contractors`);
          const maps = `https://www.google.com/maps/search/${q}`;
          const search = `https://www.google.com/search?q=${q}`;
          const msg = `Hey, I’m building a local ${c.industry} lead network for ${c.city}. I can list your business free and route quote requests to you. Priority placement is $49/mo. Payment link: ${cashapp}. Include "${c.city} ${c.industry}" in the note. Reply CLAIM and I’ll set up your profile.`;

          return (
            <div key={c.id} className="rounded-[2rem] border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-black uppercase text-cyan-300">{c.city} · {c.industry} · {c.stage}</p>
              <h2 className="mt-2 text-3xl font-black">{c.name}</h2>
              <p className="mt-3 text-white/70">Sell: free listing → $49 priority placement → $199 CRM/follow-up → revenue share on closed jobs.</p>

              <div className="mt-4 rounded-2xl bg-black/30 p-4">
                <b>Send this:</b>
                <p className="mt-2 text-white/70">{msg}</p>
              </div>

              <div className="mt-4 grid gap-2 md:grid-cols-2">
                <a className="rounded-xl bg-cyan-300 px-4 py-3 text-center font-black text-black" href={maps}>Find Real Merchants</a>
                <a className="rounded-xl border border-white/15 px-4 py-3 text-center font-bold" href={search}>Google Search</a>
                <a className="rounded-xl border border-white/15 px-4 py-3 text-center font-bold" href={`/company-os/${c.id}`}>Operate</a>
                <a className="rounded-xl border border-white/15 px-4 py-3 text-center font-bold" href="/merchant-portal">Create Invoice</a>
              </div>
            </div>
          )
        })}
      </section>
    </main>
  );
}
