import type { x402ResourceServer } from "@x402/core/server";

export interface PaymentNetwork {
  id: string; // "base-sepolia" | "goat-mainnet" | "goat-testnet"
  caip2: string; // CAIP-2, e.g. "eip155:2345"
  usdcAddress: string; // EIP-3009 USDC ERC-20
  buildResourceServer(): x402ResourceServer;
}
