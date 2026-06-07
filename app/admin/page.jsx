export default function Admin() {
  return (
    <main className="min-h-screen bg-[#050816] text-white p-4">
      <div className="mx-auto max-w-5xl">
        <a href="/dashboard" className="text-cyan-300 font-bold">← Dashboard</a>
        <h1 className="mt-5 text-5xl font-black">Admin Launch Checklist</h1>
        <div className="mt-8 grid gap-4">
          {[
            "Set RIVAL_ADMIN_KEY before public deployment.",
            "Add 3 merchants per city/category.",
            "Submit test leads from SEO pages.",
            "Match leads to merchants.",
            "Record won/lost outcomes.",
            "Export leads weekly.",
            "Clone winning pages and categories.",
            "Replace local JSON with PostgreSQL before scale."
          ].map(x => <p key={x} className="rounded-2xl bg-white/5 border border-white/10 p-4 text-emerald-300 font-bold">→ {x}</p>)}
        </div>
      </div>
    </main>
  );
}
