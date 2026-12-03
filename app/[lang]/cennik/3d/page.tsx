import type { Metadata } from 'next';
import { Offer3dView, langOf, offer3dMeta } from '../../../lib/public-pages';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return offer3dMeta(await langOf(params));
}

// "/en/cennik/3d" and "/de/cennik/3d"
export default async function Page({ params }: Props) {
  await langOf(params);
  return <Offer3dView />;
}
