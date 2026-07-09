import { describe, it, expect, beforeEach } from "vitest";
import { inMemoryUsageStore, checkEntitlement } from "./entitlement";

const store = inMemoryUsageStore as typeof inMemoryUsageStore & { __reset(): void };

describe("checkEntitlement", () => {
  beforeEach(() => store.__reset());
  it("allows within the free limit and decrements remaining", async () => {
    const a = await checkEntitlement("acct-1", store, 2);
    expect(a).toEqual({ allowed: true, remainingFree: 2 });
    await store.append("acct-1");
    const b = await checkEntitlement("acct-1", store, 2);
    expect(b).toEqual({ allowed: true, remainingFree: 1 });
  });
  it("blocks once the free limit is exhausted", async () => {
    await store.append("acct-2");
    await store.append("acct-2");
    const r = await checkEntitlement("acct-2", store, 2);
    expect(r).toEqual({ allowed: false, remainingFree: 0 });
  });
});
