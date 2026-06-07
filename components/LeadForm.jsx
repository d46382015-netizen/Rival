"use client";
import { useState } from "react";

export default function LeadForm({ city, category }) {
  const [form, setForm] = useState({ name: "", contact: "", need: "" });
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, city, category })
    });
    const json = await res.json();
    setResult(json);
    setBusy(false);
    if (json.lead) setForm({ name: "", contact: "", need: "" });
  }

  return (
    <form onSubmit={submit} className="mt-5 grid gap-3">
      <input required className="rounded-2xl p-4 text-black" placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
      <input required className="rounded-2xl p-4 text-black" placeholder="Phone or email" value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} />
      <textarea required className="rounded-2xl p-4 text-black" placeholder={`What do you need for ${category.toLowerCase()} in ${city}?`} value={form.need} onChange={e=>setForm({...form,need:e.target.value})} />
      <button disabled={busy} className="rounded-2xl bg-cyan-300 text-black px-5 py-4 font-black disabled:opacity-50">
        {busy ? "Saving Lead..." : "Request Match"}
      </button>
      {result?.lead && <p className="text-emerald-300 font-bold">Lead captured. Pipeline value: ${result.lead.estimatedValue}</p>}
      {result?.error && <p className="text-red-300 font-bold">{result.error}</p>}
    </form>
  );
}
