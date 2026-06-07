"use client";
import { useState } from "react";
import { Shell, Card, KPI } from "../../components/OS";

export default function Markets() {
  const [city,setCity]=useState("Onalaska");
  const [scan,setScan]=useState(null);

  async function run(e) {
    e.preventDefault();
    const r = await fetch("/api/markets/scan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({city})});
    setScan(await r.json());
  }

  return (
    <Shell title="Market Scanner" subtitle="Discover highest-value markets by demand, competition, ticket size, merchant density, close rate, and expected revenue per lead.">
      <form onSubmit={run} className="mt-5 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Scan City</h2>
        <input className="mt-4 w-full rounded-2xl border border-white/10 bg-black/40 p-4" value={city} onChange={e=>setCity(e.target.value)} />
        <button className="mt-4 rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Scan Markets</button>
      </form>

      {scan && <>
        <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          <KPI label="Top Market" value={scan.topMarket.category} />
          <KPI label="Score" value={scan.topMarket.score} />
          <KPI label="EV/Lead" value={`$${scan.topMarket.expectedValuePerLead}`} />
          <KPI label="Markets" value={scan.markets.length} />
        </section>

        <section className="mt-5 grid gap-4">
          {scan.markets.map(m=>(
            <Card key={m.id}>
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase text-cyan-300">{m.city} · {m.category}</p>
                  <h2 className="mt-2 text-3xl font-black">{m.recommendedVenture}</h2>
                </div>
                <b className="text-emerald-300">Score {m.score}</b>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-6">
                <KPI label="Demand" value={m.demand} />
                <KPI label="Competition" value={m.competition} />
                <KPI label="Avg Ticket" value={`$${m.avgTicket}`} />
                <KPI label="Merchants" value={m.merchantDensity} />
                <KPI label="Close Rate" value={`${m.closeRate}%`} />
                <KPI label="EV/Lead" value={`$${m.expectedValuePerLead}`} />
              </div>
              <p className="mt-4 font-bold text-emerald-300">→ {m.nextAction}</p>
            </Card>
          ))}
        </section>
      </>}
    </Shell>
  );
}
