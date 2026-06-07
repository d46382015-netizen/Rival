"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const S = {
  page:{minHeight:"100vh",background:"#050814",color:"#fff",padding:18,fontFamily:"Inter,system-ui,Arial"},
  hero:{background:"#111522",border:"1px solid #252c3e",borderRadius:24,padding:22,boxShadow:"0 20px 60px rgba(0,0,0,.25)"},
  a:{color:"#67e8f9",textDecoration:"none",fontWeight:900},
  kicker:{marginTop:18,color:"#67e8f9",fontSize:11,letterSpacing:3,fontWeight:900},
  h1:{fontSize:48,lineHeight:.92,margin:"8px 0 12px"},
  p:{color:"#a8b3c7"},
  actions:{display:"flex",gap:10,flexWrap:"wrap",marginTop:18},
  btn:{background:"#67e8f9",color:"#031018",border:0,borderRadius:14,padding:"13px 16px",fontWeight:1000},
  events:{display:"grid",gap:12,marginTop:16},
  card:{background:"#111522",border:"1px solid #252c3e",borderRadius:22,padding:18},
  time:{color:"#67e8f9",fontWeight:900,fontSize:12},
  h2:{margin:"7px 0",fontSize:23},
  strong:{color:"#5eead4",fontSize:22}
};

export default function LiveOps() {
  const [data, setData] = useState({ events: [], metrics: {} });

  async function load() {
    const res = await fetch("/api/live-ops", { cache: "no-store" });
    const json = await res.json();
    setData(json);
  }

  async function record(type, title, value) {
    await fetch("/api/live-ops", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type, title, venture: "Dakota Venture OS", value, status: "verified" })
    });
    await load();
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <main style={S.page}>
      <section style={S.hero}>
        <Link href="/dashboard" style={S.a}>← Dashboard</Link>
        <div style={S.kicker}>RIVAL.IO AVOS</div>
        <h1 style={S.h1}>Live Operations</h1>
        <p style={S.p}>Every real action becomes an event. Events become metrics. Metrics become decisions.</p>
        <div style={S.actions}>
          <button style={S.btn} onClick={() => record("lead.captured", "Lead Captured", 299)}>Record Lead</button>
          <button style={S.btn} onClick={() => record("merchant.added", "Merchant Added", 299)}>Add Merchant</button>
          <button style={S.btn} onClick={() => record("payment.received", "Payment Received", 299)}>Record Payment</button>
        </div>
      </section>

      <section style={S.events}>
        {data.events.map(e => (
          <article key={e.id} style={S.card}>
            <time style={S.time}>{new Date(e.createdAt).toLocaleString()}</time>
            <h2 style={S.h2}>{e.title}</h2>
            <p style={S.p}>{e.type} · {e.venture}</p>
            <strong style={S.strong}>{e.value ? `$${Number(e.value).toLocaleString()}` : e.status}</strong>
          </article>
        ))}
      </section>
    </main>
  );
}
