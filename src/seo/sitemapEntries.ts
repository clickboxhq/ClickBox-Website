import { staticRoutes, SITE_URL } from "./routes";

export type SitemapEntry = { url: string; lastmod?: string; priority?: number };

/** Every URL that should appear in public/sitemap.xml. */
export function sitemapEntries(): SitemapEntry[] {
  return staticRoutes
    .filter((r) => r.index)
    .map((r) => ({ url: `${SITE_URL}${r.path}`, priority: r.priority }));
}
