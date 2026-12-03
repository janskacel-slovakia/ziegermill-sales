import type { Metadata } from 'next';
import { UnitView, langOf, unitMeta } from '../../../lib/public-pages';

export const dynamic = 'force-dynamic'; // price and status come from the database for every visit

type Props = { params: Promise<{ lang: string; id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return unitMeta(await langOf(params), (await params).id);
}

// "/en/cennik/A25" and "/de/cennik/A25"
export default async function Page({ params }: Props) {
  return <UnitView lang={await langOf(params)} rawId={(await params).id} />;
}
