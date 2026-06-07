"use client";
import { useState } from "react";

export default function ImportMerchants() {
  const [text,setText]=useState("Onalaska Pizza Co,Onalaska,food delivery,owner@example.com,Online ordering and delivery leads\nLa Crosse HVAC Pros,La Crosse,hvac,dispatch@example.com,Emergency HVAC leads");
  const [msg,setMsg]=useState("");

  async function run() {
    const rows=text.split("\n").map(x=>x.trim()).filter(Boolean);
    for (const row of rows) {
      const [name,city,category,contact,offer]=row.split(",");
      await fetch("/api/merchants",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,city,category,contact,offer})});
    }
    setMsg(`Imported ${rows.length} merchants.`);
  }

  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <div className="mx-auto max-w-5xl">
        <a href="/dashboard" className="text-cyan-300 font-bold">← Dashboard</a>
        <h1 className="mt-5 text-5xl font-black">Import Real Merchants</h1>
        <p className="mt-3 text-white/60">Format: name,city,category,contact,offer</p>
        <textarea className="mt-6 w-full min-h-80 rounded-3xl bg-black/40 border border-white/10 p-5" value={text} onChange={e=>setText(e.target.value)} />
        <button onClick={run} className="mt-4 rounded-2xl bg-cyan-300 text-black px-5 py-3 font-black">Import Merchants</button>
        {msg && <p className="mt-4 text-emerald-300 font-bold">{msg}</p>}
      </div>
    </main>
  );
}
