import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-white px-5 py-8">
      <section className="mx-auto max-w-6xl">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl">
          <p className="text-sm text-cyan-300 font-semibold">Rival.io AVOS</p>
          <h1 className="mt-4 text-4xl md:text-7xl font-black tracking-tight">
            Build the business, not just the app.
          </h1>
          <p className="mt-5 max-w-2xl text-white/70 text-lg">
            Autonomous Venture Operating System: idea → venture → assets → opportunities → measurable growth loop.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="rounded-2xl bg-cyan-300 px-5 py-3 font-bold text-black" href="/dashboard">Open Dashboard</Link>
            <Link className="rounded-2xl border border-white/15 px-5 py-3 font-bold" href="/chat">Build Venture</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
