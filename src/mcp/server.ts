import { createMcpHandler } from "mcp-handler";
import { z } from "zod/v3";
import type { ContentProvider } from "../content/provider";
import type { UsageStore } from "../gate/usage-log";
import { makeSearchTool, getArticleTool } from "./tools";

function accountFrom(extra: {
  requestInfo?: { headers?: Record<string, string | string[] | undefined> };
}): string {
  const h = extra.requestInfo?.headers;
  const raw = h?.["x-citely-account"] ?? h?.["authorization"];
  const val = Array.isArray(raw) ? raw[0] : raw;
  return val?.replace(/^Bearer\s+/i, "") ?? "anon";
}

export function createGatewayMcpHandler(cfg: {
  provider: ContentProvider;
  store: UsageStore;
  freeLimit: number;
  subscribeUrl: string;
}) {
  const search = makeSearchTool(cfg.provider);
  return createMcpHandler((server) => {
    server.registerTool(
      "search_articles",
      {
        description: "Search the knowledge base; returns metadata only (no body).",
        inputSchema: {
          q: z.string().optional(),
          tag: z.string().optional(),
          author: z.string().optional(),
        },
      },
      async (args) => ({
        content: [{ type: "text", text: JSON.stringify(search(args).items, null, 2) }],
      }),
    );
    server.registerTool(
      "get_article",
      {
        description:
          "Fetch full article content (with provenance). Free quota then x402 pay-per-call.",
        inputSchema: { slug: z.string() },
      },
      async (args, extra) => {
        const account = accountFrom(extra);
        const r = await getArticleTool({ slug: args.slug, account, ...cfg });
        return { content: [{ type: "text", text: JSON.stringify(r, null, 2) }] };
      },
    );
  });
}
