import type { Metadata } from 'next';
import PrivacyPage, { PRIVACY } from '../../_site/privacy';
import { langOf } from '../../lib/public-pages';
import { pageMeta } from '../../lib/site';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta({ title: PRIVACY[lang].title, description: PRIVACY[lang].description, path: '/ochrana-osobnych-udajov', lang });
}

// "/en/ochrana-osobnych-udajov" and "/de/ochrana-osobnych-udajov"
export default async function Page({ params }: Props) {
  return <PrivacyPage lang={await langOf(params)} />;
}
