import type { Metadata } from 'next';
import Unsubscribe from '../../_site/Unsubscribe';
import { UNSUBSCRIBE } from '../../_site/unsubscribe-text';
import { langOf } from '../../lib/public-pages';
import { pageMeta } from '../../lib/site';

type Props = { params: Promise<{ lang: string }>; searchParams: Promise<{ t?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langOf(params);
  return { ...pageMeta({ title: UNSUBSCRIBE[lang].title, description: UNSUBSCRIBE[lang].description, path: '/odhlasenie', lang }), robots: { index: false, follow: false } };
}

// "/en/odhlasenie" and "/de/odhlasenie"
export default async function Page({ params, searchParams }: Props) {
  return <Unsubscribe lang={await langOf(params)} token={String((await searchParams).t || '')} />;
}
