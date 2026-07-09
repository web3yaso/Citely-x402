import { x402ResourceServer, HTTPFacilitatorClient } from "@x402/core/server";
import { ExactEvmScheme } from "@x402/evm/exact/server";
import type { PaymentNetwork } from "./network";

// GOAT Network is EVM-compatible (BTC gas). CAIP-2 from chain ids:
//   mainnet  = 2345  (https://chainid.network/chain/2345)
//   testnet3 = 48816 (docs.goat.network AgentKit config)
const GOAT_CAIP2 = { mainnet: "eip155:2345", testnet: "eip155:48816" } as const;

/** GOAT x402 adapter. GOAT is EVM + EIP-3009 USDC, so the ExactEvmScheme applies;
 *  the facilitator URL and USDC address are NOT public yet — supply via env
 *  (obtain from GOATNetwork AgentKit / grant onboarding). Do not hardcode. */
export function goatAdapter(
  mode: "mainnet" | "testnet",
  env: NodeJS.ProcessEnv = process.env,
): PaymentNetwork {
  const facilitatorUrl = env.GOAT_FACILITATOR_URL;
  const usdcAddress = env.GOAT_USDC_ADDRESS;
  if (!facilitatorUrl)
    throw new Error(
      "GOAT_FACILITATOR_URL is required for the GOAT adapter (get it from GOATNetwork AgentKit)",
    );
  if (!usdcAddress) throw new Error("GOAT_USDC_ADDRESS is required for the GOAT adapter");
  const caip2 = GOAT_CAIP2[mode];
  return {
    id: mode === "mainnet" ? "goat-mainnet" : "goat-testnet",
    caip2,
    usdcAddress,
    buildResourceServer() {
      const facilitator = new HTTPFacilitatorClient({ url: facilitatorUrl });
      return new x402ResourceServer(facilitator).register(caip2, new ExactEvmScheme());
    },
  };
}
