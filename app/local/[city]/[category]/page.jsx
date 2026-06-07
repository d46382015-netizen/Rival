const { readDB } = require("../../../../lib/store");
const { titleCase, categories } = require("../../../../lib/seo");
import LeadForm from "../../../../components/LeadForm";

export async function generateMetadata({ params }) {
  const { city, category } = await params;
  const c = titleCase(city);
  const cat = titleCase(category);
  return {
    title: `${cat} in ${c} | Rival.io`,
    description: `Find and compare ${cat.toLowerCase()} providers in ${c}. Rival matches local demand with trusted businesses.`
  };
}

export default async function LocalPage({ params }) {
  const { city, category } = await params;
  const c = titleCase(city);
  const cat = titleCase(category);
  const db = readDB();
  const venture = db.ventures[0];

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="mx-auto max-w-5xl px-5 py-10">
        <p className="font-black text-cyan-700">Rival Local Commerce</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-black tracking-tight">{cat} in {c}</h1>
        <p className="mt-5 text-xl text-slate-600 max-w-3xl">Compare local providers, request help, and get matched with businesses that can serve you now.</p>

        <div className="mt-8 rounded-3xl bg-slate-950 text-white p-6">
          <h2 className="text-3xl font-black">Get Matched</h2>
          <p className="mt-2 text-white/70">Tell Rival what you need. We route your request to the right business category and track conversion value.</p>
          <LeadForm city={c} category={cat} />
        </div>

        <section className="grid md:grid-cols-3 gap-4 mt-10">
          <Card title="Intent Captured" text={`${cat} near me in ${c}`} />
          <Card title="Business Model" text="Lead commission, subscription, booking, CRM, and merchant tools." />
          <Card title="Next Layer" text="Add providers, reviews, deals, booking, SMS follow-up, and analytics." />
        </section>

        <section className="mt-10">
          <h2 className="text-3xl font-black">Related Local Searches</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.filter(x => x !== category).slice(0, 7).map(x => (
              <a key={x} href={`/local/${city}/${x}`} className="rounded-full border px-4 py-2 font-bold">{titleCase(x)}</a>
            ))}
          </div>
        </section>

        {venture && (
          <section className="mt-10 rounded-3xl border p-5">
            <h2 className="text-2xl font-black">Powered by {venture.name}</h2>
            <p className="mt-2 text-slate-600">{venture.model.offer}</p>
          </section>
        )}
      </section>
    </main>
  );
}

function Card({ title, text }) {
  return <div className="rounded-3xl border p-5"><h3 className="font-black text-xl">{title}</h3><p className="mt-2 text-slate-600">{text}</p></div>;
}
