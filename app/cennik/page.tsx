import type { Metadata } from 'next';
import OfferPage from '../_site/OfferPage';
import { getPublicUnits } from '../lib/units';
import { pageMeta } from '../lib/site';

export const dynamic = 'force-dynamic'; // the price list is read from the database for every visit

export const metadata: Metadata = pageMeta({
  title: 'Ponuka bývania – cenník ateliérov a bytov',
  description: 'Aktuálny cenník Ziegermill: ateliéry a byty v Petržalke s plochou, podlažím, orientáciou, cenou s DPH a stavom. Filtrovanie podľa podlažia a počtu izieb.',
  path: '/cennik',
});

// Figma "ponuka byvania - tabulka": app/_site/OfferPage.tsx.
export default async function Page() {
  return <OfferPage units={await getPublicUnits()} />;
}
