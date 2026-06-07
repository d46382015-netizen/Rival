function adminKey() {
  return process.env.RIVAL_ADMIN_KEY || "dev-admin";
}
function isAdmin(req) {
  const url = new URL(req.url);
  return url.searchParams.get("key") === adminKey() || req.headers.get("x-rival-admin-key") === adminKey();
}
function requireAdmin(req) {
  if (!isAdmin(req)) throw new Error("Unauthorized. Add ?key=dev-admin or set RIVAL_ADMIN_KEY.");
}
module.exports = { adminKey, isAdmin, requireAdmin };
