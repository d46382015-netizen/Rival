"use client";
import { useEffect, useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";
export default function Clone(){
  const [data,setData]=useState({runs:[],metrics:{}});
  async function load(){ setData(await fetch("/api/clone").then(r=>r.json())); }
  async function run(){ await fetch("/api/clone",{method:"POST"}); await load(); }
  useEffect(()=>{load()},[]);
  return (
    <Shell title="Clone Engine" subtitle="Detect winning assets and clone them into new cities, categories, and portfolio ventures.">
      <button onClick={run} className="mt-5 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Run Clone Engine</button>
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Clone Runs" value={data.runs.length}/>
        <KPI label="Clones Created" value={data.metrics.clonesCreated||0}/>
        <KPI label="Clone Candidates" value={data.metrics.cloneCandidates||0}/>
        <KPI label="Next" value="Expand"/>
      </section>
      <section className="mt-5 grid gap-4">{data.runs.map(r=><Card key={r.id}><h2 className="text-2xl font-black">Clone Run</h2><p className="text-white/60">{r.clones.length} clones created</p><p className="mt-2 text-emerald-300 font-bold">{r.nextAction}</p></Card>)}</section>
    </Shell>
  )
}
