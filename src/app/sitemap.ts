import type { MetadataRoute } from "next";
import { services, site } from "@/lib/site";

// Generated once at build time: the site is a static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/insights", "/careers", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}/`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.4,
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
