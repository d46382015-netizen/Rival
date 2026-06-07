export function Shell({ title, subtitle, children }) {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <section className="mx-auto w-full max-w-7xl px-4 py-5">
        <a href="/dashboard" className="text-sm font-black text-cyan-300">← Dashboard</a>
        <div className="mt-4 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan-300">Rival.io AVOS</p>
          <h1 className="mt-3 text-4xl font-black leading-[.9] md:text-7xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-3xl text-white/60">{subtitle}</p>}
          <nav className="mt-6 flex gap-2 overflow-x-auto pb-2">
            {[
              ["/dashboard","Home"],["/chat","New Venture"],["/assets","Assets"],["/seo","Markets"],["/leads","Leads"],
              ["/merchants","Merchants"],["/routes","Routes"],["/pipeline","Revenue"],["/runtime","Runtime"],["/plans","Plans"]
            ].map(([href,label]) => (
              <a key={href} href={href} className="shrink-0 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm font-black hover:bg-cyan-300 hover:text-black">{label}</a>
            ))}
          </nav>
        </div>
        {children}
      </section>
    </main>
  );
}

export function Card({ children }) {
  return <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5">{children}</div>;
}

export function KPI({ label, value }) {
  return <div className="rounded-3xl border border-white/10 bg-white/5 p-4"><p className="text-xs text-white/45">{label}</p><p className="mt-2 text-2xl font-black md:text-3xl">{value}</p></div>;
}
