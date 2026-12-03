import type { Metadata } from 'next';
import { headers } from 'next/headers';

// The public site's name, address and default texts for search engines and link previews.
export const SITE_NAME = 'Ziegermill';
export const SITE_URL = 'https://ziegermill.sk';
export const DEFAULT_TITLE = 'Ziegermill – ateliéry a loftové byty v Petržalke';
export const DEFAULT_DESCRIPTION =
  'Ateliéry a loftové byty v novej štvrti Petržalky, pár minút od stanice s priamym vlakom do Viedne. Vysoké stropy, priznaný betón, veľké okná – cenník, pôdorysy a 3D prehliadky.';

// Only the real domain may be indexed. Every other address the site answers on (test.ziegermill.sk, *.vercel.app,
// *.workers.dev, localhost) tells search engines to stay out.
const PRODUCTION_HOSTS = ['ziegermill.sk', 'www.ziegermill.sk'];
export async function isProductionHost() {
  const host = ((await headers()).get('host') || '').toLowerCase().replace(/:\d+$/, '');
  return PRODUCTION_HOSTS.includes(host);
}

// The picture shown when a link to the site is shared (public/og.jpg, 1200 x 630).
const OG_IMAGE = { url: '/og.jpg', width: 1200, height: 630, alt: DEFAULT_TITLE };

// One page's title, description and address, for the page itself and for its link preview alike.
// `title` without the brand (the layout adds " | Ziegermill"); leave it out for the homepage.
export function pageMeta({ title, description = DEFAULT_DESCRIPTION, path }: { title?: string; description?: string; path: string }): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'sk_SK', title: title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE, description, url: path, images: [OG_IMAGE] },
  };
}

// schema.org data for a page, as a <script type="application/ld+json">
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
