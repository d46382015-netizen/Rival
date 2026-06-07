"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function RevenueOSWidget() {
  const [s, setS] = useState({ metrics: {}, events: [] });

  async function load() {
    const r = await fetch("/api/revenue-os", { cache: "no-store" });
    setS(await r.json());
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, []);

  const m = s.metrics || {};
  const ev = (s.events || []).slice(0, 5);

  return (
    <section style={{background:"#111522",border:"1px solid #242b3d",borderRadius:24,padding:22,margin:"16px 0",color:"#fff"}}>
      <div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center"}}>
        <div>
          <div style={{color:"#67e8f9",fontSize:11,letterSpacing:2,fontWeight:900}}>LIVE REVENUE TRUTH</div>
          <h2 style={{margin:"6px 0 4px",fontSize:26}}>Revenue OS</h2>
          <p style={{color:"#a8b3c7",margin:0}}>Pending events are not cash. Only verified processor/webhook payments count as collected revenue.</p>
        </div>
        <Link href="/revenue-os" style={{background:"#67e8f9",color:"#031018",padding:"12px 14px",borderRadius:14,fontWeight:1000,textDecoration:"none",whiteSpace:"nowrap"}}>Open</Link>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:10,marginTop:16}}>
        <K label="Pipeline" value={`$${(m.pipeline || 0).toLocaleString()}`} />
        <K label="Pending Payments" value={`$${(m.pendingRevenue || 0).toLocaleString()}`} />
        <K label="Collected Cash" value={`$${(m.revenue || 0).toLocaleString()}`} />
        <K label="Proof Gap" value={`$${((m.pendingRevenue || 0) - (m.revenue || 0)).toLocaleString()}`} />
      </div>

      <div style={{marginTop:14,display:"grid",gap:8}}>
        {ev.map(e => (
          <div key={e.id} style={{display:"grid",gridTemplateColumns:"58px 1fr auto",gap:10,alignItems:"center",background:"#080d18",border:"1px solid #222b3d",borderRadius:16,padding:12}}>
            <strong style={{color:"#67e8f9",fontSize:12}}>{new Date(e.createdAt).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</strong>
            <div><b>{e.title}</b><p style={{color:"#a8b3c7",margin:"3px 0 0",fontSize:12}}>{e.venture}</p></div>
            <span style={{color:e.type==="payment.received" && e.verified ? "#5eead4" : "#fbbf24",fontWeight:900}}>{e.verified ? "Verified" : "Pending"}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function K({label,value}) {
  return <div style={{background:"#080d18",border:"1px solid #222b3d",borderRadius:16,padding:14}}>
    <span style={{color:"#818ca2",fontSize:12}}>{label}</span>
    <strong style={{display:"block",fontSize:23,marginTop:5}}>{value}</strong>
  </div>
}
