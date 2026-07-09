import { x402ResourceServer, HTTPFacilitatorClient } from "@x402/core/server";
import { ExactEvmScheme } from "@x402/evm/exact/server";
import { createFacilitatorConfig } from "@coinbase/x402";
import type { PaymentNetwork } from "./network";

const BASE_SEPOLIA_CAIP2 = "eip155:84532";
// Base Sepolia USDC (same token Citely uses; see Base faucet docs).
const BASE_SEPOLIA_USDC = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

export function baseSepoliaAdapter(): PaymentNetwork {
  return {
    id: "base-sepolia",
    caip2: BASE_SEPOLIA_CAIP2,
    usdcAddress: BASE_SEPOLIA_USDC,
    buildResourceServer() {
      const facilitator = new HTTPFacilitatorClient(
        createFacilitatorConfig(process.env.CDP_API_KEY_ID, process.env.CDP_API_KEY_SECRET),
      );
      return new x402ResourceServer(facilitator).register(BASE_SEPOLIA_CAIP2, new ExactEvmScheme());
    },
  };
}
