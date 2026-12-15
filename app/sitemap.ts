import type { MetadataRoute } from "next";
import { en } from "@/content/en";

/** One page, English only. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${en.meta.siteUrl}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
