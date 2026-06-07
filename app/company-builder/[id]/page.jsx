const { getBuiltCompany } = require("../../../lib/company-builder");

export default async function BuiltCompanyPage({params}){
  const {id}=await params;
  const data=getBuiltCompany(id);
  if(!data) return <main className="p-6">Company not found.</main>;
  const c=data.company;
  return <main className="min-h-screen bg-[#050816] p-5 text-white">
    <a href="/company-builder" className="font-black text-cyan-300">← Company Builder</a>
    <h1 className="mt-5 text-5xl font-black leading-[.9]">{c.name}</h1>
    <p className="mt-3 text-white/60">{c.customer}</p>

    <section className="mt-6 grid gap-3 md:grid-cols-3">
      <K label="Type" value={c.type}/>
      <K label="Status" value={c.status}/>
      <K label="Pricing" value={c.pricing}/>
    </section>

    <section className="mt-6 rounded-[2rem] border border-white/10 bg-white/5 p-5">
      <h2 className="text-3xl font-black">Business Model</h2>
      <p className="mt-3"><b>Problem:</b> {c.problem}</p>
      <p className="mt-2"><b>Offer:</b> {c.offer}</p>
      <p className="mt-2"><b>Real Gate:</b> {c.realGate}</p>
    </section>

    <section className="mt-6 grid gap-4 md:grid-cols-2">
      {data.modules.map(m=><div key={m.id} id={m.key} className="rounded-[2rem] border border-white/10 bg-white/5 p-5">
        <p className="text-xs font-black uppercase text-cyan-300">{m.status}</p>
        <h2 className="mt-2 text-2xl font-black">{m.name}</h2>
        <p className="mt-2 text-white/50">API: {m.api}</p>
        <p className="mt-1 text-white/50">Storage: {m.storage}</p>
        <ul className="mt-3 list-disc pl-5 text-sm text-white/60">{m.validation.map(v=><li key={v}>{v}</li>)}</ul>
      </div>)}
    </section>
  </main>
}
function K({label,value}){return <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">{label}</p><p className="mt-2 text-xl font-black">{value}</p></div>}
