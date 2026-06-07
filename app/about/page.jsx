const { RIVAL_CONFIG } = require("../../lib/config");
export default function About(){
  return <main className="min-h-screen bg-[#050816] text-white p-6"><section className="mx-auto max-w-4xl"><h1 className="text-5xl font-black">Rival.io</h1><p className="mt-4 text-white/60">{RIVAL_CONFIG.positioning}</p><p className="mt-8 text-xl">{RIVAL_CONFIG.copyright}. Creator & Architect: {RIVAL_CONFIG.creator}.</p></section></main>
}
