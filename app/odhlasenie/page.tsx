import type { Metadata } from 'next';
import Unsubscribe from '../_site/Unsubscribe';
import { UNSUBSCRIBE } from '../_site/unsubscribe-text';
import { pageMeta } from '../lib/site';

export const metadata: Metadata = {
  ...pageMeta({ title: UNSUBSCRIBE.SK.title, description: UNSUBSCRIBE.SK.description, path: '/odhlasenie' }),
  robots: { index: false, follow: false },
};

// The newsletter's unsubscribe page in Slovak; English and German: app/[lang]/odhlasenie/page.tsx.
export default async function Page({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  return <Unsubscribe lang="SK" token={String((await searchParams).t || '')} />;
}
