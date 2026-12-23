import type { MetadataRoute } from "next";
import { proposalCommentsPath, proposalList } from "@/lib/sentencing-proposals";
import { seoPages, siteUrl } from "./seo";

type SitemapDetails = Required<Pick<
  MetadataRoute.Sitemap[number],
  "lastModified" | "changeFrequency" | "priority"
>>;

// Update lastModified when the corresponding page's main content changes.
const sitemapDetails = {
  "/": { lastModified: "2026-12-02", changeFrequency: "weekly", priority: 1 },
  "/heroes/huijian": { lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.9 },
  "/heroes/huijian/comments": { lastModified: "2026-12-22", changeFrequency: "daily", priority: 0.7 },
  "/criminals": { lastModified: "2026-12-02", changeFrequency: "weekly", priority: 0.9 },
  "/heroes/huijian/memorial": { lastModified: "2026-12-02", changeFrequency: "weekly", priority: 0.8 },
  "/heroes/huijian/memorial/history": { lastModified: "2026-12-02", changeFrequency: "daily", priority: 0.6 },
  "/criminals/liu-ren": { lastModified: "2026-12-02", changeFrequency: "monthly", priority: 0.7 },
} satisfies Record<keyof typeof seoPages, SitemapDetails>;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.entries(sitemapDetails).map(([path, details]) => ({
      url: new URL(path, siteUrl).href,
      ...details,
    })),
    ...proposalList.map(({ id }) => ({
      url: new URL(proposalCommentsPath(id), siteUrl).href,
    })),
  ];
}
