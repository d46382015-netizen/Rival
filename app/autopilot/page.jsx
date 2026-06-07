"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function Autopilot() {
  const [city,setCity]=useState("Onalaska");
  const [niche,setNiche]=useState("local commerce");
  const [count,setCount]=useState(8);
  const [data,setData]=useState({assets:[],blueprints:[],autopilot:[]});

  async function load() {
    const r = await fetch("/api/autopilot");
    setData(await r.json());
  }

  async function run(e) {
    e.preventDefault();
    await fetch("/api/autopilot", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({city,niche,count})
    });
    await load();
  }

  useEffect(()=>{load()},[]);

  return (
    <Shell title="Autonomous Asset Autopilot" subtitle="Rival chooses and creates higher-value assets based on commercial intent, urgency, merchant monetization, and repeatability.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Autonomous Assets" value={data.assets.length} />
        <KPI label="Blueprints" value={data.blueprints.length} />
        <KPI label="Top Score" value={Math.max(0,...data.blueprints.map(b=>b.value))} />
        <KPI label="Best Model" value="Lead Engine" />
      </section>

      <form onSubmit={run} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Generate Valuable Assets</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <input className="rounded-2xl bg-black/40 border border-white/10 p-4" value={city} onChange={e=>setCity(e.target.value)} placeholder="City" />
          <input className="rounded-2xl bg-black/40 border border-white/10 p-4" value={niche} onChange={e=>setNiche(e.target.value)} placeholder="Niche" />
          <input className="rounded-2xl bg-black/40 border border-white/10 p-4" value={count} onChange={e=>setCount(e.target.value)} placeholder="Count" />
        </div>
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Run Autopilot</button>
      </form>

      <section className="mt-5 grid gap-4 md:grid-cols-2">
        {data.blueprints.map(b=>(
          <Card key={b.type}>
            <div className="flex justify-between gap-3">
              <h2 className="text-2xl font-black">{b.title}</h2>
              <b className="text-cyan-300">{b.value}</b>
            </div>
            <p className="mt-3 text-white/65">{b.useCase}</p>
            <p className="mt-4 font-black text-emerald-300">{b.monetization.join(" · ")}</p>
          </Card>
        ))}
      </section>

      <h2 className="mt-8 text-3xl font-black">Autonomous Assets Created</h2>
      <section className="mt-4 grid gap-4 md:grid-cols-2">
        {data.assets.map(a=>(
          <Card key={a.id}>
            <p className="text-xs font-black uppercase text-cyan-300">{a.blueprint} · score {a.valueScore}</p>
            <h2 className="mt-2 text-2xl font-black">{a.title}</h2>
            <p className="mt-2 text-white/60">{a.useCase}</p>
            <a className="mt-4 inline-block rounded-xl bg-cyan-300 px-4 py-2 font-black text-black" href={a.url}>Open Asset</a>
          </Card>
        ))}
      </section>
    </Shell>
  );
}
