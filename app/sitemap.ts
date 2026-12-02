import type { MetadataRoute } from 'next';
import { getPublicUnits } from './lib/units';
import { SITE_URL } from './lib/site';

export const dynamic = 'force-dynamic'; // the units come from the database

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const units = (await getPublicUnits()) ?? [];
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/cennik`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/cennik/3d`, changeFrequency: 'monthly', priority: 0.7 },
    ...units.map((u) => ({ url: `${SITE_URL}/cennik/${u.id}`, changeFrequency: 'daily' as const, priority: 0.8 })),
    { url: `${SITE_URL}/ochrana-osobnych-udajov`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
