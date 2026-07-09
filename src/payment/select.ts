import type { PaymentNetwork } from "./network";
import { baseSepoliaAdapter } from "./base-adapter";
import { goatAdapter } from "./goat-adapter";

export function selectNetwork(env: NodeJS.ProcessEnv = process.env): PaymentNetwork {
  switch (env.X402_NETWORK) {
    case "goat-mainnet":
      return goatAdapter("mainnet", env);
    case "goat-testnet":
      return goatAdapter("testnet", env);
    case "base-sepolia":
    case undefined:
      return baseSepoliaAdapter();
    default:
      throw new Error(`unknown X402_NETWORK: ${env.X402_NETWORK}`);
  }
}
