"use client";
import { useEffect, useState } from "react";

export default function Operator() {
  const [city,setCity]=useState("Onalaska");
  const [niche,setNiche]=useState("home services");
  const [idea,setIdea]=useState("Autonomous local commerce network");
  const [runs,setRuns]=useState([]);

  async function load() {
    const r = await fetch("/api/operator");
    const j = await r.json();
    setRuns(j.runs || []);
  }

  async function run(e) {
    e.preventDefault();
    await fetch("/api/operator",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({city,niche,idea})
    });
    await load();
  }

  useEffect(()=>{load()},[]);

  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <div className="mx-auto max-w-6xl">
        <a href="/dashboard" className="text-cyan-300 font-black">← Dashboard</a>

        <h1 className="mt-5 text-5xl md:text-7xl font-black">Auto Operator</h1>
        <p className="mt-3 text-white/60">
          One click creates enterprise → assets → tasks → operating plan.
        </p>

        <form onSubmit={run} className="mt-6 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5">
          <input className="w-full rounded-2xl bg-black/40 p-4 mb-3" value={idea} onChange={e=>setIdea(e.target.value)} />
          <input className="w-full rounded-2xl bg-black/40 p-4 mb-3" value={city} onChange={e=>setCity(e.target.value)} />
          <input className="w-full rounded-2xl bg-black/40 p-4" value={niche} onChange={e=>setNiche(e.target.value)} />
          <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">
            Run Operator
          </button>
        </form>

        <section className="mt-6 grid gap-4">
          {runs.map(r=>(
            <div key={r.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h2 className="text-2xl font-black">{r.idea}</h2>
              <p className="text-white/60">{r.city} · {r.niche}</p>
              <p className="mt-2 text-cyan-300 font-bold">{r.assetCount} assets generated</p>
              <div className="mt-4 grid gap-2">
                {r.tasks.map((t,i)=>(
                  <div key={i} className="rounded-xl bg-black/30 p-3">{i+1}. {t}</div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
