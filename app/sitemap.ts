import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site-config';

/**
 * Listed explicitly rather than derived from `navLinks` — /investors is a real
 * page but deliberately not in the main nav, and priority differs per route.
 */
const routes = [
  { path: '/', priority: 1 },
  { path: '/products', priority: 0.9 },
  { path: '/contact', priority: 0.8 },
  { path: '/about', priority: 0.7 },
  { path: '/investors', priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority,
  }));
}
