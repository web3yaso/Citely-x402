import { describe, it, expect } from "vitest";
import { priceUsdToAtomic, guardedRead } from "./paywall";
import { sampleContentProvider } from "../content/sample-provider";
import { baseSepoliaAdapter } from "../payment/base-adapter";

describe("priceUsdToAtomic", () => {
  it("converts USD to 6-decimal USDC atomic units", () => {
    expect(priceUsdToAtomic(0.3)).toBe("300000");
    expect(priceUsdToAtomic(1)).toBe("1000000");
  });
});

describe("guardedRead", () => {
  const network = baseSepoliaAdapter();
  const payTo = "0x000000000000000000000000000000000000dEaD";

  it("returns 404 for an unknown slug", async () => {
    const r = await guardedRead({
      slug: "nope",
      provider: sampleContentProvider,
      network,
      payTo,
      req: { method: "GET", headers: {} },
    });
    expect(r.status).toBe(404);
  });

  it("returns 402 with payment requirements when no payment header is present", async () => {
    const slug = sampleContentProvider.listCatalog()[0].slug;
    const r = await guardedRead({
      slug,
      provider: sampleContentProvider,
      network,
      payTo,
      req: { method: "GET", headers: {} },
    });
    expect(r.status).toBe(402);
    if (r.status === 402) {
      const accepts = r.accepts as Array<{ network: string; asset: string; payTo: string }>;
      expect(accepts[0].network).toBe("eip155:84532");
      expect(accepts[0].payTo).toBe(payTo);
    }
  });

  it("returns 200 content when a payment header is present", async () => {
    const slug = sampleContentProvider.listCatalog()[0].slug;
    const r = await guardedRead({
      slug,
      provider: sampleContentProvider,
      network,
      payTo,
      req: { method: "GET", headers: { "x-payment": "proof" } },
    });
    expect(r.status).toBe(200);
    if (r.status === 200) expect(r.content.slug).toBe(slug);
  });
});
