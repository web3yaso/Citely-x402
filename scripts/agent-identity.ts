// Minimal illustration: an agent derives a stable identity key and presents it
// to the gateway via the `x-citely-account` header (the same header the MCP
// server reads to meter usage per identity).
//
// Full ERC-8004 registration wiring belongs to GOAT AgentKit's ERC-8004 module;
// this shows WHERE identity plugs into the gateway, not on-chain registration.
// Run `pnpm example` first, then: `pnpm tsx scripts/agent-identity.ts`
import { keccak256, toBytes } from "viem";

const agentSeed = process.env.AGENT_SEED ?? "demo-agent";
const identity = keccak256(toBytes(agentSeed)).slice(0, 18); // stand-in for an ERC-8004 id
const BASE = process.env.GATEWAY_URL ?? "http://localhost:3402";

const res = await fetch(`${BASE}/api/mcp`, {
  method: "POST",
  headers: {
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
    "x-citely-account": identity,
  },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: { name: "get_article", arguments: { slug: "stablecoin-licensing-basics" } },
  }),
});
console.log("identity:", identity);
console.log("status:", res.status);
console.log("body:", await res.text());
