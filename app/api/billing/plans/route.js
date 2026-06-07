export async function GET() {
  return Response.json({
    plans: [
      { id: "starter", name: "Starter", price: 99, features: ["Lead dashboard", "Merchant profile", "Basic routing"] },
      { id: "growth", name: "Growth", price: 299, features: ["SEO pages", "Priority routing", "CSV exports", "Outcome tracking"] },
      { id: "market", name: "Market Dominator", price: 999, features: ["Category exclusivity", "Expansion pages", "Runtime intelligence"] }
    ]
  });
}
