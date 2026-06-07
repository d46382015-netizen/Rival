"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function TwinDecisions() {
  const [decisions,setDecisions]=useState([]);
  async function load(){ const r=await fetch("/api/twin-decisions"); setDecisions((await r.json()).decisions || []); }
  async function decide(){ await fetch("/api/twin-decisions",{method:"POST"}); await load(); }
  useEffect(()=>{load()},[]);

  return (
    <Shell title="Twin Decisions" subtitle="The Twin observes evidence, revenue routes, asset genome, and market scans, then recommends executive actions.">
      <button onClick={decide} className="mt-5 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Generate Decision</button>
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Decisions" value={decisions.length} />
        <KPI label="Pending" value={decisions.filter(d=>d.status==="pending_approval").length} />
        <KPI label="Expected Rev" value={`$${decisions.reduce((a,d)=>a+(d.expectedRevenue||0),0).toLocaleString()}`} />
        <KPI label="Avg Confidence" value={Math.round(decisions.reduce((a,d)=>a+(d.confidence||0),0)/Math.max(1,decisions.length))} />
      </section>
      <section className="mt-5 grid gap-4">
        {decisions.map(d=><Card key={d.id}><p className="text-xs font-black text-cyan-300">Decision #{d.id.slice(0,8)} · {d.confidence}%</p><h2 className="mt-2 text-2xl font-black">{d.action}</h2><p className="mt-2 text-white/60">{d.observation}</p><p className="mt-3 text-emerald-300 font-bold">Expected Revenue: ${d.expectedRevenue}</p></Card>)}
      </section>
    </Shell>
  );
}
