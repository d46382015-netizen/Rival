"use client";
import { useEffect, useState } from "react";

export default function CompanyBuilder(){
  const [data,setData]=useState({companies:[],metrics:{}});
  const [form,setForm]=useState({
    type:"saas",
    name:"",
    customer:"",
    problem:"",
    offer:"",
    pricing:"$49/mo starter, $199/mo growth, $999/mo enterprise"
  });
  async function load(){setData(await fetch("/api/company-builder").then(r=>r.json()))}
  async function submit(e){
    e.preventDefault();
    const r=await fetch("/api/company-builder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    const j=await r.json(); if(j.error) alert(j.error); await load();
  }
  useEffect(()=>{load()},[]);
  return <main className="min-h-screen bg-[#050816] p-5 text-white">
    <a href="/dashboard" className="font-black text-cyan-300">← Dashboard</a>
    <h1 className="mt-5 text-5xl font-black leading-[.9]">Autonomous Company Builder</h1>
    <p className="mt-3 max-w-3xl text-white/60">Creates real company architecture: SaaS, marketplace, agency, media, enterprise, website, modules, APIs, storage, pricing, validation, and proof gates.</p>

    <form onSubmit={submit} className="mt-6 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
      <div className="grid gap-3 md:grid-cols-2">
        {["type","name","customer","problem","offer","pricing"].map(k=>
          <input key={k} className="rounded-2xl bg-black/40 p-4" placeholder={k} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>
        )}
      </div>
      <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Build Company</button>
    </form>

    <section className="mt-6 grid gap-4">
      {data.companies.map(c=><div key={c.id} className="rounded-[2rem] border border-white/10 bg-white/5 p-5">
        <p className="text-xs font-black uppercase text-cyan-300">{c.type} · {c.status}</p>
        <h2 className="mt-2 text-3xl font-black">{c.name}</h2>
        <p className="mt-2 text-white/60">{c.offer}</p>
        <p className="mt-2 text-emerald-300 font-bold">{c.pricing}</p>
        <a href={`/company-builder/${c.id}`} className="mt-4 inline-block rounded-xl bg-cyan-300 px-4 py-2 font-black text-black">Open Operating Blueprint</a>
      </div>)}
    </section>
  </main>
}
