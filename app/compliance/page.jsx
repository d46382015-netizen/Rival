const { complianceState } = require("../../lib/compliance");

export default function Compliance(){
  const state = complianceState();
  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href="/dashboard" className="font-black text-cyan-300">← Dashboard</a>
      <h1 className="mt-5 text-5xl font-black">Compliance Center</h1>
      <p className="mt-3 text-white/60">Controls for outreach, approvals, opt-outs, proof, and real revenue.</p>
      <section className="mt-6 rounded-[2rem] border border-white/10 bg-white/5 p-5">
        <h2 className="text-3xl font-black">Rules</h2>
        <ul className="mt-4 list-disc pl-5 text-white/70">
          {state.rules.map(r=><li key={r}>{r}</li>)}
        </ul>
      </section>
      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <Box title="Approvals" items={state.approvals}/>
        <Box title="Opt Outs" items={state.optOuts}/>
      </section>
    </main>
  )
}
function Box({title,items}){return <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5"><h2 className="text-2xl font-black">{title}</h2><pre className="mt-3 overflow-auto text-xs text-white/60">{JSON.stringify(items,null,2)}</pre></div>}
