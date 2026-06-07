"use client";
import { useState } from "react";

export default function RealCompany(){
  const [form,setForm]=useState({merchantName:"",merchantContact:"",city:"",industry:"HVAC"});
  const [result,setResult]=useState(null);
  async function submit(e){
    e.preventDefault();
    const r = await fetch("/api/real-company",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    const j = await r.json();
    setResult(j);
    if(j.error) alert(j.error);
  }
  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href="/real-dashboard" className="font-black text-cyan-300">← Real Dashboard</a>
      <h1 className="mt-5 text-5xl font-black">Create Real Company</h1>
      <p className="mt-3 text-white/60">Requires a real merchant or real prospect. No example contacts accepted.</p>
      <form onSubmit={submit} className="mt-6 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <div className="grid gap-3 md:grid-cols-2">
          <input className="rounded-2xl bg-black/40 p-4" placeholder="Real merchant name" value={form.merchantName} onChange={e=>setForm({...form,merchantName:e.target.value})}/>
          <input className="rounded-2xl bg-black/40 p-4" placeholder="Real phone/email/contact" value={form.merchantContact} onChange={e=>setForm({...form,merchantContact:e.target.value})}/>
          <input className="rounded-2xl bg-black/40 p-4" placeholder="City" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/>
          <input className="rounded-2xl bg-black/40 p-4" placeholder="Industry" value={form.industry} onChange={e=>setForm({...form,industry:e.target.value})}/>
        </div>
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Create Real Company</button>
      </form>
      {result?.company && <div className="mt-5 rounded-[2rem] border border-white/10 bg-white/5 p-5">
        <h2 className="text-3xl font-black">{result.company.name}</h2>
        <a className="mt-4 inline-block rounded-xl bg-cyan-300 px-4 py-2 font-black text-black" href={`/company-os/${result.company.id}`}>Open Company</a>
      </div>}
    </main>
  )
}
