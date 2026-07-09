import { describe, it, expect } from "vitest";
import { GET } from "./route";

function call(slug: string, headers: Record<string, string> = {}) {
  const req = new Request(`http://x/api/read/${slug}`, { headers });
  return GET(req, { params: Promise.resolve({ slug }) });
}

describe("GET /api/read/[slug]", () => {
  it("402s without a payment header and names the CAIP-2 network + payTo", async () => {
    const res = await call("stablecoin-licensing-basics");
    expect(res.status).toBe(402);
    const accepts = (await res.json()) as Array<{ network: string; asset: string; payTo: string }>;
    expect(accepts[0].network).toBe("eip155:84532");
    expect(accepts[0].payTo).toMatch(/^0x/);
  });
  it("404s for an unknown slug", async () => {
    const res = await call("does-not-exist");
    expect(res.status).toBe(404);
  });
  it("200s with content when a payment header is present", async () => {
    const res = await call("stablecoin-licensing-basics", { "x-payment": "proof" });
    expect(res.status).toBe(200);
    const body = (await res.json()) as { slug: string; body: string };
    expect(body.slug).toBe("stablecoin-licensing-basics");
    expect(body.body.length).toBeGreaterThan(0);
  });
});
