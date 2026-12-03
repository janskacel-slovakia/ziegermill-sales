import type { Metadata } from 'next';
import { Offer3dView, langOf, offer3dMeta } from '../../../lib/public-pages';

export const dynamic = 'force-dynamic'; // the frame's views come from the units in the database

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return offer3dMeta(await langOf(params));
}

// "/en/cennik/3d" and "/de/cennik/3d"
export default async function Page({ params }: Props) {
  return <Offer3dView lang={await langOf(params)} />;
}
