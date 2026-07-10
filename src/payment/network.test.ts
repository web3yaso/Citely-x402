import { describe, it, expect } from "vitest";
import { selectNetwork } from "./select";

describe("selectNetwork", () => {
  it("maps X402_NETWORK to the right CAIP-2 chain", () => {
    expect(selectNetwork({ X402_NETWORK: "base-sepolia" } as unknown as NodeJS.ProcessEnv).caip2).toBe(
      "eip155:84532",
    );
    expect(
      selectNetwork({
        X402_NETWORK: "goat-mainnet",
        GOAT_USDC_ADDRESS: "0xUSDC",
        GOAT_FACILITATOR_URL: "https://f.goat",
      } as unknown as NodeJS.ProcessEnv).caip2,
    ).toBe("eip155:2345");
    expect(
      selectNetwork({
        X402_NETWORK: "goat-testnet",
        GOAT_USDC_ADDRESS: "0xUSDC",
        GOAT_FACILITATOR_URL: "https://f.goat",
      } as unknown as NodeJS.ProcessEnv).caip2,
    ).toBe("eip155:48816");
  });
  it("throws a clear error when GOAT env is missing", () => {
    expect(() => selectNetwork({ X402_NETWORK: "goat-mainnet" } as unknown as NodeJS.ProcessEnv)).toThrow(
      /GOAT_FACILITATOR_URL/,
    );
  });
  it("rejects an unknown network", () => {
    expect(() => selectNetwork({ X402_NETWORK: "solana" } as unknown as NodeJS.ProcessEnv)).toThrow(
      /unknown X402_NETWORK/,
    );
  });
});
