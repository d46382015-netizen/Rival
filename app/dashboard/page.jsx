import RevenueOSWidget from "../../components/RevenueOSWidget";
const { readDB, getRuntime } = require("../../lib/store");

export default async function Dashboard() {
  const db = readDB();
  const runtime = getRuntime();
  const ventures = db.ventures || [];
  const assets = db.assets || [];
  const leads = db.leads || [];
  const merchants = db.merchants || [];
  const outcomes = db.outcomes || [];
  const value = db.metrics?.totalOpportunityValue || 0;
  const revenue = db.metrics?.realRevenue || 0;
  const companyRevenue = db.metrics?.expectedCompanyRevenue || 0;
  const paidInvoices = (db.invoices || []).filter(i => i.status === "paid").length;
  const mrr = db.metrics?.realMRR || 0;
  const score = Math.min(99, Math.round(
    35 +
    ventures.length * 6 +
    assets.length * 5 +
    leads.length * 3 +
    merchants.length * 4 +
    outcomes.filter(o => o.status === "won").length * 8
  ));

  return (
    <main className="min-h-screen w-full bg-[#050816] text-white">
      <section className="mx-auto w-full max-w-7xl px-4 py-5">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5 shadow-2xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan-300">Rival.io AVOS</p>
          <div className="mt-3 grid gap-4 lg:grid-cols-[1.3fr_.7fr]">
            <div>
              <h1 className="text-4xl font-black leading-[0.9] md:text-7xl">Dakota's Venture OS</h1>
              <p className="mt-4 max-w-2xl text-white/65">
                Real merchant → real invoice → verified payment → learning → expansion.
              </p>
            </div>
            <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5">
              <p className="text-white/60">Future Value Score</p>
              <p className="mt-2 text-7xl font-black text-cyan-300">{score}</p>
              <p className="mt-2 text-sm text-white/60">Next: {runtime.recommendations?.[0] || "Keep expanding what works."}</p>
            </div>
          </div>

          <nav className="mt-6 flex gap-2 overflow-x-auto pb-2">
            {[
              ["/integrations","Integrations"],["/compliance","Compliance"],["/company-builder","Company Builder"],["/product-executor","Product Executor"],["/real-dashboard","Real Dashboard"],["/real-company","Real Company"],["/real-ops","Real Ops"],["/autonomous-command","Autonomous Command"],["/outreach","Outreach"],["/close-kit","Close Kit"],["/portfolio-runner","Autopilot Runner"],["/company-os","Company OS"],["/twin-executive","Twin Executive"],["/operator-daily","Daily Operator"],["/commissions","Commissions"],["/opportunity-graph","Opportunity Graph"],["/allocation","Allocation"],["/capital","Deploy"],["/payment-methods","Payment Methods"],["/payment-methods","Payment Methods"],["/payment-methods","Payment Methods"],["/merchant-portal","Get Paid"],["/crm","CRM"],["/portfolio","Portfolio"],["/clone","Clone"],["/markets","Markets"],["/evidence","Evidence"],["/revenue-map","Revenue Map"],["/twin-decisions","Twin"],["/venture-factory","Factory"],["/factory","Enterprise"],["/chat","New Venture"],["/autopilot","Autopilot"],["/assets","Assets"],["/seo","Markets"],["/leads","Leads"],
              ["/merchants","Merchants"],["/routes","Routes"],["/pipeline","Revenue"],["/runtime","Runtime"],
              ["/plans","Plans"],["/admin","Admin"]
            ].map(([href,label], i) => (
              <a key={`${href}-${label}-${i}`} href={href} className="shrink-0 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm font-black hover:bg-cyan-300 hover:text-black">{label}</a>
            ))}
          </nav>
        </div>

        <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          <K label="Assets Operating" value={assets.length + ventures.length} />
          <K label="Leads Captured" value={leads.length} />
          <K label="Merchants" value={merchants.length} />
          <K label="Real Revenue" value={`$${revenue.toLocaleString()}`} />
          <K label="Paid Invoices" value={paidInvoices} />
          <K label="Company EV" value={`$${companyRevenue.toLocaleString()}`} />
          <K label="Real MRR" value={`$${mrr.toLocaleString()}`} />
          <K label="Pipeline" value={`$${value.toLocaleString()}`} />
          <K label="Markets" value="48" />
          <K label="Win Rate" value={`${db.metrics?.winRate || 0}%`} />
        </section>
<RevenueOSWidget />


        <section className="mt-5 grid gap-5 lg:grid-cols-[.95fr_1.05fr]">
          <Panel title="Twin Command">
            <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5">
              <p className="text-sm font-black uppercase text-cyan-300">Current Focus</p>
              <h2 className="mt-2 text-3xl font-black">Local Commerce Acquisition Engine</h2>
              <p className="mt-3 text-white/65">
                Highest leverage action: add real merchants, route captured demand, record outcomes, then clone winning pages.
              </p>
              <div className="mt-5 flex flex-wrap gap-2"><a href="/import-merchants" className="inline-block rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Add Real Merchants</a><a href="/merchant-portal" className="inline-block rounded-2xl border border-white/15 px-5 py-3 font-black">Create Invoice</a><a href="/company-factory" className="inline-block rounded-2xl border border-white/15 px-5 py-3 font-black">Company Factory</a></div>
            </div>
          </Panel>

          <Panel title="Mission Center">
            <Mission name="Acquire 5 merchants" current={merchants.length} target={5} />
            <Mission name="Capture 10 leads" current={leads.length} target={10} />
            <Mission name="Launch 10 revenue assets" current={assets.length} target={10} />
            <Mission name="Close first $1,000" current={revenue} target={1000} money />
          </Panel>
        </section>

        <section className="mt-5 grid gap-5 lg:grid-cols-2">
          <Panel title="Operating Ventures">
            {ventures.map(v => (
              <div key={v.id} className="mb-3 rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black">{v.name}</h3>
                    <p className="mt-2 text-sm text-white/60">{v.model.offer}</p>
                  </div>
                  <b className="text-cyan-300">{v.score}</b>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a className="rounded-xl bg-cyan-300 px-3 py-2 text-sm font-black text-black" href={`/launch/${v.id}`}>Launch Page</a>
                  <a className="rounded-xl border border-white/15 px-3 py-2 text-sm font-bold" href="/seo">SEO Network</a>
                  <a className="rounded-xl border border-white/15 px-3 py-2 text-sm font-bold" href="/routes">Route Leads</a>
                </div>
              </div>
            ))}
            {!ventures.length && <Empty text="Create your first venture." />}
          </Panel>

          <Panel title="Next Best Actions">
            {(runtime.recommendations || []).map((r,i) => (
              <p key={i} className="mb-3 rounded-2xl bg-black/30 p-4 font-bold text-emerald-300">→ {r}</p>
            ))}
            {!runtime.recommendations?.length && <Empty text="System is ready. Add more real-world inputs." />}
          </Panel>
        </section>
      </section>
    </main>
  );
}

function K({ label, value }) {
  return <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">{label}</p><p className="mt-2 text-2xl font-black md:text-3xl">{value}</p></div>;
}
function Panel({ title, children }) {
  return <div className="rounded-[2rem] border border-white/10 bg-black/25 p-5"><h2 className="mb-4 text-2xl font-black">{title}</h2>{children}</div>;
}
function Mission({ name, current, target, money }) {
  const pct = Math.min(100, Math.round((current / target) * 100));
  return <div className="mb-4"><div className="flex justify-between text-sm font-bold"><span>{name}</span><span>{money ? `$${current}` : current}/{money ? `$${target}` : target}</span></div><div className="mt-2 h-3 rounded-full bg-white/10"><div className="h-3 rounded-full bg-cyan-300" style={{width:`${pct}%`}} /></div></div>;
}
function Empty({ text }) {
  return <p className="text-white/50">{text}</p>;
}
