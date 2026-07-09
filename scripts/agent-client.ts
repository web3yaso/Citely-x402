// Demonstrates the agent flow: discover → hit the x402 paywall (402).
// Run `pnpm example` first, then: `pnpm tsx scripts/agent-client.ts`
const BASE = process.env.GATEWAY_URL ?? "http://localhost:3402";

const res = await fetch(`${BASE}/api/read/stablecoin-licensing-basics`);
console.log("status:", res.status);
console.log("body:", await res.text());
if (res.status === 402) {
  console.log("→ Pay with x402 (USDC) and retry with an X-PAYMENT header.");
}
