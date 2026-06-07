"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function Capital() {
  const [data,setData]=useState({capitalDecisions:[],metrics:{},graph:null});
  const [busy,setBusy]=useState(false);

  async function load(){ setData(await fetch("/api/capital").then(r=>r.json())); }
  async function deploy(){
    setBusy(true);
    await fetch("/api/capital",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({capital:1000})});
    setBusy(false);
    await load();
  }
  useEffect(()=>{load()},[]);

  return (
    <Shell title="CYVXAI → Rival Execution Layer" subtitle="Deploy the highest-priority opportunity into a real Rival enterprise: company, website, app, SEO, assets, leads, merchants, and revenue loop.">
      <button onClick={deploy} className="mt-5 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">{busy ? "Deploying..." : "Deploy Top Opportunity"}</button>

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Top Score" value={data.metrics.topOpportunityScore || 0}/>
        <KPI label="Expected Portfolio" value={`$${(data.metrics.expectedPortfolioRevenue||0).toLocaleString()}`}/>
        <KPI label="Decisions" value={data.capitalDecisions?.length || 0}/>
        <KPI label="Companies" value={data.metrics.companies || 0}/>
      </section>

      <section className="mt-5 grid gap-4">
        {(data.capitalDecisions || []).map(d=>(
          <Card key={d.id}>
            <p className="text-xs font-black uppercase text-cyan-300">Capital Decision · {d.confidence}% confidence</p>
            <h2 className="mt-2 text-2xl font-black">Deployed Opportunity</h2>
            <p className="mt-2 text-white/60">Expected Revenue ${d.expectedRevenue.toLocaleString()} · Priority {d.priorityScore}</p>
            <a className="mt-4 inline-block rounded-xl bg-cyan-300 px-4 py-2 font-black text-black" href={`/company/${d.companyId}`}>Open Company</a>
          </Card>
        ))}
      </section>
    </Shell>
  )
}
