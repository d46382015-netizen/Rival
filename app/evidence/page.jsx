"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function Evidence() {
  const [form,setForm]=useState({type:"contact_attempt",channel:"call",status:"sent",note:"Called merchant and left voicemail.",revenue:0});
  const [data,setData]=useState({evidence:[],metrics:{}});

  async function load(){ const r=await fetch("/api/evidence"); setData(await r.json()); }
  async function save(e){ e.preventDefault(); await fetch("/api/evidence",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)}); await load(); }
  useEffect(()=>{load()},[]);

  return (
    <Shell title="Evidence Engine" subtitle="Track calls, emails, responses, meetings, quotes, deals, revenue, and learning.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-6">
        <KPI label="Calls" value={data.metrics.callsMade || 0} />
        <KPI label="Emails" value={data.metrics.emailsSent || 0} />
        <KPI label="Responses" value={data.metrics.responses || 0} />
        <KPI label="Meetings" value={data.metrics.meetings || 0} />
        <KPI label="Quotes" value={data.metrics.quotes || 0} />
        <KPI label="Revenue" value={`$${data.metrics.evidenceRevenue || 0}`} />
      </section>

      <form onSubmit={save} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5 grid gap-3">
        <h2 className="text-3xl font-black">Record Evidence</h2>
        {["type","channel","status","note","revenue"].map(k=>(
          <input key={k} className="rounded-2xl border border-white/10 bg-black/40 p-4" value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} placeholder={k} />
        ))}
        <button className="rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Save Evidence</button>
      </form>

      <section className="mt-5 grid gap-3">
        {data.evidence.map(e=><Card key={e.id}><b>{e.type} · {e.channel} · {e.status}</b><p className="mt-2 text-white/60">{e.note}</p><p className="mt-2 text-emerald-300 font-bold">${e.revenue}</p></Card>)}
      </section>
    </Shell>
  );
}
