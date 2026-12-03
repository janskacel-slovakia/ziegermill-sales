import type { Metadata } from 'next';
import { OfferView, langOf, offerMeta } from '../../lib/public-pages';

export const dynamic = 'force-dynamic'; // the price list is read from the database for every visit

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return offerMeta(await langOf(params));
}

// "/en/cennik" and "/de/cennik"
export default async function Page({ params }: Props) {
  await langOf(params);
  return <OfferView />;
}
