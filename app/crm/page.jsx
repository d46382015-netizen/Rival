"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function CRM(){
  const [form,setForm]=useState({name:"$49 Starter merchant subscription",stage:"prospect",value:49,probability:25,nextAction:"Pitch free profile then upgrade to $49."});
  const [data,setData]=useState({deals:[],metrics:{}});
  async function load(){ setData(await fetch("/api/crm").then(r=>r.json())); }
  async function save(e){ e.preventDefault(); await fetch("/api/crm",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)}); await load(); }
  useEffect(()=>{load()},[]);
  return (
    <Shell title="CRM Pipeline" subtitle="Turn merchants into customers: prospect → contacted → meeting → proposal → won → retained.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Deals" value={data.deals.length}/>
        <KPI label="Pipeline" value={`$${Math.round(data.metrics.crmPipeline||0)}`}/>
        <KPI label="Won" value={data.deals.filter(d=>d.stage==="won").length}/>
        <KPI label="MRR Target" value="$49+"/>
      </section>
      <form onSubmit={save} className="mt-5 grid gap-3 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Add Deal</h2>
        {["name","stage","value","probability","nextAction"].map(k=><input key={k} className="rounded-2xl bg-black/40 p-4" value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>)}
        <button className="rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Save Deal</button>
      </form>
      <section className="mt-5 grid gap-4">{data.deals.map(d=><Card key={d.id}><h2 className="text-2xl font-black">{d.name}</h2><p className="text-cyan-300 font-bold">{d.stage} · ${d.value} · {d.probability}%</p><p className="mt-2 text-white/60">{d.nextAction}</p></Card>)}</section>
    </Shell>
  )
}
