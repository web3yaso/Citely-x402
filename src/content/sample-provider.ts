import type { ContentProvider, CatalogItem, ArticleContent } from "./provider";

const SAMPLE: Array<CatalogItem & { body: string; provenance?: string }> = [
  {
    slug: "stablecoin-licensing-basics",
    title: "Stablecoin Licensing: What Founders Must Check First",
    author: "Sample Expert",
    tags: ["stablecoin", "licensing", "compliance"],
    summary: "A starter checklist for money-transmitter exposure across US states.",
    priceUsd: 0.3,
    body:
      "## Stablecoin Licensing Basics\n\n(This is dummy sample content for the open-source demo — not legal advice.)\n\n1. Determine whether your flow custodies user funds.\n2. Map state money-transmitter thresholds.\n3. Decide between agent-of-payee, MTL, or a sponsor bank.\n",
    provenance: "https://example.org/provenance/stablecoin-licensing-basics",
  },
  {
    slug: "sanctions-screening-101",
    title: "Sanctions Screening 101 for Crypto Payments",
    author: "Sample Expert",
    tags: ["sanctions", "aml", "payments"],
    summary: "Where screening obligations begin and common false-positive traps.",
    priceUsd: 0.3,
    body:
      "## Sanctions Screening 101\n\n(Dummy sample content — information, not legal advice.)\n\n- Screen counterparties at onboarding and on change.\n- Distinguish list hits from fuzzy matches.\n- Keep an auditable escalation trail.\n",
  },
];

function matches(i: CatalogItem, q?: { q?: string; tag?: string; author?: string }): boolean {
  if (!q) return true;
  if (q.tag && !i.tags.includes(q.tag)) return false;
  if (q.author && i.author.toLowerCase() !== q.author.toLowerCase()) return false;
  if (q.q) {
    const hay = (i.title + " " + i.summary + " " + i.tags.join(" ")).toLowerCase();
    if (!hay.includes(q.q.toLowerCase())) return false;
  }
  return true;
}

export const sampleContentProvider: ContentProvider = {
  listCatalog(q) {
    return SAMPLE.filter((i) => matches(i, q)).map(
      ({ body: _b, provenance: _p, ...meta }) => meta,
    );
  },
  getContent(slug): ArticleContent | null {
    const hit = SAMPLE.find((i) => i.slug === slug);
    if (!hit) return null;
    return {
      slug: hit.slug,
      title: hit.title,
      author: hit.author,
      body: hit.body,
      provenance: hit.provenance,
    };
  },
};
