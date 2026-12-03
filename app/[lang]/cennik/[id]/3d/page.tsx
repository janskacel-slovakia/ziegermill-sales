import type { Metadata } from 'next';
import { UnitWalkView, langOf, unitWalkMeta } from '../../../../lib/public-pages';

export const dynamic = 'force-dynamic'; // the units come from the database

type Props = { params: Promise<{ lang: string; id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return unitWalkMeta(await langOf(params), (await params).id);
}

// "/en/cennik/A25/3d" and "/de/cennik/A25/3d"
export default async function Page({ params }: Props) {
  return <UnitWalkView lang={await langOf(params)} rawId={(await params).id} />;
}
