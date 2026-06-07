import assert from "assert";
import { seedEvents, addEvent, metrics, revenuePipeline } from "../lib/live-ops.mjs";

const before = seedEvents().length;
const evt = addEvent({ type: "payment.received", title: "Payment Received", venture: "Verification", value: 299 });
const m = metrics();
const p = revenuePipeline();

assert(evt.id);
assert(seedEvents().length >= before);
assert(Array.isArray(p) && p.length === 6);
assert(typeof m.revenue === "number");

console.log("live-ops verification passed", { events: seedEvents().length, revenue: m.revenue, pipeline: p.map(x => x.label).join(" -> ") });
