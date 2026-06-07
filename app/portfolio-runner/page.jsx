"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function PortfolioRunner(){
  const [form,setForm]=useState({targetRevenue:100000,maxRuns:10,operateRevenue:7140});
  const [data,setData]=useState({runs:[],metrics:{}});
  const [busy,setBusy]=useState(false);

  async function load(){ setData(await fetch("/api/portfolio-runner").then(r=>r.json())); }
  async function run(e){
    e.preventDefault();
    setBusy(true);
    await fetch("/api/portfolio-runner",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    setBusy(false);
    await load();
  }
  useEffect(()=>{load()},[]);

  const latest = data.runs?.[0];

  return (
    <Shell title="Portfolio Autopilot Runner" subtitle="Autonomously operate companies, expand winners, avoid duplicate city/category clones, and write proof logs until a revenue target is reached.">
      <form onSubmit={run} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Run Portfolio Autopilot</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <input className="rounded-2xl bg-black/40 p-4" value={form.targetRevenue} onChange={e=>setForm({...form,targetRevenue:e.target.value})}/>
          <input className="rounded-2xl bg-black/40 p-4" value={form.maxRuns} onChange={e=>setForm({...form,maxRuns:e.target.value})}/>
          <input className="rounded-2xl bg-black/40 p-4" value={form.operateRevenue} onChange={e=>setForm({...form,operateRevenue:e.target.value})}/>
        </div>
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">{busy ? "Running..." : "Run Autopilot"}</button>
      </form>

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Revenue" value={`$${(data.metrics.closedRevenue||0).toLocaleString()}`}/>
        <KPI label="MRR" value={`$${(data.metrics.mrr||0).toLocaleString()}`}/>
        <KPI label="ARR" value={`$${(data.metrics.arr||0).toLocaleString()}`}/>
        <KPI label="Runs" value={data.runs.length}/>
      </section>

      {latest && <section className="mt-5">
        <Card>
          <p className="text-xs font-black uppercase text-cyan-300">Latest Run</p>
          <h2 className="mt-2 text-3xl font-black">${latest.finalTotals.revenue.toLocaleString()} Revenue</h2>
          <p className="mt-2 text-white/60">{latest.nextAction}</p>
          <div className="mt-5 grid gap-2">
            {latest.steps.map((s,i)=><div key={i} className="rounded-2xl bg-black/30 p-3"><b>{s.action}</b><p className="text-white/50">{s.name || s.city || s.companyId}</p></div>)}
          </div>
        </Card>
      </section>}
    </Shell>
  )
}
