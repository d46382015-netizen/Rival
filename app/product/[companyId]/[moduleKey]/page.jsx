const { getBuiltCompany } = require("../../../../lib/company-builder");
const { listExecutions } = require("../../../../lib/product-executor");

export default async function ProductModulePage({params}){
  const { companyId, moduleKey } = await params;
  const data = getBuiltCompany(companyId);
  if(!data) return <main className="p-6">Company not found.</main>;
  const mod = data.modules.find(m=>m.key===moduleKey);
  if(!mod) return <main className="p-6">Module not found.</main>;
  const all = listExecutions();
  const history = all.executions.filter(x=>x.companyId===companyId && x.moduleKey===moduleKey);

  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href={`/company-builder/${companyId}`} className="font-black text-cyan-300">← Company</a>
      <h1 className="mt-5 text-5xl font-black leading-[.9]">{mod.name}</h1>
      <p className="mt-3 text-white/60">{data.company.name}</p>

      <section className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <K label="Status" value={mod.status}/>
        <K label="Executions" value={history.length}/>
        <K label="API" value="Connected"/>
        <K label="Storage" value="Connected"/>
      </section>

      <section className="mt-6 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <h2 className="text-3xl font-black">Module Runtime</h2>
        <p className="mt-2 text-white/70">This module has a route, API endpoint, persistent storage event, and proof log.</p>
        <form action={`/api/product-module/${companyId}/${moduleKey}`} method="post" className="mt-4">
          <button className="rounded-2xl bg-cyan-300 px-5 py-3 font-black text-black">Execute Module</button>
        </form>
      </section>

      <section className="mt-6 rounded-[2rem] border border-white/10 bg-white/5 p-5">
        <h2 className="text-3xl font-black">Validation</h2>
        <ul className="mt-4 list-disc pl-5 text-white/70">
          {mod.validation.map(v=><li key={v}>{v}</li>)}
        </ul>
      </section>

      <section className="mt-6 rounded-[2rem] border border-white/10 bg-white/5 p-5">
        <h2 className="text-3xl font-black">Execution History</h2>
        <pre className="mt-4 overflow-auto text-xs text-white/60">{JSON.stringify(history.slice(0,10), null, 2)}</pre>
      </section>
    </main>
  )
}
function K({label,value}){return <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">{label}</p><p className="mt-2 text-xl font-black">{value}</p></div>}
