"use client";
import { useState } from "react";

export default function Chat() {
  const [idea, setIdea] = useState("SEO-driven local commerce engine for restaurants and home services in Onalaska and La Crosse");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  async function build() {
    setBusy(true);
    const res = await fetch("/api/ventures", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea })
    });
    const json = await res.json();
    setResult(json);
    setBusy(false);
  }

  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <div className="mx-auto max-w-5xl">
        <a href="/dashboard" className="text-cyan-300 font-bold">← Dashboard</a>
        <h1 className="text-4xl md:text-6xl font-black mt-5">Command Rival</h1>
        <p className="text-white/60 mt-3">Enter one venture idea. Rival creates the model, roadmap, assets, opportunity, and metrics.</p>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
          <textarea className="w-full min-h-40 bg-black/40 rounded-2xl p-4 outline-none border border-white/10" value={idea} onChange={e => setIdea(e.target.value)} />
          <button onClick={build} disabled={busy} className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 text-black font-black disabled:opacity-50">
            {busy ? "Building..." : "Build Venture"}
          </button>
        </div>

        {result?.venture && (
          <section className="mt-6 rounded-3xl border border-cyan-300/30 bg-cyan-300/10 p-5">
            <h2 className="text-3xl font-black">{result.venture.name}</h2>
            <p className="mt-3 text-white/70">{result.venture.model.offer}</p>
            <div className="grid md:grid-cols-2 gap-4 mt-5">
              <Box title="Monetization" items={result.venture.model.monetization} />
              <Box title="Roadmap" items={result.venture.roadmap} />
            </div>
            <p className="mt-5 text-emerald-300 font-bold">Next: {result.venture.metrics.nextAction}</p>
          </section>
        )}

        {result?.error && <p className="mt-4 text-red-300">{result.error}</p>}
      </div>
    </main>
  );
}

function Box({ title, items }) {
  return <div className="rounded-2xl bg-black/30 p-4 border border-white/10"><h3 className="font-black mb-2">{title}</h3>{items.map((x, i) => <p key={i} className="text-white/70">• {x}</p>)}</div>;
}
