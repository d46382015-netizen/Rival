"use client";
import { useState } from "react";

export default function OutcomeButtons({ leadId }) {
  const [msg, setMsg] = useState("");
  const [revenue, setRevenue] = useState("250");

  async function submit(status) {
    const res = await fetch("/api/outcomes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ leadId, status, revenue: Number(revenue), note: `Marked ${status} from lead dashboard` })
    });
    const json = await res.json();
    setMsg(json.error || `Outcome saved: ${status}`);
    setTimeout(() => location.reload(), 600);
  }

  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-3">
      <input className="w-full rounded-xl bg-black/40 border border-white/10 p-3 outline-none" value={revenue} onChange={e=>setRevenue(e.target.value)} placeholder="Revenue" />
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={()=>submit("won")} className="rounded-xl bg-emerald-300 px-4 py-2 text-black font-black">Won</button>
        <button onClick={()=>submit("lost")} className="rounded-xl bg-red-300 px-4 py-2 text-black font-black">Lost</button>
        <button onClick={()=>submit("pending")} className="rounded-xl bg-white/10 px-4 py-2 font-black">Pending</button>
      </div>
      {msg && <p className="mt-2 text-cyan-300 font-bold">{msg}</p>}
    </div>
  );
}
