import { NextResponse } from "next/server";
import { metrics, revenuePipeline, seedEvents } from "../../../lib/live-ops.mjs";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ ok: true, metrics: metrics(), pipeline: revenuePipeline(), events: seedEvents().slice(0, 25) });
}
