"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function CompanyFactory(){
  const [form,setForm]=useState({
    name:"La Crosse HVAC Network",
    city:"La Crosse",
    industry:"HVAC",
    idea:"Operate a local HVAC lead, merchant, CRM, billing, and revenue company."
  });
  const [data,setData]=useState({companies:[],assets:[],metrics:{}});

  async function load(){ setData(await fetch("/api/company-factory").then(r=>r.json())); }
  async function create(e){
    e.preventDefault();
    await fetch("/api/company-factory",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    await load();
  }
  async function advance(id){
    await fetch(`/api/company-factory/${id}/advance`,{method:"POST"});
    await load();
  }
  useEffect(()=>{load()},[]);

  return (
    <Shell title="Company Factory" subtitle="Create actual operating companies: website, CRM, billing, analytics, data assets, membership/access assets, marketplace listing, and expansion plan.">
      <form onSubmit={create} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Create Company</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <input className="rounded-2xl bg-black/40 p-4" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
          <input className="rounded-2xl bg-black/40 p-4" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/>
          <input className="rounded-2xl bg-black/40 p-4" value={form.industry} onChange={e=>setForm({...form,industry:e.target.value})}/>
          <input className="rounded-2xl bg-black/40 p-4" value={form.idea} onChange={e=>setForm({...form,idea:e.target.value})}/>
        </div>
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Build Company</button>
      </form>

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Companies" value={data.companies.length}/>
        <KPI label="Assets" value={data.assets.length}/>
        <KPI label="Expected Revenue" value={`$${(data.metrics.expectedCompanyRevenue||0).toLocaleString()}`}/>
        <KPI label="Portfolio Value" value={`$${(data.metrics.expectedPortfolioValue||0).toLocaleString()}`}/>
      </section>

      <section className="mt-5 grid gap-4">
        {data.companies.map(c=>(
          <Card key={c.id}>
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase text-cyan-300">{c.city} · {c.industry} · {c.stage}</p>
                <h2 className="mt-2 text-3xl font-black">{c.name}</h2>
                <p className="mt-2 text-white/60">{c.model.offer}</p>
              </div>
              <b className="text-emerald-300">${c.economics.expectedMonthlyRevenue.toLocaleString()}/mo</b>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="rounded-xl bg-cyan-300 px-4 py-2 font-black text-black" href={`/company-factory/${c.id}`}>Open Company</a>
              <button onClick={()=>advance(c.id)} className="rounded-xl border border-white/15 px-4 py-2 font-bold">Advance Stage</button>
              <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href="/marketplace">Marketplace</a>
            </div>
          </Card>
        ))}
      </section>
    </Shell>
  )
}
