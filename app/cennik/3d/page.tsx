import type { Metadata } from 'next';
import Offer3dPage from '../../_site/Offer3dPage';
import { pageMeta } from '../../lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Ponuka v 3D – vyberte si ateliér alebo byt priamo na budove',
  description: 'Interaktívny 3D model Ziegermill: otáčajte budovou, kliknite na ateliér alebo byt a pozrite si jeho cenu, plochu a 3D prehliadku.',
  path: '/cennik/3d',
});

// Figma "ponuka byvania - 3D": app/_site/Offer3dPage.tsx.
export default function Page() {
  return <Offer3dPage />;
}
