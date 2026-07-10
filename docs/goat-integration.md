# GOAT Network integration

## What GOAT is

GOAT Network is a **Bitcoin-secured, EVM-compatible L2** (BitVM2 + Ziren zkVM +
a decentralized sequencer; gas is paid in BTC). Its protocol layer is built
around **x402 (payments)** and **ERC-8004 (agent identity/trust)**, with a GOAT
Agent Kit on top — which makes it a natural home for agent-native, pay-per-call
services like this gateway.

## Chain parameters

| | Chain ID | CAIP-2 | RPC |
|---|---|---|---|
| Mainnet | 2345 | `eip155:2345` | `https://rpc.goat.network` |
| Testnet3 | 48816 | `eip155:48816` | `https://rpc.testnet3.goat.network` |

Block explorer: `https://explorer.goat.network`.

## How the adapter works

Because GOAT is EVM + EIP-3009 USDC, the standard `ExactEvmScheme` from
`@x402/evm` applies unchanged. The adapter (`src/payment/goat-adapter.ts`) only
needs the CAIP-2 network id (above) plus two deployment inputs:

```bash
X402_NETWORK=goat-testnet
GOAT_FACILITATOR_URL=<goat x402 facilitator endpoint>
GOAT_USDC_ADDRESS=<goat USDC ERC-20 address>
```

## The one missing public input

The GOAT **x402 facilitator URL** and **USDC contract address** are not yet
published in the public docs — GOAT's x402 currently surfaces through the Agent
Kit's merchant flow. These are the *only* external values this integration
needs; everything else (network id, scheme, gateway wiring) is implemented and
tested. They are kept strictly env-driven with no hardcoded placeholders, to be
filled from the GOATNetwork AgentKit repo / grant onboarding.

## Identity

Agent identity plugs in via `x-citely-account` and is where ERC-8004 attaches —
see [`erc-8004-identity.md`](erc-8004-identity.md).

## Sources

- <https://docs.goat.network/>
- <https://github.com/GOATNetwork>
- <https://chainid.network/chain/2345>
- <https://thirdweb.com/goat-network>
