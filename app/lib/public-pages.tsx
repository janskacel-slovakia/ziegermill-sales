import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HomePage from '../_site/HomePage';
import OfferPage from '../_site/OfferPage';
import Offer3dPage, { type FrameViews } from '../_site/Offer3dPage';
import UnitPage from '../_site/UnitPage';
import { content, type Lang } from '../_site/content';
import { area, layoutOf, orientationLong, price, unitName, walkName } from '../_site/offer-format';
import { pathFor, toLang } from '../_site/paths';
import { getPublicUnits } from './units';
import { getSiteMedia, getUnitMedia } from './media';
import { META, SITE_NAME, SITE_URL, jsonLd, pageMeta } from './site';

// The public pages, once for every language: app/page.tsx, app/cennik/... (Slovak) and app/[lang]/... (English, German)
// are thin files that call these.

// "/en/..." and "/de/..." only; anything else under app/[lang] is not a page.
export async function langOf(params: Promise<{ lang: string }>): Promise<Lang> {
  const lang = toLang((await params).lang);
  if (!lang || lang === 'SK') notFound();
  return lang;
}

const abs = (lang: Lang, path: string) => `${SITE_URL}${pathFor(lang, path)}`;

// --- homepage (Figma "v3" and "HP Mobile - 402w": app/_site/HomePage.tsx) ---
export const homeMeta = (lang: Lang): Metadata => pageMeta({ path: '/', lang });

export async function HomeView({ lang }: { lang: Lang }) {
  const site = await getSiteMedia();
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE_URL}/#web`, url: abs(lang, '/'), name: SITE_NAME, inLanguage: lang.toLowerCase() },
      {
        '@type': 'ApartmentComplex', '@id': `${SITE_URL}/#projekt`, name: SITE_NAME, url: abs(lang, '/'), description: META[lang].description,
        image: `${SITE_URL}/og.jpg`,
        address: { '@type': 'PostalAddress', addressLocality: 'Bratislava-Petržalka', addressCountry: 'SK' },
        geo: { '@type': 'GeoCoordinates', latitude: 48.1201, longitude: 17.0935 },
        brand: { '@type': 'Brand', name: SITE_NAME },
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
      <HomePage site={site} />
    </>
  );
}

// --- price list (Figma "ponuka byvania - tabulka": app/_site/OfferPage.tsx) ---
export const offerMeta = (lang: Lang): Metadata =>
  pageMeta({ title: META[lang].offerTitle, description: META[lang].offerDescription, path: '/cennik', lang });

export async function OfferView() {
  return <OfferPage units={await getPublicUnits()} />;
}

// --- 3D selector (Figma "ponuka byvania - 3D": app/_site/Offer3dPage.tsx) ---
export const offer3dMeta = (lang: Lang): Metadata =>
  pageMeta({ title: META[lang].offer3dTitle, description: META[lang].offer3dDescription, path: '/cennik/3d', lang });

export async function Offer3dView({ lang }: { lang: Lang }) {
  return <Offer3dPage views={await frameViews(lang)} />;
}

// --- one unit (Figma "ponuka byvania - detail jednotky": app/_site/UnitPage.tsx) ---
async function loadUnit(rawId: string) {
  const id = decodeURIComponent(rawId).toUpperCase();
  const units = await getPublicUnits();
  return { id, units, unit: units?.find((u) => u.id === id) };
}

// "floor" in a title or a description
const FLOOR: Record<Lang, (n: number) => string> = { SK: (n) => `${n}. podlažie`, EN: (n) => `floor ${n}`, DE: (n) => `${n}. Geschoss` };
const WORDS: Record<Lang, { inSite: string; facing: string; price: string; vat: string; outside: string }> = {
  SK: { inSite: 'v', facing: 'orientácia', price: 'cena', vat: 's DPH', outside: 'balkón' },
  EN: { inSite: 'at', facing: 'facing', price: 'price', vat: 'incl. VAT', outside: 'balcony' },
  DE: { inSite: 'im', facing: 'Ausrichtung', price: 'Preis', vat: 'inkl. MwSt.', outside: 'Balkon' },
};

export async function unitMeta(lang: Lang, rawId: string): Promise<Metadata> {
  const { unit } = await loadUnit(rawId);
  if (!unit) return { title: META[lang].notFound, robots: { index: false, follow: false } };
  // not switched on yet (units.detail_enabled): the page says "pripravujeme" and stays out of search
  if (!unit.detail_enabled) return { title: unitName(unit, lang, content[lang]), robots: { index: false, follow: false } };
  const t = content[lang], w = WORDS[lang];
  const name = unitName(unit, lang, t);
  const sold = unit.status === 'sold';
  const outside = unit.exterior_area ? ` + ${area(unit.exterior_area, lang)} ${w.outside}` : '';
  const title = `${name} – ${layoutOf(unit, t)}, ${area(unit.interior_area, lang)}, ${FLOOR[lang](unit.floor_number)}`;
  const description = `${name} ${w.inSite} ${SITE_NAME}, Petržalka: ${layoutOf(unit, t)}, ${area(unit.interior_area, lang)}${outside}, ${FLOOR[lang](unit.floor_number)}, ${w.facing} ${orientationLong(unit, t)}`
    + `${sold ? '' : `, ${w.price} ${price(unit.price, lang)} ${w.vat}`}. ${t.offer.status[unit.status]}.`;
  return pageMeta({ title, description, path: `/cennik/${unit.id}`, lang });
}

