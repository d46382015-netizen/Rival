const { listExecutions } = require("../../lib/product-executor");

export default function ProductExecutor(){
  const data = listExecutions();
  return (
    <main className="min-h-screen bg-[#050816] p-5 text-white">
      <a href="/dashboard" className="font-black text-cyan-300">← Dashboard</a>
      <h1 className="mt-5 text-5xl font-black leading-[.9]">Product Module Executor</h1>
      <p className="mt-3 max-w-3xl text-white/60">Turns generated company modules into real routes, APIs, storage writes, execution history, and proof logs.</p>

      <section className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <K label="Built Companies" value={data.companies.length}/>
        <K label="Modules" value={data.modules.length}/>
        <K label="Executions" value={data.executions.length}/>
        <K label="Real Gate" value="Proof Required"/>
      </section>

      <section className="mt-6 grid gap-4">
        {data.companies.map(c => (
          <div key={c.id} className="rounded-[2rem] border border-white/10 bg-white/5 p-5">
            <p className="text-xs font-black uppercase text-cyan-300">{c.type} · {c.status}</p>
            <h2 className="mt-2 text-3xl font-black">{c.name}</h2>
            <p className="mt-2 text-white/60">{c.offer}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {data.modules.filter(m=>m.companyId===c.id).map(m=>(
                <a key={m.id} href={`/product/${c.id}/${m.key}`} className="rounded-xl border border-white/15 px-4 py-2 font-bold hover:bg-cyan-300 hover:text-black">
                  {m.name}
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}
function K({label,value}){return <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">{label}</p><p className="mt-2 text-2xl font-black">{value}</p></div>}
