export interface CatalogItem {
  slug: string;
  title: string;
  author: string;
  tags: string[];
  summary: string;
  priceUsd: number;
}

export interface ArticleContent {
  slug: string;
  title: string;
  author: string;
  body: string;
  provenance?: string; // e.g. an attestation URL, optional
}

export interface ContentProvider {
  listCatalog(q?: { q?: string; tag?: string; author?: string }): CatalogItem[];
  getContent(slug: string): ArticleContent | null;
}
