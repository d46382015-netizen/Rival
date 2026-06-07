"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const box={background:"#111522",border:"1px solid #242b3d",borderRadius:24,padding:22};
const mini={background:"#080d18",border:"1px solid #222b3d",borderRadius:18,padding:16};

export default function RevenueOS(){
  const [s,setS]=useState({metrics:{},pipeline:[],events:[]});
  async function load(){const r=await fetch("/api/revenue-os",{cache:"no-store"});setS(await r.json())}
  async function act(type,title,value){await fetch("/api/live-ops",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({type,title,venture:"Dakota Venture OS",value,status:"verified"})});load()}
  useEffect(()=>{load();const t=setInterval(load,5000);return()=>clearInterval(t)},[]);
  const m=s.metrics||{}, ev=s.events||[];
  const proof=ev.filter(e=>["lead.captured","merchant.added","invoice.created","payment.received"].includes(e.type)).slice(0,8);
  return <main style={{minHeight:"100vh",background:"#050814",color:"#fff",padding:18,fontFamily:"Inter,system-ui,Arial"}}>
    <section style={box}>
      <Link href="/dashboard" style={{color:"#67e8f9",fontWeight:900,textDecoration:"none"}}>← Dashboard</Link>
      <div style={{marginTop:18,color:"#67e8f9",fontSize:11,letterSpacing:3,fontWeight:900}}>RIVAL.IO AVOS</div>
      <h1 style={{fontSize:48,lineHeight:.92,margin:"8px 0 12px"}}>Revenue OS</h1>
      <p style={{color:"#a8b3c7"}}>Real merchant → real invoice → verified payment → learning → expansion.</p>
      <div style={{...mini,background:"#10283a",borderColor:"#1f5366",marginTop:18}}>
        <div style={{color:"#67e8f9",fontSize:12,fontWeight:900}}>CURRENT MISSION</div>
        <h2 style={{margin:"8px 0"}}>Turn captured demand into paid local commerce revenue</h2>
        <p style={{color:"#a8b3c7"}}>{m.recommendation?.reason}</p>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:14}}>
          <button onClick={()=>act("lead.captured","Lead Captured",299)} style={btn}>Capture Lead</button>
          <button onClick={()=>act("merchant.added","Merchant Added",299)} style={btn}>Add Merchant</button>
          <button onClick={()=>act("invoice.created","Invoice Created",1770)} style={btn}>Create Invoice</button>
          <button onClick={()=>act("payment.received","Payment Received",299)} style={btn}>Record Payment</button>
        </div>
      </div>
    </section>

    <section style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:12,margin:"16px 0"}}>
      <Metric k="Demand" v={m.demand}/>
      <Metric k="Leads" v={m.leads}/>
      <Metric k="Merchants" v={m.merchants}/>
      <Metric k="Invoices" v={m.invoices}/>
      <Metric k="Payments" v={m.payments}/>
      <Metric k="Revenue" v={`$${(m.revenue||0).toLocaleString()}`}/>
    </section>

    <section style={box}>
      <h2>Revenue Engine</h2>
      {(s.pipeline||[]).map(p=><div key={p.label} style={{...mini,marginBottom:10}}>
        <div style={{display:"flex",justifyContent:"space-between",gap:12}}>
          <span>{p.label}</span>
          <strong>{p.label==="Revenue"?`$${p.value.toLocaleString()}`:p.value.toLocaleString()}</strong>
        </div>
        <small style={{color:"#a8b3c7"}}>{p.unit}</small>
      </div>)}
    </section>

    <section style={{...box,marginTop:16}}>
      <h2>Proof Trail</h2>
      {proof.map(e=><article key={e.id} style={{...mini,display:"grid",gridTemplateColumns:"64px 1fr auto",gap:12,alignItems:"center",marginBottom:10}}>
        <time style={{color:"#67e8f9",fontWeight:900}}>{new Date(e.createdAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</time>
        <div><strong>{e.title}</strong><p style={{color:"#a8b3c7",margin:"4px 0 0"}}>{e.venture}</p></div>
        <span style={{color:"#5eead4",fontWeight:900}}>${Number(e.value||0).toLocaleString()}</span>
      </article>)}
    </section>
  </main>
}

const btn={background:"#67e8f9",color:"#031018",border:0,borderRadius:14,padding:"13px 16px",fontWeight:1000};
function Metric({k,v}){return <div style={box}><span style={{color:"#818ca2",fontSize:12}}>{k}</span><strong style={{display:"block",fontSize:28,marginTop:7}}>{v||0}</strong></div>}
