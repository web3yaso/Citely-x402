import type { ContentProvider, ArticleContent } from "../content/provider";
import type { PaymentNetwork } from "../payment/network";

export interface PaywallRequest {
  headers: Record<string, string | undefined>;
  method: string;
}

/** USD (e.g. 0.30) → USDC atomic string (6 decimals). */
export function priceUsdToAtomic(usd: number): string {
  return BigInt(Math.round(usd * 1e6)).toString();
}

/** Minimal x402 read guard: no X-PAYMENT header → 402 with accepts; else 200 body.
 *  Signature verification/settlement is delegated to network.buildResourceServer()
 *  in the example server; this function shapes the 402/200/404 decision. */
export async function guardedRead(args: {
  slug: string;
  provider: ContentProvider;
  network: PaymentNetwork;
  payTo: string;
  req: PaywallRequest;
}): Promise<
  | { status: 402; accepts: unknown }
  | { status: 404 }
  | { status: 200; content: ArticleContent }
> {
  const item = args.provider.listCatalog().find((i) => i.slug === args.slug);
  if (!item) return { status: 404 };
  const paid = args.req.headers["x-payment"] ?? args.req.headers["X-PAYMENT"];
  if (!paid) {
    return {
      status: 402,
      accepts: [
        {
          scheme: "exact",
          network: args.network.caip2,
          maxAmountRequired: priceUsdToAtomic(item.priceUsd),
          asset: args.network.usdcAddress,
          payTo: args.payTo,
          resource: `/read/${args.slug}`,
        },
      ],
    };
  }
  const content = args.provider.getContent(args.slug);
  if (!content) return { status: 404 };
  return { status: 200, content };
}
