import type { MetadataRoute } from 'next';
import { getPublicUnits } from './lib/units';
import { SITE_URL } from './lib/site';
import { LANGS } from './_site/content';
import { pathFor } from './_site/paths';

export const dynamic = 'force-dynamic'; // the units come from the database

// Every public page once per language ("/", "/en", "/de"), each entry naming its other language versions.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const units = (await getPublicUnits()) ?? [];
  const pages: { path: string; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'; priority: number }[] = [
    { path: '/', changeFrequency: 'weekly', priority: 1 },
    { path: '/cennik', changeFrequency: 'daily', priority: 0.9 },
    { path: '/cennik/3d', changeFrequency: 'monthly', priority: 0.7 },
    ...units.filter((u) => u.detail_enabled).map((u) => ({ path: `/cennik/${u.id}`, changeFrequency: 'daily' as const, priority: 0.8 })),
    { path: '/ochrana-osobnych-udajov', changeFrequency: 'yearly', priority: 0.2 },
  ];
  const abs = (lang: (typeof LANGS)[number], path: string) => `${SITE_URL}${pathFor(lang, path)}`;
  return [
    ...pages.flatMap((p) => LANGS.map((lang) => ({
      url: abs(lang, p.path),
      changeFrequency: p.changeFrequency,
      priority: lang === 'SK' ? p.priority : Math.max(0.1, Math.round((p.priority - 0.1) * 10) / 10),
      alternates: { languages: { sk: abs('SK', p.path), en: abs('EN', p.path), de: abs('DE', p.path) } },
    }))),
  ];
}
