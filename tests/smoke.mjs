import assert from "node:assert";
import { spawn } from "node:child_process";

const server = spawn("npm", ["run", "dev"], { stdio: "pipe" });
await new Promise(r => setTimeout(r, 7000));

const health = await fetch("http://localhost:3000/api/health").then(r => r.json());
assert.equal(health.ok, true);

const created = await fetch("http://localhost:3000/api/ventures", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ idea: "local SEO commerce engine for dentists" })
}).then(r => r.json());

assert.ok(created.venture.id);
assert.ok(created.opportunity.estimatedValue > 0);

server.kill();
console.log("Rival smoke test passed");
