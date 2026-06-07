const { realMetrics } = require("../../lib/real-metrics");

export default function RealDashboard(){
  const m = realMetrics();
  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href="/dashboard" className="font-black text-cyan-300">← Dashboard</a>
      <h1 className="mt-5 text-5xl font-black leading-[.9]">Real Revenue Dashboard</h1>
      <p className="mt-3 max-w-3xl text-white/60">Only verified payments with proof count here. Simulated/proof-loop revenue is quarantined.</p>

      <section className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <K label="Real Revenue" value={`$${m.realRevenue.toLocaleString()}`}/>
        <K label="Real MRR" value={`$${m.realMRR.toLocaleString()}`}/>
        <K label="Real ARR" value={`$${m.realARR.toLocaleString()}`}/>
        <K label="Real Paid Invoices" value={m.realPaidInvoices}/>
        <K label="Verified Merchants" value={m.verifiedMerchants}/>
        <K label="Real Companies" value={m.realCompanies}/>
        <K label="Outreach Queue" value={m.outreachQueued}/>
        <K label="Sandbox Revenue" value={`$${m.simulatedRevenue.toLocaleString()}`}/>
      </section>

      <section className="mt-6 rounded-[2rem] border border-emerald-300/20 bg-emerald-300/10 p-5">
        <h2 className="text-3xl font-black">Real Next Action</h2>
        <p className="mt-2 text-white/70">Find one real merchant → create invoice → collect Cash App payment → paste proof in Real Ops → Real Revenue increases.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a className="rounded-xl bg-cyan-300 px-4 py-2 font-black text-black" href="/real-ops">Real Ops</a>
          <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href="/outreach">Outreach</a>
          <a className="rounded-xl border border-white/15 px-4 py-2 font-bold" href="/real-company">Create Real Company</a>
        </div>
      </section>
    </main>
  )
}
function K({label,value}){return <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">{label}</p><p className="mt-2 text-2xl font-black">{value}</p></div>}
