'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { googleSans } from './font';
import { useLang } from './lang';
import Header from './Header';
import Footer from './Footer';
import OfferHead from './OfferHead';
import { selectorUrl, walkFrameUrl } from './offer';

const noop = () => () => {};

// Figma "ponuka byvania - 3D" (desktop 1440) and "Mobile - ponuka byvania - 3D" (402): the page around the 3D view.
// The view itself is the 3D selector from 3d.ziegermill.sk (published by the Studio), shown here in a frame;
// what is inside it (unit card, compass, walkthrough) is the selector's own.
export default function Offer3dPage({ walk: unitWalk }: { walk?: string }) {
  const { lang, t } = useLang();
  // ?unit=A04 from the table's "3D" buttons; null on the server and until the page is in the browser
  const unit = useSyncExternalStore(noop, () => new URLSearchParams(window.location.search).get('unit'), () => null);
  // a unit's own 3D page ("/cennik/A25/3d") passes its walkthrough's name: the frame opens it instead of the selector
  // (?walk=a25 was that page's first address, kept working)
  const asked = useSyncExternalStore(noop, () => new URLSearchParams(window.location.search).get('walk'), () => null);
  const walk = unitWalk ?? asked;
  const ready = useSyncExternalStore(noop, () => true, () => false);
  // Arriving here ("3D zobrazenie", the homepage's button) scrolls the 3D box right under the header, so the whole view
  // is on screen without the visitor scrolling (Jano, 3 Dec 2026).
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!box.current) return;
    const head = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
    window.scrollTo({ top: box.current.getBoundingClientRect().top + window.scrollY - head, behavior: 'smooth' });
  }, []);

  return (
    <div className={`${googleSans.className} zm-page bg-zm-orange text-black antialiased`}>
      <Header />
      <main className="mx-auto max-w-[1440px] pt-8 lg:px-6 lg:pb-[37px] lg:pt-[49px]">
        <div className="px-5 lg:pl-1 lg:pr-0">
          <OfferHead view="3d" />
        </div>
        <div ref={box} className="mt-8 h-[627px] bg-zm-neutral lg:ml-px lg:mt-[51px] lg:h-[1027px] lg:max-h-[calc(100svh/var(--zm-zoom,1)_-_110px)] lg:min-h-[560px]">
          {ready && (
            <iframe src={(walk && walkFrameUrl(walk, lang)) || `${selectorUrl(lang, unit ?? undefined)}&embed=1`} title={t.offer.view3d} allow="fullscreen; accelerometer; gyroscope" allowFullScreen
              className="block size-full border-0" />
          )}
        </div>
        <p className="px-5 pt-3 text-[13px] leading-[1.4] opacity-80 lg:px-px">{t.offer.visualNote}</p>
      </main>
      <Footer pad="pt-[52px] lg:pt-[72px]" />
    </div>
  );
}
