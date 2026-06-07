"use client";
import { useEffect, useState } from "react";
import { Shell, Card } from "../../components/OS";

export default function PaymentMethods(){
  const [data,setData]=useState({paymentMethods:[]});
  async function load(){ setData(await fetch("/api/payment-methods").then(r=>r.json())); }
  async function save(id, url, note){
    await fetch("/api/payment-methods",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,url,note,enabled:true})});
    await load();
  }
  useEffect(()=>{load()},[]);
  return (
    <Shell title="Payment Methods" subtitle="Receive money without Stripe: Cash App payment links, PayPal/PayPal.Me, Venmo Business, Zelle, or manual cash/offline payments.">
      <section className="mt-5 grid gap-4">
        {data.paymentMethods.map(m => <PaymentCard key={m.id} m={m} save={save}/>)}
      </section>
    </Shell>
  )
}
function PaymentCard({m,save}){
  const [url,setUrl]=useState(m.url||"");
  const [note,setNote]=useState(m.note||"");
  return <Card>
    <p className="text-xs font-black uppercase text-cyan-300">{m.enabled ? "Enabled" : "Disabled"}</p>
    <h2 className="mt-2 text-3xl font-black">{m.name}</h2>
    <input className="mt-4 w-full rounded-2xl bg-black/40 p-4" placeholder="Payment link, handle, email, phone, or instructions" value={url} onChange={e=>setUrl(e.target.value)}/>
    <textarea className="mt-3 w-full rounded-2xl bg-black/40 p-4" value={note} onChange={e=>setNote(e.target.value)}/>
    <button onClick={()=>save(m.id,url,note)} className="mt-3 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Save</button>
  </Card>
}
