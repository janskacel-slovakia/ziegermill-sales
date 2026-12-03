import type { Metadata } from 'next';
import { UnitWalkView, unitWalkMeta } from '../../../lib/public-pages';

export const dynamic = 'force-dynamic'; // the units come from the database

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return unitWalkMeta('SK', (await params).id);
}

// One unit's 3D walkthrough in Slovak ("/cennik/A25/3d"); English and German: app/[lang]/cennik/[id]/3d/page.tsx.
export default async function Page({ params }: Props) {
  return <UnitWalkView lang="SK" rawId={(await params).id} />;
}
