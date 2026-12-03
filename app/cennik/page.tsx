import type { Metadata } from 'next';
import { OfferView, offerMeta } from '../lib/public-pages';

export const dynamic = 'force-dynamic'; // the price list is read from the database for every visit

export const metadata: Metadata = offerMeta('SK');

// The price list in Slovak; English and German: app/[lang]/cennik/page.tsx.
export default function Page() {
  return <OfferView />;
}
