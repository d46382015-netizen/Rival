import { Shell, Card, KPI } from "../../components/OS";

async function getData(){ return fetch("http://localhost:3000/api/marketplace",{cache:"no-store"}).then(r=>r.json()); }

export default async function Marketplace(){
  const data = await getData();
  const listings = data.listings || [];
  return (
    <Shell title="Rival Marketplace" subtitle="Sell or retain companies, websites, lead networks, datasets, automations, access passes, and operating playbooks.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Listings" value={listings.length}/>
        <KPI label="Asking Value" value={`$${listings.reduce((a,l)=>a+(l.askingPrice||0),0).toLocaleString()}`}/>
        <KPI label="Businesses" value={listings.filter(l=>l.type==="business").length}/>
        <KPI label="Status" value="Build"/>
      </section>
      <section className="mt-5 grid gap-4">
        {listings.map(l=>(
          <Card key={l.id}>
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase text-cyan-300">{l.type} · {l.status}</p>
                <h2 className="mt-2 text-3xl font-black">{l.title}</h2>
                <p className="mt-2 text-white/60">{l.description}</p>
              </div>
              <b className="text-emerald-300">${l.askingPrice.toLocaleString()}</b>
            </div>
          </Card>
        ))}
      </section>
    </Shell>
  )
}
