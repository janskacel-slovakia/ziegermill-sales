import type { Metadata } from 'next';
import HomePage from './_site/HomePage';
import { company } from './_site/content';
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL, jsonLd, pageMeta } from './lib/site';

export const metadata: Metadata = pageMeta({ path: '/' });

// Figma "v3" (desktop 1440) and "HP Mobile - 402w": app/_site/HomePage.tsx.
export default function Page() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE_URL}/#web`, url: SITE_URL, name: SITE_NAME, inLanguage: 'sk' },
      {
        '@type': 'ApartmentComplex', '@id': `${SITE_URL}/#projekt`, name: SITE_NAME, url: SITE_URL, description: DEFAULT_DESCRIPTION,
        image: `${SITE_URL}/og.jpg`,
        address: { '@type': 'PostalAddress', addressLocality: 'Bratislava-Petržalka', addressCountry: 'SK' },
        geo: { '@type': 'GeoCoordinates', latitude: 48.1201, longitude: 17.0935 },
        brand: { '@type': 'Organization', name: company.name },
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
      <HomePage />
    </>
  );
}
