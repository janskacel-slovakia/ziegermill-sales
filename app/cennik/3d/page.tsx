import type { Metadata } from 'next';
import { Offer3dView, offer3dMeta } from '../../lib/public-pages';

export const dynamic = 'force-dynamic'; // the frame's views come from the units in the database

export const metadata: Metadata = offer3dMeta('SK');

// The 3D selector in Slovak; English and German: app/[lang]/cennik/3d/page.tsx.
export default function Page() {
  return <Offer3dView lang="SK" />;
}
