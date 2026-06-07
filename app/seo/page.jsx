const { readDB } = require("../../lib/store");
const { buildSeoPages } = require("../../lib/seo");
import { Shell, Card, KPI } from "../../components/OS";

export default async function SEOIndex() {
  const db = readDB();
  const pages = buildSeoPages(db.ventures?.[0]);

  return (
    <Shell title="Market Acquisition Network" subtitle="Generated local commercial-intent pages designed to capture demand before competitors do.">
      <section className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="SEO Pages" value={pages.length} />
        <KPI label="Cities" value={new Set(pages.map(p=>p.city)).size} />
        <KPI label="Categories" value={new Set(pages.map(p=>p.category)).size} />
        <KPI label="Avg Intent Score" value={Math.round(pages.reduce((a,p)=>a+p.score,0)/pages.length)} />
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-3">
        {pages.map(p => (
          <Card key={p.id}>
            <div className="flex justify-between gap-3">
              <h2 className="text-xl font-black">{p.title}</h2>
              <b className="text-cyan-300">{p.score}</b>
            </div>
            <p className="mt-2 text-white/50">{p.intent}</p>
            <a href={p.url} className="mt-4 inline-block rounded-xl bg-cyan-300 px-4 py-2 font-black text-black">Open Page</a>
          </Card>
        ))}
      </section>
    </Shell>
  );
}
