"use client";
import { useEffect, useState } from "react";

export default function RealOps() {
  const [data,setData]=useState({outreachQueue:[],realPayments:[],metrics:{}});
  const [form,setForm]=useState({name:"",city:"",category:"HVAC",contact:"",plan:"starter"});
  async function load(){ setData(await fetch("/api/real-ops").then(r=>r.json())); }
  async function add(e){
    e.preventDefault();
    const r = await fetch("/api/real-ops",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    const j = await r.json();
    if (j.error) alert(j.error);
    await load();
  }
  async function claim(id){
    const name = prompt("Real merchant business name?");
    const contact = prompt("Real merchant email/phone/contact?");
    if (!name || !contact) return;
    const r = await fetch(`/api/outreach/${id}/claim`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,contact,plan:"starter"})});
    const j = await r.json();
    if (j.error) alert(j.error);
    await load();
  }
  async function paid(id){
    const amount = prompt("Amount received?");
    const proof = prompt("Payment proof/reference/screenshot note?");
    const method = prompt("Method? cashapp/paypal/venmo/zelle/cash", "cashapp");
    if (!amount || !proof) return;
    const r = await fetch(`/api/outreach/${id}/paid`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({amount,proof,method})});
    const j = await r.json();
    if (j.error) alert(j.error);
    await load();
  }
  useEffect(()=>{load()},[]);

  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href="/dashboard" className="font-black text-cyan-300">← Dashboard</a>
      <h1 className="mt-5 text-5xl font-black">Real Operations</h1>
      <p className="mt-3 text-white/60">No mock revenue. Add real merchants, create unpaid invoices, verify actual payments with proof.</p>

      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <K label="Real Revenue" value={`$${(data.metrics.realRevenue||0).toLocaleString()}`}/>
        <K label="Real Paid Invoices" value={data.metrics.realPaidInvoices||0}/>
        <K label="Outreach Queue" value={data.outreachQueue.length}/>
        <K label="MRR" value={`$${(data.metrics.mrr||0).toLocaleString()}`}/>
      </section>

      <form onSubmit={add} className="mt-6 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Add Real Merchant</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-5">
          {["name","city","category","contact","plan"].map(k=>
            <input key={k} className="rounded-2xl bg-black/40 p-4" placeholder={k} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>
          )}
        </div>
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Create Real Invoice</button>
      </form>

      <section className="mt-6 grid gap-4">
        {data.outreachQueue.map(item=>(
          <div key={item.id} className="rounded-[2rem] border border-white/10 bg-white/5 p-5">
            <p className="text-xs font-black uppercase text-cyan-300">{item.city} · {item.industry} · {item.status}</p>
            <h2 className="mt-2 text-2xl font-black">{item.subject}</h2>
            <p className="mt-2 text-white/60">{item.message}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={item.searchUrl} className="rounded-xl bg-cyan-300 px-4 py-2 font-black text-black">Find Businesses</a>
              <button onClick={()=>claim(item.id)} className="rounded-xl border border-white/15 px-4 py-2 font-bold">Claimed / Create Invoice</button>
              <button onClick={()=>paid(item.id)} className="rounded-xl border border-white/15 px-4 py-2 font-bold">Mark Paid With Proof</button>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}
function K({label,value}){return <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">{label}</p><p className="mt-2 text-2xl font-black">{value}</p></div>}
