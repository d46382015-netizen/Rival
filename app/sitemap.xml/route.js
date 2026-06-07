const { readDB } = require("../../lib/store");
const { buildSeoPages } = require("../../lib/seo");

export async function GET() {
  const db = readDB();
  const base = "http://localhost:3000";
  const seoPages = buildSeoPages(db.ventures?.[0]);
  const merchantPages = (db.merchants || []).map(m => `/merchant/${m.id}`);
  const staticPages = ["/", "/dashboard", "/chat", "/seo", "/leads", "/merchants", "/runtime", "/outcomes"];

  const urls = [...staticPages, ...seoPages.map(p => p.url), ...merchantPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${base}${u}</loc><changefreq>daily</changefreq><priority>0.8</priority></url>`).join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" }
  });
}
