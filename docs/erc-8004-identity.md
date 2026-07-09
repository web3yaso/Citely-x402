# ERC-8004 agent identity

## What ERC-8004 is

ERC-8004 is an agent **identity / trust** standard — it gives autonomous agents
a portable, verifiable on-chain identity. On GOAT Network it sits in the
protocol layer next to x402: **x402 answers "who pays?", ERC-8004 answers "who
is calling?"**. Together they let a service meter, rate-limit, and trust an
agent across sessions without custom auth.

## Where identity plugs into this gateway

The MCP server reads the caller's identity from the **`x-citely-account`**
header (see `src/mcp/server.ts` → `accountFrom`). That account key is what the
free-quota entitlement (`src/gate/entitlement.ts`) meters against. So an agent
that presents a stable identity gets a stable quota; a fresh/anonymous caller
falls back to `"anon"`.

```
agent ── x-citely-account: <erc-8004 id> ──▶ MCP server ──▶ entitlement(account) ──▶ x402 if exhausted
```

## Demo

`scripts/agent-identity.ts` derives a deterministic stand-in identity and calls
`get_article` through `/api/mcp` with that header:

```bash
pnpm example                          # boots the gateway on :3402
pnpm tsx scripts/agent-identity.ts    # calls with an x-citely-account header
```

## TODO for real GOAT integration

This demo uses a `keccak256(seed)` stand-in, **not** a registered on-chain
identity. To make it real:

1. Register the agent via GOAT AgentKit's ERC-8004 module (API not yet public;
   obtain during grant onboarding).
2. Replace the stand-in id with the registered ERC-8004 identifier.
3. Optionally verify the identity server-side before granting quota.

Sources: <https://docs.goat.network/>, <https://github.com/GOATNetwork>.
