"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function RevenueAssets(){
  const [form,setForm]=useState({city:"La Crosse",category:"hvac",expectedLeads:20});
  const [data,setData]=useState({assets:[],metrics:{}});
  async function load(){ setData(await fetch("/api/revenue-assets").then(r=>r.json())); }
  async function create(e){ e.preventDefault(); await fetch("/api/revenue-assets",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)}); await load(); }
  useEffect(()=>{load()},[]);
  return (
    <Shell title="Revenue Asset Generator" subtitle="Create merchant-facing lead networks, customer capture pages, routing economics, territory offers, and clone-ready asset families.">
      <form onSubmit={create} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Generate Revenue Asset</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <input className="rounded-2xl bg-black/40 p-4" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/>
          <select className="rounded-2xl bg-black/40 p-4" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
            {["hvac","roofing","plumbing","electrical","legal","dental"].map(x=><option key={x}>{x}</option>)}
          </select>
          <input className="rounded-2xl bg-black/40 p-4" value={form.expectedLeads} onChange={e=>setForm({...form,expectedLeads:e.target.value})}/>
        </div>
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Create Capture Network</button>
      </form>

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Revenue Assets" value={data.assets.length}/>
        <KPI label="Expected Revenue" value={`$${(data.metrics.revenueAssetExpectedRevenue||0).toLocaleString()}`}/>
        <KPI label="Capture Stage" value={data.assets.filter(a=>a.stage==="capture").length}/>
        <KPI label="Clone Ready" value={data.assets.filter(a=>a.stage==="clone"||a.stage==="expand").length}/>
      </section>

      <section className="mt-5 grid gap-4">
        {data.assets.map(a=>(
          <Card key={a.id}>
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase text-cyan-300">{a.city} · {a.category} · {a.stage}</p>
                <h2 className="mt-2 text-3xl font-black">{a.headline}</h2>
                <p className="mt-2 text-white/60">{a.subheadline}</p>
              </div>
              <b className="text-emerald-300">${a.economics.expectedMonthlyRevenue.toLocaleString()}/mo</b>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              <KPI label="EV/Lead" value={`$${a.economics.expectedValuePerLead}`}/>
              <KPI label="Avg Ticket" value={`$${a.economics.avgTicket}`}/>
              <KPI label="Close" value={`${a.economics.closeRate}%`}/>
              <KPI label="ROI" value={`${a.economics.expectedROI}x`}/>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="rounded-xl bg-cyan-300 px-4 py-2 font-black text-black" href={`/revenue-assets/${a.slug}`}>Open</a>
              <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href="/merchant-portal">Get Paid</a>
              <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href="/routes">Route</a>
            </div>
          </Card>
        ))}
      </section>
    </Shell>
  )
}
