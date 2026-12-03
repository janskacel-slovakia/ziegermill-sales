import type { Metadata } from 'next';
import { HomeView, homeMeta } from './lib/public-pages';

export const metadata: Metadata = homeMeta('SK');

// The homepage in Slovak; English and German: app/[lang]/page.tsx. The page itself: app/lib/public-pages.tsx.
export default function Page() {
  return <HomeView lang="SK" />;
}
