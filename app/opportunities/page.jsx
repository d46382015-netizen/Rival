async function getData() {
  const res = await fetch("http://localhost:3000/api/ventures", { cache: "no-store" });
  return res.json();
}
export default async function Opportunities() {
  const db = await getData();
  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <div className="mx-auto max-w-5xl">
        <a href="/dashboard" className="text-cyan-300 font-bold">← Dashboard</a>
        <h1 className="text-4xl font-black mt-5">Opportunity Engine</h1>
        {(db.opportunities || []).map(o => (
          <div key={o.id} className="mt-4 rounded-3xl bg-white/5 border border-white/10 p-5">
            <div className="flex justify-between"><h2 className="font-black text-xl">{o.title}</h2><b>{o.score}</b></div>
            <p className="text-white/60 mt-2">{o.nextAction}</p>
            <p className="text-emerald-300 mt-3 font-bold">${o.estimatedValue.toLocaleString()} estimated monthly value</p>
          </div>
        ))}
      </div>
    </main>
  );
}
