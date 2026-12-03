import type { Metadata } from 'next';
import PrivacyPage, { PRIVACY } from '../_site/privacy';
import { pageMeta } from '../lib/site';

export const metadata: Metadata = pageMeta({ title: PRIVACY.SK.title, description: PRIVACY.SK.description, path: '/ochrana-osobnych-udajov' });

// The privacy page in Slovak; English and German: app/[lang]/ochrana-osobnych-udajov/page.tsx. Text: app/_site/privacy.tsx.
export default function Page() {
  return <PrivacyPage lang="SK" />;
}
