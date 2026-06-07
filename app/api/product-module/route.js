const { listExecutions } = require("../../../lib/product-executor");
export async function GET(){ return Response.json(listExecutions()); }
