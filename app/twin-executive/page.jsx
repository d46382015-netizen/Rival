"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";
export default function TwinExecutive(){
  const [data,setData]=useState({companies:[],metrics:{}});
  const [decision,setDecision]=useState(null);
  async function load(){ setData(await fetch("/api/company-os").then(r=>r.json())); }
  async function decide(){ const r=await fetch("/api/company-os",{method:"POST"}); setDecision((await r.json()).decision); await load(); }
  useEffect(()=>{load()},[]);
  return (
    <Shell title="Twin Executive" subtitle="Decision layer: observes company revenue, MRR, expected value, and expansion options, then chooses what to operate or clone.">
      <button onClick={decide} className="mt-5 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Generate Executive Decision</button>
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Companies" value={data.companies.length}/>
        <KPI label="Revenue" value={`$${(data.metrics.closedRevenue||0).toLocaleString()}`}/>
        <KPI label="MRR" value={`$${(data.metrics.mrr||0).toLocaleString()}`}/>
        <KPI label="Portfolio EV" value={`$${(data.metrics.expectedPortfolioValue||0).toLocaleString()}`}/>
      </section>
      {decision && <section className="mt-5"><Card><p className="text-xs font-black uppercase text-cyan-300">Decision · {decision.confidence}% confidence</p><h2 className="mt-2 text-3xl font-black">{decision.action}</h2><p className="mt-2 text-white/60">{decision.observation}</p><p className="mt-3 text-emerald-300 font-bold">Expected Revenue: ${decision.expectedRevenue}</p></Card></section>}
    </Shell>
  )
}
