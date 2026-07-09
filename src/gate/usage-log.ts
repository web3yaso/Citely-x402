export interface UsageStore {
  countSuccess(account: string): Promise<number>;
  append(account: string): Promise<void>;
}

/** In-memory store for the demo/tests. Swap for a Redis-backed store in prod. */
function createInMemoryUsageStore(): UsageStore & { __reset(): void } {
  let counts = new Map<string, number>();
  return {
    async countSuccess(account) {
      return counts.get(account) ?? 0;
    },
    async append(account) {
      counts.set(account, (counts.get(account) ?? 0) + 1);
    },
    __reset() {
      counts = new Map();
    },
  };
}

export const inMemoryUsageStore = createInMemoryUsageStore();
