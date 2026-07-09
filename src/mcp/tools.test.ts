import { describe, it, expect, beforeEach } from "vitest";
import { makeSearchTool, getArticleTool } from "./tools";
import { sampleContentProvider } from "../content/sample-provider";
import { inMemoryUsageStore } from "../gate/entitlement";

const store = inMemoryUsageStore as typeof inMemoryUsageStore & { __reset(): void };

describe("mcp tools", () => {
  beforeEach(() => store.__reset());

  it("search returns catalog metadata only (no body)", () => {
    const search = makeSearchTool(sampleContentProvider);
    const { items } = search({});
    expect(items.length).toBeGreaterThan(0);
    expect((items[0] as unknown as Record<string, unknown>).body).toBeUndefined();
  });

  it("get_article returns full content within free quota, then blocks", async () => {
    const slug = sampleContentProvider.listCatalog()[0].slug;
    const cfg = {
      provider: sampleContentProvider,
      store,
      freeLimit: 1,
      subscribeUrl: "https://x/sub",
    };
    const first = await getArticleTool({ slug, account: "a", ...cfg });
    expect(first.ok).toBe(true);
    await store.append("a"); // simulate the successful read being counted
    const second = await getArticleTool({ slug, account: "a", ...cfg });
    expect(second.ok).toBe(false);
    if (!second.ok) expect(second.subscribeUrl).toBe("https://x/sub");
  });
});
