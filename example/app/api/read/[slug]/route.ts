import { guardedRead } from "../../../../../src/gate/paywall";
import { selectNetwork } from "../../../../../src/payment/select";
import { sampleContentProvider } from "../../../../../src/content/sample-provider";

export async function GET(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const network = selectNetwork();
  const payTo = process.env.PAY_TO_ADDRESS ?? "0x000000000000000000000000000000000000dEaD";
  const headers: Record<string, string | undefined> = {
    "x-payment": req.headers.get("x-payment") ?? undefined,
  };
  const r = await guardedRead({
    slug,
    provider: sampleContentProvider,
    network,
    payTo,
    req: { method: "GET", headers },
  });
  if (r.status === 404) return new Response(JSON.stringify({ error: "not found" }), { status: 404 });
  if (r.status === 402)
    return new Response(JSON.stringify(r.accepts), {
      status: 402,
      headers: { "content-type": "application/json" },
    });
  return new Response(JSON.stringify(r.content), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}
