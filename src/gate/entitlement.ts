import type { UsageStore } from "./usage-log";
export { inMemoryUsageStore } from "./usage-log";

export async function checkEntitlement(
  account: string,
  store: UsageStore,
  freeLimit: number,
): Promise<{ allowed: boolean; remainingFree: number }> {
  const used = await store.countSuccess(account);
  const remainingFree = Math.max(0, freeLimit - used);
  return { allowed: remainingFree > 0, remainingFree };
}
