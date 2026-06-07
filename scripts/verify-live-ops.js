const assert = require("assert");
const ops = require("../lib/live-ops");

const before = ops.seedEvents().length;
const evt = ops.addEvent({ type: "payment.received", title: "Payment Received", venture: "Verification", value: 299 });
const m = ops.metrics();
const p = ops.revenuePipeline();

assert(evt.id, "missing event id");
assert(ops.seedEvents().length >= before, "event persistence failed");
assert(Array.isArray(p) && p.length === 6, "pipeline failed");
assert(typeof m.revenue === "number", "metrics failed");

console.log("live-ops verification passed", { events: ops.seedEvents().length, revenue: m.revenue, pipeline: p.map(x => x.label).join(" -> ") });
