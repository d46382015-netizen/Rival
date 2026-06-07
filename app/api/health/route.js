export async function GET() {
  return Response.json({ ok: true, service: "Rival.io AVOS", at: new Date().toISOString() });
}
