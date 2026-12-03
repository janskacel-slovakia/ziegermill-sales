import type { Metadata } from 'next';
import { UnitView, unitMeta } from '../../lib/public-pages';

export const dynamic = 'force-dynamic'; // price and status come from the database for every visit

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return unitMeta('SK', (await params).id);
}

// One unit in Slovak; English and German: app/[lang]/cennik/[id]/page.tsx.
export default async function Page({ params }: Props) {
  return <UnitView lang="SK" rawId={(await params).id} />;
}
