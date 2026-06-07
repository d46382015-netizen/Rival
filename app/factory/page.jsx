"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function Factory() {
  const [form,setForm]=useState({
    idea:"Autonomous local commerce network that captures search demand and routes leads to merchants",
    city:"Onalaska",
    niche:"home services"
  });
  const [data,setData]=useState({companies:[],websites:[],apps:[],enterprises:[],metrics:{}});
  const [busy,setBusy]=useState(false);

  async function load() {
    const r=await fetch("/api/factory");
    setData(await r.json());
  }

  async function build(e) {
    e.preventDefault();
    setBusy(true);
    await fetch("/api/factory",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(form)
    });
    setBusy(false);
    await load();
  }

  useEffect(()=>{load()},[]);

  return (
    <Shell title="Enterprise Factory" subtitle="Autonomously create ventures, companies, websites, app shells, SEO assets, lead engines, and revenue systems from one idea.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">
        <KPI label="Companies" value={data.companies.length} />
        <KPI label="Websites" value={data.websites.length} />
        <KPI label="Apps" value={data.apps.length} />
        <KPI label="Enterprises" value={data.enterprises.length} />
        <KPI label="Enterprise Value" value={`$${(data.metrics.enterpriseValue||0).toLocaleString()}`} />
      </section>

      <form onSubmit={build} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Create Complete Enterprise</h2>
        <textarea className="mt-4 w-full min-h-36 rounded-3xl border border-white/10 bg-black/40 p-4 outline-none" value={form.idea} onChange={e=>setForm({...form,idea:e.target.value})} />
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <input className="rounded-2xl border border-white/10 bg-black/40 p-4 outline-none" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} />
          <input className="rounded-2xl border border-white/10 bg-black/40 p-4 outline-none" value={form.niche} onChange={e=>setForm({...form,niche:e.target.value})} />
        </div>
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">{busy ? "Building..." : "Build Enterprise"}</button>
      </form>

      <section className="mt-5 grid gap-4">
        {data.companies.map(c=>(
          <Card key={c.id}>
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase text-cyan-300">Operating Company · Score {c.score}</p>
                <h2 className="mt-2 text-3xl font-black">{c.name}</h2>
                <p className="mt-2 text-white/60">{c.model.offer}</p>
              </div>
              <b className="text-emerald-300">${c.estimatedMonthlyValue.toLocaleString()}/mo</b>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="rounded-xl bg-cyan-300 px-4 py-2 font-black text-black" href={`/company/${c.id}`}>Company</a>
              <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href={`/website/${c.id}`}>Website</a>
              <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href={`/app/${c.id}`}>App</a>
              <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href="/seo">SEO</a>
              <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href="/routes">Route Leads</a>
            </div>
          </Card>
        ))}
      </section>
    </Shell>
  );
}
