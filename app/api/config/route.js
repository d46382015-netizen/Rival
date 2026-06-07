const { RIVAL_CONFIG } = require("../../../lib/config");
export async function GET() { return Response.json(RIVAL_CONFIG); }
