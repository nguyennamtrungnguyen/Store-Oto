import type { MetadataRoute } from "next";
import { dakLakZones } from "@/data/dakLakAreas";
import { pages } from "@/data/siteConfig";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-18");

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl(pages.vaLop.path),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: absoluteUrl(pages.vaXeDakLak.path),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...dakLakZones.map((zone) => ({
      url: absoluteUrl(`/khu-vuc/${zone.slug}/`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    {
      url: absoluteUrl(pages.mam.path),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl(pages.lop.path),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl(pages.ruot.path),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl(pages.lienHe.path),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
