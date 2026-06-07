import { Shell, Card, KPI } from "../../components/OS";

async function getData() {
  const r = await fetch("http://localhost:3000/api/venture-factory", { cache:"no-store" });
  return r.json();
}

export default async function VentureFactory() {
  const data = await getData();
  const ventures = data.ventures || [];
  return (
    <Shell title="Venture Factory" subtitle="Every venture moves through Discover → Validate → Build → Launch → Route → Monetize → Scale → Clone → Acquire.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Ventures" value={ventures.length} />
        <KPI label="Monetize" value={ventures.filter(v=>v.factoryStage==="monetize").length} />
        <KPI label="Clone" value={ventures.filter(v=>v.factoryStage==="clone").length} />
        <KPI label="Avg Stage" value={Math.round(ventures.reduce((a,v)=>a+(v.stageIndex||0),0)/Math.max(1,ventures.length))} />
      </section>
      <section className="mt-5 grid gap-4">
        {ventures.map(v=><Card key={v.id}><h2 className="text-2xl font-black">{v.name}</h2><p className="mt-2 text-cyan-300 font-bold">Stage: {v.factoryStage}</p><div className="mt-4 flex flex-wrap gap-2">{v.stages.map(s=><span key={s} className={`rounded-full px-3 py-2 text-xs font-black ${s===v.factoryStage?"bg-cyan-300 text-black":"bg-white/10"}`}>{s}</span>)}</div></Card>)}
      </section>
    </Shell>
  );
}
