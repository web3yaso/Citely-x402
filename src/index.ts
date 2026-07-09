export const CITELY_X402_VERSION = "0.1.0";

export * from "./content/provider";
export { sampleContentProvider } from "./content/sample-provider";
export * from "./payment/network";
export { selectNetwork } from "./payment/select";
export { baseSepoliaAdapter } from "./payment/base-adapter";
export { goatAdapter } from "./payment/goat-adapter";
export { guardedRead, priceUsdToAtomic } from "./gate/paywall";
export { checkEntitlement, inMemoryUsageStore } from "./gate/entitlement";
export type { UsageStore } from "./gate/usage-log";
export { makeSearchTool, getArticleTool } from "./mcp/tools";
export { createGatewayMcpHandler } from "./mcp/server";
