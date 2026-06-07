const { readDB } = require("../../lib/store");

export default function AutonomousCommand() {
  const db = readDB();
  const runs = db.autonomousCommandRuns || [];
  const queue = db.outreachQueue || [];
  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href="/dashboard" className="font-black text-cyan-300">← Dashboard</a>
      <h1 className="mt-5 text-5xl font-black">Autonomous Command</h1>
      <p className="mt-3 text-white/60">Runs portfolio autopilot and creates approved Gmail/manual outreach drafts.</p>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <K label="Revenue" value={`$${(db.metrics?.closedRevenue||0).toLocaleString()}`} />
        <K label="MRR" value={`$${(db.metrics?.mrr||0).toLocaleString()}`} />
        <K label="Outreach Queue" value={queue.length} />
        <K label="Runs" value={runs.length} />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="/outreach" className="rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Open Outreach Queue</a>
        <a href="/portfolio-runner" className="rounded-2xl border border-white/15 px-5 py-3 font-black">Portfolio Runner</a>
      </div>
    </main>
  );
}
function K({label,value}){return <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">{label}</p><p className="mt-2 text-2xl font-black">{value}</p></div>}
