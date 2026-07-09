import type { ContentProvider, ArticleContent, CatalogItem } from "../content/provider";
import type { UsageStore } from "../gate/usage-log";
import { checkEntitlement } from "../gate/entitlement";

export function makeSearchTool(provider: ContentProvider) {
  return (args: { q?: string; tag?: string; author?: string }): { items: CatalogItem[] } => ({
    items: provider.listCatalog(args),
  });
}

export async function getArticleTool(args: {
  slug: string;
  account: string;
  provider: ContentProvider;
  store: UsageStore;
  freeLimit: number;
  subscribeUrl: string;
}): Promise<
  | { ok: true; content: ArticleContent; remainingFree: number }
  | { ok: false; message: string; subscribeUrl: string }
> {
  const { allowed, remainingFree } = await checkEntitlement(args.account, args.store, args.freeLimit);
  if (!allowed) {
    return {
      ok: false,
      message: "Free quota exhausted — subscribe or pay per call via x402.",
      subscribeUrl: args.subscribeUrl,
    };
  }
  const content = args.provider.getContent(args.slug);
  if (!content) {
    return { ok: false, message: `No such article: ${args.slug}`, subscribeUrl: args.subscribeUrl };
  }
  return { ok: true, content, remainingFree };
}
