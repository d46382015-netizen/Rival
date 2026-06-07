const cities = ["Onalaska", "La Crosse", "Winona", "Rochester", "Holmen", "Sparta"];
const categories = ["food-delivery", "home-services", "restaurants", "plumbers", "electricians", "roofing", "hvac", "auto-repair"];

function titleCase(s) {
  return String(s).replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

function buildSeoPages(venture) {
  const pages = [];
  for (const city of cities) {
    for (const category of categories) {
      pages.push({
        id: `${city.toLowerCase().replace(/\s+/g, "-")}-${category}`,
        city,
        category,
        title: `${titleCase(category)} in ${city}`,
        intent: `${category.replace(/-/g, " ")} near me ${city}`,
        url: `/local/${city.toLowerCase().replace(/\s+/g, "-")}/${category}`,
        score: Math.min(98, (venture?.score || 70) + (category.includes("food") ? 4 : 0)),
        cta: `Get matched with the best ${titleCase(category)} providers in ${city}.`
      });
    }
  }
  return pages;
}

module.exports = { cities, categories, titleCase, buildSeoPages };
