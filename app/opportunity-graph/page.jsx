"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function OpportunityGraph() {
  const [city,setCity]=useState("Onalaska");
  const [data,setData]=useState({graph:null,metrics:{}});

  async function load(){ setData(await fetch("/api/opportunity-graph").then(r=>r.json())); }
  async function build(e){
    e.preventDefault();
    await fetch("/api/opportunity-graph",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({city})});
    await load();
  }
  useEffect(()=>{load()},[]);

  const opps = data.graph?.opportunities || [];

  return (
    <Shell title="Opportunity Graph" subtitle="CYVXAI intelligence layer for Rival: every market, lead, merchant, venture, and asset becomes a scored opportunity.">
      <form onSubmit={build} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Build Opportunity Graph</h2>
        <input className="mt-4 w-full rounded-2xl bg-black/40 p-4" value={city} onChange={e=>setCity(e.target.value)} />
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Scan + Score</button>
      </form>

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Opportunities" value={opps.length}/>
        <KPI label="Top Score" value={data.metrics.topOpportunityScore || 0}/>
        <KPI label="Expected Revenue" value={`$${(data.metrics.expectedPortfolioRevenue||0).toLocaleString()}`}/>
        <KPI label="Top Type" value={data.graph?.topOpportunity?.type || "none"}/>
      </section>

      <section className="mt-5 grid gap-4">
        {opps.map(o=>(
          <Card key={o.id}>
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase text-cyan-300">{o.type} · {o.city} · {o.market}</p>
                <h2 className="mt-2 text-2xl font-black">{o.title}</h2>
              </div>
              <b className="text-emerald-300">Score {o.priorityScore}</b>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
              <KPI label="Revenue" value={`$${o.expectedRevenue.toLocaleString()}`}/>
              <KPI label="Profit" value={`$${o.expectedProfit.toLocaleString()}`}/>
              <KPI label="Capital" value={`$${o.capitalRequired}`}/>
              <KPI label="Confidence" value={`${o.confidence}%`}/>
              <KPI label="Days" value={o.timeToRevenue}/>
            </div>
            <p className="mt-4 font-bold text-emerald-300">→ {o.recommendedAction}</p>
          </Card>
        ))}
      </section>
    </Shell>
  )
}
