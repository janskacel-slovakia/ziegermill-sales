import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import UnitPage from '../../_site/UnitPage';
import { content } from '../../_site/content';
import { area, layoutOf, orientationLong, price } from '../../_site/offer-format';
import { getPublicUnits } from '../../lib/units';
import { SITE_NAME, SITE_URL, jsonLd, pageMeta } from '../../lib/site';

export const dynamic = 'force-dynamic'; // price and status come from the database for every visit

type Props = { params: Promise<{ id: string }> };
const t = content.SK; // search engines get the Slovak page

async function load(params: Props['params']) {
  const id = decodeURIComponent((await params).id).toUpperCase();
  const units = await getPublicUnits();
  return { id, units, unit: units?.find((u) => u.id === id) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { unit } = await load(params);
  if (!unit) return { title: 'Stránka sa nenašla', robots: { index: false, follow: false } };
  const sold = unit.status === 'sold';
  const outside = unit.exterior_area ? ` + ${area(unit.exterior_area, 'SK')} ${unit.exterior_type || 'exteriér'}` : '';
  const title = `${unit.name} – ${layoutOf(unit, t)}, ${area(unit.interior_area, 'SK')}, ${unit.floor_number}. podlažie`;
  const description = `${unit.name} v ${SITE_NAME}, Petržalka: ${layoutOf(unit, t)}, ${area(unit.interior_area, 'SK')}${outside}, ${unit.floor_number}. podlažie, orientácia ${orientationLong(unit, t)}`
    + `${sold ? '' : `, cena ${price(unit.price, 'SK')} s DPH`}. ${t.offer.status[unit.status]}.`;
  return pageMeta({ title, description, path: `/cennik/${unit.id}` });
}

// Figma "ponuka byvania - detail jednotky": app/_site/UnitPage.tsx.
export default async function Page({ params }: Props) {
  const { id, units, unit } = await load(params);
  if (units && !unit) notFound(); // the list was read and has no such unit
  const data = unit && {
    '@context': 'https://schema.org',
    '@type': 'Apartment',
    name: `${unit.name} – ${SITE_NAME}`,
    url: `${SITE_URL}/cennik/${unit.id}`,
    numberOfRooms: parseInt(unit.rooms || '', 10) || undefined,
    floorLevel: String(unit.floor_number),
    floorSize: unit.interior_area ? { '@type': 'QuantitativeValue', value: unit.interior_area, unitCode: 'MTK' } : undefined,
    address: { '@type': 'PostalAddress', addressLocality: 'Bratislava-Petržalka', addressCountry: 'SK' },
    containedInPlace: { '@id': `${SITE_URL}/#projekt` },
    offers: unit.status === 'sold' || !unit.price ? undefined : {
      '@type': 'Offer', price: unit.price, priceCurrency: 'EUR', url: `${SITE_URL}/cennik/${unit.id}`,
      availability: unit.status === 'available' ? 'https://schema.org/InStock' : 'https://schema.org/LimitedAvailability',
    },
  };
  return (
    <>
      {data && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />}
      <UnitPage id={id} initial={units} />
    </>
  );
}
