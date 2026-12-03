import type { Metadata } from 'next';
import { HomeView, homeMeta, langOf } from '../lib/public-pages';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return homeMeta(await langOf(params));
}

// "/en" and "/de": the homepage in English and German (app/_site/paths.ts).
export default async function Page({ params }: Props) {
  return <HomeView lang={await langOf(params)} />;
}
