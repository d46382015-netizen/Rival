"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function DailyOperator() {
  const [data,setData]=useState({runs:[],metrics:{}});
  const [busy,setBusy]=useState(false);

  async function load(){ setData(await fetch("/api/operator-daily").then(r=>r.json())); }
  async function run(){
    setBusy(true);
    await fetch("/api/operator-daily",{method:"POST"});
    setBusy(false);
    await load();
  }
  useEffect(()=>{load()},[]);

  return (
    <Shell title="Daily Operator" subtitle="One button scans markets, scores revenue routes, updates merchant intelligence, creates a Twin decision, and generates execution tasks.">
      <button onClick={run} className="mt-5 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">{busy ? "Running..." : "Run Daily Operator"}</button>

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Runs" value={data.runs.length}/>
        <KPI label="Expected Revenue" value={`$${(data.metrics.expectedRevenue||0).toLocaleString()}`}/>
        <KPI label="Top Market" value={data.metrics.topMarket || "Scan"}/>
        <KPI label="Tasks" value={data.metrics.tasks || 0}/>
      </section>

      <section className="mt-5 grid gap-4">
        {data.runs.map(r=>(
          <Card key={r.id}>
            <p className="text-xs font-black uppercase text-cyan-300">{r.createdAt}</p>
            <h2 className="mt-2 text-3xl font-black">{r.topMarket?.category || "Market"} · Score {r.topMarket?.score || 0}</h2>
            <p className="mt-2 text-emerald-300 font-bold">Expected Revenue: ${r.expectedRevenue.toLocaleString()}</p>
            <p className="mt-2 text-white/60">Next: {r.nextAction}</p>
          </Card>
        ))}
      </section>
    </Shell>
  )
}
