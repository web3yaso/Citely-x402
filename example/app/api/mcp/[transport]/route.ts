import { createGatewayMcpHandler } from "../../../../../src/mcp/server";
import { sampleContentProvider } from "../../../../../src/content/sample-provider";
import { inMemoryUsageStore } from "../../../../../src/gate/entitlement";

const handler = createGatewayMcpHandler({
  provider: sampleContentProvider,
  store: inMemoryUsageStore,
  freeLimit: 2,
  subscribeUrl: "https://citely.info/subscribe",
});

export { handler as GET, handler as POST };
