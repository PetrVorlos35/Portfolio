import type { MetadataRoute } from "next";
import { CASES } from "@/content/cases";
import { SITE } from "@/lib/site";


export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE}/cv`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE}/soukromi`,
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: `${SITE}/projects/bookd/brand`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    ...CASES.map(({ slug }) => ({
      url: `${SITE}/projects/${slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