export async function UnitView({ lang, rawId }: { lang: Lang; rawId: string }) {
  const { id, units, unit } = await loadUnit(rawId);
  if (units && !unit) notFound(); // the list was read and has no such unit
  // the unit's floor plan and pictures from the Studio's manifest; a unit not switched on shows none of it
  const media = unit?.detail_enabled ? await getUnitMedia(unit.id) : null;
  const url = unit ? abs(lang, `/cennik/${unit.id}`) : '';
  const data = unit && unit.detail_enabled && {
    '@context': 'https://schema.org',
    '@type': 'Apartment',
    name: `${unitName(unit, lang, content[lang])} – ${SITE_NAME}`,
    url,
    numberOfRooms: parseInt(unit.rooms || '', 10) || undefined,
    floorLevel: String(unit.floor_number),
    floorSize: unit.interior_area ? { '@type': 'QuantitativeValue', value: unit.interior_area, unitCode: 'MTK' } : undefined,
    address: { '@type': 'PostalAddress', addressLocality: 'Bratislava-Petržalka', addressCountry: 'SK' },
    containedInPlace: { '@id': `${SITE_URL}/#projekt` },
    offers: unit.status === 'sold' || !unit.price ? undefined : {
      '@type': 'Offer', price: unit.price, priceCurrency: 'EUR', url,
      availability: unit.status === 'available' ? 'https://schema.org/InStock' : 'https://schema.org/LimitedAvailability',
    },
  };
  return (
    <>
      {data && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />}
      <UnitPage id={id} initial={units} media={media} />
    </>
  );
}

// --- one unit's 3D walkthrough, framed in the 3D page ("/cennik/A25/3d", Jano 3 Dec 2026) ---
// Its own title and description, so a shared link or a browser tab names the unit; the canonical address is the unit's
// page, which is the one meant to be found in search (the walkthrough itself is another site's content in a frame).
const WALK: Record<Lang, { title: string; description: string }> = {
  SK: { title: '{name} – 3D prehliadka', description: 'Prejdite sa v 3D: {name} v Ziegermill, Petržalka – {layout}, {area}, {floor}. Vizualizácia je ilustračná.' },
  EN: { title: '{name} – 3D walkthrough', description: 'Walk through in 3D: {name} at Ziegermill, Petržalka – {layout}, {area}, {floor}. The visualisation is illustrative.' },
  DE: { title: '{name} – 3D-Rundgang', description: '3D-Rundgang: {name} im Ziegermill, Petržalka – {layout}, {area}, {floor}. Die Visualisierung dient der Veranschaulichung.' },
};

const walkFill = (lang: Lang, unit: NonNullable<Awaited<ReturnType<typeof loadUnit>>['unit']>) => (text: string) => {
  const t = content[lang];
  return text.replace('{name}', unitName(unit, lang, t)).replace('{layout}', layoutOf(unit, t))
    .replace('{area}', area(unit.interior_area, lang)).replace('{floor}', FLOOR[lang](unit.floor_number));
};

// What the 3D page's frame can show, and the tab's title for each: the page follows the frame (Offer3dPage.tsx).
async function frameViews(lang: Lang): Promise<FrameViews> {
  const walks: FrameViews['walks'] = {};
  for (const u of (await getPublicUnits()) ?? []) {
    const name = walkName(u);
    if (name) walks[name.toLowerCase()] = { id: u.id, title: `${walkFill(lang, u)(WALK[lang].title)} | ${SITE_NAME}` };
  }
  return { selector: `${META[lang].offer3dTitle} | ${SITE_NAME}`, walks };
}

export async function unitWalkMeta(lang: Lang, rawId: string): Promise<Metadata> {
  const { unit } = await loadUnit(rawId);
  if (!unit || !walkName(unit)) return { title: META[lang].notFound, robots: { index: false, follow: false } };
  const fill = walkFill(lang, unit);
  return pageMeta({ title: fill(WALK[lang].title), description: fill(WALK[lang].description), path: `/cennik/${unit.id}`, lang });
}

export async function UnitWalkView({ lang, rawId }: { lang: Lang; rawId: string }) {
  const { units, unit } = await loadUnit(rawId);
  const name = unit && walkName(unit);
  if (units && !name) notFound(); // no such unit, or it has no walkthrough
  return <Offer3dPage walk={name || undefined} views={await frameViews(lang)} />;
}
