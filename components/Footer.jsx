const { RIVAL_CONFIG } = require("../lib/config");

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 py-6 text-sm text-white/45">
      <p>{RIVAL_CONFIG.product} — {RIVAL_CONFIG.positioning}</p>
      <p>{RIVAL_CONFIG.copyright}. Creator & Architect: {RIVAL_CONFIG.creator}.</p>
    </footer>
  );
}
