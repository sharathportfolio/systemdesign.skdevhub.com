import type { MetadataRoute } from 'next';
import { catalog } from '@/lib/content/catalog';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (!url) return [];
  return catalog.map((x) => ({
    url: new URL((process.env.NEXT_PUBLIC_BASE_PATH || '') + x.path, url).href,
  }));
}
