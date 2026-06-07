const { getIntegrations } = require("../../lib/integrations");

export default function Integrations(){
  const integrations = getIntegrations();
  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href="/dashboard" className="font-black text-cyan-300">← Dashboard</a>
      <h1 className="mt-5 text-5xl font-black">Approved API Integrations</h1>
      <p className="mt-3 max-w-3xl text-white/60">Real APIs are disabled until env keys are configured and approved use is respected. This does not interfere with the original portfolio autopilot.</p>
      <section className="mt-6 grid gap-4">
        {integrations.map(i=>(
          <div key={i.id} className="rounded-[2rem] border border-white/10 bg-white/5 p-5">
            <p className="text-xs font-black uppercase text-cyan-300">{i.type} · {i.active ? "active" : i.configured ? "configured" : "not configured"}</p>
            <h2 className="mt-2 text-3xl font-black">{i.name}</h2>
            <p className="mt-2 text-white/60">{i.approvedUse}</p>
            <p className="mt-3 text-sm text-white/45">Env: {(i.envRequired||[]).join(", ") || "none"}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
