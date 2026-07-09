# Example gateway

A minimal Next.js app wiring the library into two surfaces, both backed by the
dummy `sampleContentProvider`:

- `POST /api/mcp` — the MCP server (`search_articles`, `get_article`).
- `GET /api/read/:slug` — an x402-gated HTTP read (402 → pay → 200).

## Run

```bash
pnpm install
pnpm example            # starts Next on http://localhost:3402
pnpm tsx scripts/agent-client.ts   # hits /api/read and shows the 402
```

`X402_NETWORK` (see root `.env.example`) selects the payment network:
`base-sepolia` (default), `goat-testnet`, or `goat-mainnet`. GOAT requires
`GOAT_FACILITATOR_URL` + `GOAT_USDC_ADDRESS`.
