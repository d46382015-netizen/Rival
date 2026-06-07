"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function Assets() {
  const [idea, setIdea] = useState("Onalaska late night food delivery lead capture page");
  const [assets, setAssets] = useState([]);

  async function load() {
    const r = await fetch("/api/assets");
    setAssets((await r.json()).assets || []);
  }

  async function create(e) {
    e.preventDefault();
    await fetch("/api/assets", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ idea }) });
    await load();
  }

  useEffect(()=>{load()},[]);

  return (
    <Shell title="Asset Factory" subtitle="Create valuable live business assets from ideas: SEO pages, lead capture pages, merchant offers, and revenue routes.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Assets" value={assets.length} />
        <KPI label="Live Local" value={assets.filter(a=>a.status==="live_local").length} />
        <KPI label="Monetization Paths" value="4" />
        <KPI label="Next Action" value="Publish" />
      </section>

      <form onSubmit={create} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-2xl font-black">Create New Revenue Asset</h2>
        <textarea className="mt-4 w-full min-h-36 rounded-3xl border border-white/10 bg-black/40 p-4 outline-none" value={idea} onChange={e=>setIdea(e.target.value)} />
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Generate Asset</button>
      </form>

      <section className="mt-5 grid gap-4 md:grid-cols-2">
        {assets.map(a=>(
          <Card key={a.id}>
            <p className="text-xs font-black uppercase text-cyan-300">{a.type}</p>
            <h2 className="mt-2 text-2xl font-black">{a.title}</h2>
            <p className="mt-2 text-white/60">{a.nextAction}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="rounded-xl bg-cyan-300 px-4 py-2 font-black text-black" href={a.url}>Open Asset</a>
              <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href="/routes">Route Leads</a>
            </div>
          </Card>
        ))}
      </section>
    </Shell>
  );
}
