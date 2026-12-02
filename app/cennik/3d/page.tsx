'use client';

import { useSyncExternalStore } from 'react';
import { googleSans } from '../../_site/font';
import { useLang } from '../../_site/lang';
import Header from '../../_site/Header';
import Footer from '../../_site/Footer';
import OfferHead from '../../_site/OfferHead';
import { selectorUrl } from '../../_site/offer';

const noop = () => () => {};

// Figma "ponuka byvania - 3D" (desktop 1440) and "Mobile - ponuka byvania - 3D" (402): the page around the 3D view.
// The view itself is the 3D selector from 3d.ziegermill.sk (published by the Studio), shown here in a frame;
// what is inside it (unit card, compass, walkthrough) is the selector's own.
export default function Offer3dPage() {
  const { lang, t } = useLang();
  // ?unit=A04 from the table's "3D" buttons; null on the server and until the page is in the browser
  const unit = useSyncExternalStore(noop, () => new URLSearchParams(window.location.search).get('unit'), () => null);
  const ready = useSyncExternalStore(noop, () => true, () => false);

  return (
    <div className={`${googleSans.className} bg-zm-orange text-black antialiased`}>
      <Header />
      <main className="mx-auto max-w-[1440px] pt-8 lg:px-6 lg:pb-[37px] lg:pt-[49px]">
        <div className="px-5 lg:pl-1 lg:pr-0">
          <OfferHead view="3d" />
        </div>
        <div className="mt-8 h-[627px] bg-zm-neutral lg:ml-px lg:mt-[51px] lg:h-[1027px] lg:max-h-[calc(100svh-110px)] lg:min-h-[560px]">
          {ready && (
            <iframe src={`${selectorUrl(lang, unit ?? undefined)}&embed=1`} title={t.offer.view3d} allow="fullscreen; accelerometer; gyroscope"
              className="block size-full border-0" />
          )}
        </div>
      </main>
      <Footer pad="pt-[52px] lg:pt-[72px]" />
    </div>
  );
}
