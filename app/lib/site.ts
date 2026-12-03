import type { Metadata } from 'next';
import { headers } from 'next/headers';
import type { Lang } from '../_site/content';
import { pathFor } from '../_site/paths';

// The public site's name, address and default texts for search engines and link previews.
export const SITE_NAME = 'Ziegermill';
export const SITE_URL = 'https://ziegermill.sk';
export const DEFAULT_TITLE = 'Ziegermill – ateliéry a loftové byty v Petržalke';
export const DEFAULT_DESCRIPTION =
  'Ateliéry a loftové byty v novej štvrti Petržalky, pár minút od stanice s priamym vlakom do Viedne. Vysoké stropy, priznaný betón, veľké okná – cenník, pôdorysy a 3D prehliadky.';

// Cloudflare Web Analytics (Jano, 3 Dec 2026): free, no cookies, so no consent banner. Counted on the real domain only -
// never on the test addresses. The token is the site's public one from the Cloudflare dashboard (Analytics & Logs ->
// Web Analytics -> Add a site -> ziegermill.sk); until it is filled in here, nothing is loaded.
export const CF_ANALYTICS_TOKEN = '0175eae055a04700b0e7326f8ea078d1';

// Only the real domain may be indexed. Every other address the site answers on (test.ziegermill.sk, *.vercel.app,
// *.workers.dev, localhost) tells search engines to stay out.
const PRODUCTION_HOSTS = ['ziegermill.sk', 'www.ziegermill.sk'];
export async function isProductionHost() {
  const host = ((await headers()).get('host') || '').toLowerCase().replace(/:\d+$/, '');
  return PRODUCTION_HOSTS.includes(host);
}

// Titles and descriptions for search engines and link previews, per language (3 Dec 2026: each language has its own
// address - "/", "/en", "/de" - see app/_site/paths.ts).
export const META: Record<Lang, { title: string; description: string; offerTitle: string; offerDescription: string; offer3dTitle: string; offer3dDescription: string; notFound: string }> = {
  SK: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    offerTitle: 'Ponuka – cenník ateliérov a bytov',
    offerDescription: 'Aktuálny cenník Ziegermill: ateliéry a byty v Petržalke s plochou, podlažím, orientáciou, cenou s DPH a stavom. Filtrovanie podľa podlažia a počtu izieb.',
    offer3dTitle: 'Ponuka v 3D – vyberte si ateliér alebo byt priamo na budove',
    offer3dDescription: 'Interaktívny 3D model Ziegermill: otáčajte budovou, kliknite na ateliér alebo byt a pozrite si jeho cenu, plochu a 3D prehliadku.',
    notFound: 'Stránka sa nenašla',
  },
  EN: {
    title: 'Ziegermill – studios and loft apartments in Petržalka, Bratislava',
    description: 'Studios and loft apartments in a new quarter of Petržalka, Bratislava, a few minutes from the station with a direct train to Vienna. High ceilings, exposed concrete, large windows – price list, floor plans and 3D walkthroughs.',
    offerTitle: 'Offer – price list of studios and apartments',
    offerDescription: 'The current Ziegermill price list: studios and apartments in Petržalka, Bratislava, with area, floor, orientation, price incl. VAT and availability. Filter by floor and number of rooms.',
    offer3dTitle: 'Offer in 3D – choose a studio or an apartment right on the building',
    offer3dDescription: 'The interactive 3D model of Ziegermill: turn the building, click a studio or an apartment and see its price, area and 3D walkthrough.',
    notFound: 'Page not found',
  },
  DE: {
    title: 'Ziegermill – Ateliers und Loftwohnungen in Petržalka, Bratislava',
    description: 'Ateliers und Loftwohnungen in einem neuen Viertel von Petržalka, Bratislava, wenige Minuten vom Bahnhof mit Direktzug nach Wien. Hohe Decken, Sichtbeton, große Fenster – Preisliste, Grundrisse und 3D-Rundgänge.',
    offerTitle: 'Angebot – Preisliste der Ateliers und Wohnungen',
    offerDescription: 'Die aktuelle Preisliste von Ziegermill: Ateliers und Wohnungen in Petržalka, Bratislava, mit Fläche, Geschoss, Ausrichtung, Preis inkl. MwSt. und Verfügbarkeit. Filter nach Geschoss und Zimmerzahl.',
    offer3dTitle: 'Angebot in 3D – wählen Sie ein Atelier oder eine Wohnung direkt am Gebäude',
    offer3dDescription: 'Das interaktive 3D-Modell von Ziegermill: Drehen Sie das Gebäude, klicken Sie auf ein Atelier oder eine Wohnung und sehen Sie Preis, Fläche und 3D-Rundgang.',
    notFound: 'Seite nicht gefunden',
  },
};
const OG_LOCALE: Record<Lang, string> = { SK: 'sk_SK', EN: 'en_GB', DE: 'de_DE' };

// The picture shown when a link to the site is shared (public/og.jpg, 1200 x 630).
const ogImage = (lang: Lang) => ({ url: '/og.jpg', width: 1200, height: 630, alt: META[lang].title });

// One page's title, description and address, for the page itself and for its link preview alike.
// `title` without the brand (the layout adds " | Ziegermill"); leave it out for the homepage. `path` is the Slovak
// (bare) one; `languages: false` for a page that exists in Slovak only.
export function pageMeta({ title, description, path, lang = 'SK', languages = true }: { title?: string; description?: string; path: string; lang?: Lang; languages?: boolean }): Metadata {
  const m = META[lang];
  const url = pathFor(lang, path);
  return {
    title: title ?? { absolute: m.title },
    description: description ?? m.description,
    alternates: {
      canonical: url,
      ...(languages ? { languages: { sk: pathFor('SK', path), en: pathFor('EN', path), de: pathFor('DE', path), 'x-default': pathFor('SK', path) } } : {}),
    },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: OG_LOCALE[lang], title: title ? `${title} | ${SITE_NAME}` : m.title, description: description ?? m.description, url, images: [ogImage(lang)] },
  };
}

// schema.org data for a page, as a <script type="application/ld+json">
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}
