"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function Commissions() {
  const [form,setForm]=useState({grossRevenue:12000,rate:15,note:"Roofing/HVAC job closed from Rival lead."});
  const [data,setData]=useState({commissions:[],metrics:{}});

  async function load(){ setData(await fetch("/api/commissions").then(r=>r.json())); }
  async function save(e){
    e.preventDefault();
    await fetch("/api/commissions",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    await load();
  }
  useEffect(()=>{load()},[]);

  return (
    <Shell title="Revenue Share Ledger" subtitle="Track commissions owed from jobs that close through Rival-routed leads.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Commissions" value={data.commissions.length}/>
        <KPI label="Owed" value={`$${(data.metrics.commissionsOwed||0).toLocaleString()}`}/>
        <KPI label="Paid" value={`$${(data.metrics.commissionsPaid||0).toLocaleString()}`}/>
        <KPI label="Total Value" value={`$${(data.metrics.totalCommissionValue||0).toLocaleString()}`}/>
      </section>

      <form onSubmit={save} className="mt-5 grid gap-3 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Record Commission</h2>
        <input className="rounded-2xl bg-black/40 p-4" value={form.grossRevenue} onChange={e=>setForm({...form,grossRevenue:e.target.value})} placeholder="Gross Revenue"/>
        <input className="rounded-2xl bg-black/40 p-4" value={form.rate} onChange={e=>setForm({...form,rate:e.target.value})} placeholder="Commission %"/>
        <input className="rounded-2xl bg-black/40 p-4" value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="Note"/>
        <button className="rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Save Commission</button>
      </form>

      <section className="mt-5 grid gap-4">
        {data.commissions.map(c=>(
          <Card key={c.id}>
            <div className="flex justify-between">
              <h2 className="text-2xl font-black">${c.grossRevenue.toLocaleString()} job</h2>
              <b className="text-emerald-300">${c.commission.toLocaleString()} owed</b>
            </div>
            <p className="mt-2 text-white/60">{c.rate}% · {c.status}</p>
            <p className="mt-2 text-white/60">{c.note}</p>
          </Card>
        ))}
      </section>
    </Shell>
  )
}
