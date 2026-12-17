import type { MetadataRoute } from "next";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/simple`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/debates`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/reading`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/artifacts`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/studio`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/embed`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/llms.txt`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const nodeRoutes: MetadataRoute.Sitemap = KNOWLEDGE_GRAPH.nodes.map((node) => ({
    url: `${baseUrl}/node/${node.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: node.weight >= 9 ? 0.9 : 0.75,
  }));

  return [...staticRoutes, ...nodeRoutes];
}
