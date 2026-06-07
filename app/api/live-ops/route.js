import { NextResponse } from "next/server";
import { seedEvents, addEvent, metrics } from "../../../lib/live-ops.mjs";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ ok: true, metrics: metrics(), events: seedEvents().slice(0, 50) });
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  return NextResponse.json({ ok: true, event: addEvent(body), metrics: metrics(), events: seedEvents().slice(0, 50) });
}
