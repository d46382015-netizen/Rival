"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function Allocation() {
  const [capital,setCapital]=useState(1000);
  const [data,setData]=useState({allocations:[],metrics:{}});
  async function load(){ setData(await fetch("/api/capital").then(r=>r.json())); }
  async function allocate(e){
    e.preventDefault();
    await fetch("/api/allocation",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({capital})});
    await load();
  }
  useEffect(()=>{load()},[]);
  const latest = data.allocations?.[0];

  return (
    <Shell title="Capital Allocation Engine" subtitle="Decide where resources should go based on expected revenue, ROI, confidence, constraints, and speed.">
      <form onSubmit={allocate} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Allocate Capital</h2>
        <input className="mt-4 w-full rounded-2xl bg-black/40 p-4" value={capital} onChange={e=>setCapital(e.target.value)} />
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Allocate</button>
      </form>

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Capital" value={`$${latest?.capital || 0}`}/>
        <KPI label="Allocations" value={latest?.allocations?.length || 0}/>
        <KPI label="Expected" value={`$${(data.metrics.allocationExpectedRevenue||0).toLocaleString()}`}/>
        <KPI label="Next" value="Deploy"/>
      </section>

      <section className="mt-5 grid gap-4">
        {(latest?.allocations || []).map(a=>(
          <Card key={a.id}>
            <div className="flex justify-between gap-3">
              <h2 className="text-2xl font-black">{a.title}</h2>
              <b className="text-cyan-300">${a.allocatedCapital}</b>
            </div>
            <p className="mt-2 text-white/60">ROI {a.expectedROI}x · Expected ${a.expectedRevenue.toLocaleString()}</p>
            <p className="mt-3 text-emerald-300 font-bold">→ {a.action}</p>
          </Card>
        ))}
      </section>
    </Shell>
  )
}
