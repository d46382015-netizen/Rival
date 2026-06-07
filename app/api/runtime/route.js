const { getRuntime } = require("../../../lib/store");

export async function GET() {
  return Response.json(getRuntime());
}
