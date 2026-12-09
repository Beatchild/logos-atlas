import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/?engine=bible66`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/?lens=debates`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/?lens=reading`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/?lens=artifacts`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/?lens=studio`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/embed`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
}
