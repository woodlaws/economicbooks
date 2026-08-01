import type { MetadataRoute } from "next";
import { publicBooks } from "@/data/books";
import { publicAuthors } from "@/data/authors";
import { brands } from "@/data/brands";
import { getNewsPosts } from "@/lib/notion-news";
import { siteUrl } from "@/data/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts: newsPosts } = await getNewsPosts();
  const staticRoutes = ["", "/books", "/brands", "/authors", "/about", "/news", "/submission", "/contact"];
  return [...staticRoutes.map((path, index) => ({ url: `${siteUrl}${path}`, changeFrequency: (index === 0 ? "weekly" : "monthly") as "weekly" | "monthly", priority: index === 0 ? 1 : 0.8 })), ...publicBooks.map((item) => ({ url: `${siteUrl}/books/${item.slug}`, ...(item.publishedAt.match(/^\d{4}-/) ? { lastModified: item.publishedAt } : {}), changeFrequency: "monthly" as const, priority: 0.7 })), ...brands.map((item) => ({ url: `${siteUrl}/brands/${item.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })), ...publicAuthors.map((item) => ({ url: `${siteUrl}/authors/${item.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })), ...newsPosts.map((item) => ({ url: `${siteUrl}/news/${item.slug}`, lastModified: item.publishedAt, changeFrequency: "weekly" as const, priority: item.pinned ? 0.7 : 0.5 }))];
}
