import type { MetadataRoute } from 'next';
import { SITE_URL, isProductionHost } from './lib/site';

// Only ziegermill.sk is open to search engines; the test addresses keep them out altogether.
export default async function robots(): Promise<MetadataRoute.Robots> {
  if (!(await isProductionHost())) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/makler', '/review', '/mapper'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
