const { updateVentureFactoryStates } = require("../../../lib/store");

export async function GET() {
  return Response.json({ ventures: updateVentureFactoryStates() });
}
