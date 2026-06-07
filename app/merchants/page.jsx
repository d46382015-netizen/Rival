"use client";
import { useEffect, useState } from "react";

export default function Merchants() {
  const [merchants, setMerchants] = useState([]);
  const [form, setForm] = useState({
    name: "Rival Partner Provider",
    city: "Onalaska",
    category: "food delivery",
    contact: "owner@example.com",
    offer: "Fast local service with online booking and lead follow-up."
  });
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await fetch("/api/merchants");
    const json = await res.json();
    setMerchants(json.merchants || []);
  }

  async function create(e) {
    e.preventDefault();
    const res = await fetch("/api/merchants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const json = await res.json();
    setMsg(json.error || "Merchant added.");
    await load();
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <div className="mx-auto max-w-6xl">
        <a href="/dashboard" className="text-cyan-300 font-bold">← Dashboard</a>
        <h1 className="mt-5 text-4xl md:text-6xl font-black">Merchant Network</h1>
        <p className="mt-3 text-white/60">Add providers that Rival can route captured demand to.</p>

        <form onSubmit={create} className="mt-8 grid md:grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-white/5 p-5">
          {["name","city","category","contact","offer"].map(k => (
            <input key={k} className="rounded-2xl bg-black/40 border border-white/10 p-4 outline-none" placeholder={k} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} />
          ))}
          <button className="rounded-2xl bg-cyan-300 text-black font-black p-4">Add Merchant</button>
          {msg && <p className="text-emerald-300 font-bold">{msg}</p>}
        </form>

        <section className="mt-8 grid md:grid-cols-2 gap-4">
          {merchants.map(m => (
            <div key={m.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex justify-between">
                <h2 className="text-2xl font-black">{m.name}</h2>
                <b className="text-cyan-300">{m.score}</b>
              </div>
              <p className="text-white/60 mt-2">{m.city} · {m.category}</p>
              <p className="mt-3">{m.offer}</p>
              <p className="mt-3 text-emerald-300 font-bold">{m.revenueModel}</p>
              <a className="inline-block mt-4 rounded-xl bg-cyan-300 px-4 py-2 text-black font-black" href={`/merchant/${m.id}`}>Open Profile</a>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
