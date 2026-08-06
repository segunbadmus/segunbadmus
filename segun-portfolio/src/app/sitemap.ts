import type { MetadataRoute } from "next";
import { resolveSiteBaseUrl } from "@/lib/site-url";

/** Enforces static rendering for sitemap generation. */
export const dynamic = "force-static";

const baseUrl = resolveSiteBaseUrl();

/**
 * Generates the public sitemap for static export.
 * @returns Sitemap entries for static pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/projects", "/publication", "/contact"].map((route) => {
    const url = new URL(route, baseUrl).toString();
    return {
      url,
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.8,
    };
  });
}
