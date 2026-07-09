import { describe, it, expect } from "vitest";
import { sampleContentProvider } from "./sample-provider";

describe("sampleContentProvider", () => {
  it("lists catalog and filters by query", () => {
    const all = sampleContentProvider.listCatalog();
    expect(all.length).toBeGreaterThan(0);
    const filtered = sampleContentProvider.listCatalog({ q: all[0].title.slice(0, 4) });
    expect(filtered.some((i) => i.slug === all[0].slug)).toBe(true);
  });
  it("returns content for a known slug and null for unknown", () => {
    const first = sampleContentProvider.listCatalog()[0];
    expect(sampleContentProvider.getContent(first.slug)?.body.length).toBeGreaterThan(0);
    expect(sampleContentProvider.getContent("does-not-exist")).toBeNull();
  });
  it("catalog items carry no body", () => {
    const item = sampleContentProvider.listCatalog()[0] as unknown as Record<string, unknown>;
    expect(item.body).toBeUndefined();
  });
});
