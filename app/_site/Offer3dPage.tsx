'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { googleSans } from './font';
import { useLang } from './lang';
import Header from './Header';
import Footer from './Footer';
import OfferHead from './OfferHead';
import { SELECTOR_URL, selectorUrl, walkFrameUrl } from './offer';

const noop = () => () => {};

// What the frame can show, made on the server (app/lib/public-pages.tsx): the browser tab's title for the selector and,
// per walkthrough folder ("a25"), its unit and title.
export type FrameViews = { selector: string; walks: Record<string, { id: string; title: string }> };

// The frame and the page's address stay in step (Jano, 3 Dec 2026: "when selector opens the flat 3D walk, I want it to
// open in the same embedded window, but I want the URL address to change to flat 3D walk address").
//
// The contract with the pages in the frame (selector and walker on 3d.ziegermill.sk, when opened with "embed=1"):
//   frame -> page   window.parent.postMessage({ source: 'zm-3d', type: 'view', view: 'walk', walk: 'a25' }, '*')
//                   window.parent.postMessage({ source: 'zm-3d', type: 'view', view: 'selector' }, '*')
//                   sent by each page once it has loaded: the walker names its folder, the selector itself.
//                   window.parent.postMessage({ source: 'zm-3d', type: 'back' }, '*')
//                   the walker's back button: it moves nowhere itself, this page goes back (see goBack).
//   inside the frame, the selector opens a walk with location.replace(), not location.href / a link, so the frame's
//                   own moves add no history entries - the history is this page's alone.
//   page -> frame   no messages: on Back / Forward the page loads the frame anew with the address's view.
// Only messages from the selector's origin count. A message for the view the address already names changes nothing;
// another one puts the view's address into the history ("/cennik/3d" or "/cennik/A25/3d") and sets the tab's title.
function Frame({ views, unitWalk, title }: { views: FrameViews; unitWalk?: string; title: string }) {
  const { lang, href } = useLang();
  // the view the address names: "/cennik/A25/3d" -> "a25", "?walk=a25" -> "a25", else the selector (null)
  const viewOfAddress = useCallback(() => {
    const m = /\/cennik\/([^/]+)\/3d\/?$/i.exec(window.location.pathname);
    const id = m ? decodeURIComponent(m[1]).toUpperCase() : null;
    const byId = id ? Object.keys(views.walks).find((w) => views.walks[w].id === id) : undefined;
    return byId ?? new URLSearchParams(window.location.search).get('walk')?.toLowerCase() ?? null;
  }, [views]);
  // what the frame was loaded with: at first the page's own view, then whatever Back / Forward asked for
  const [load, setLoad] = useState(() => ({
    walk: unitWalk?.toLowerCase() ?? viewOfAddress(), n: 0,
    unit: new URLSearchParams(window.location.search).get('unit'), // ?unit=A04: the selector opens at that unit
  }));
  const shown = useRef(load.walk); // what the frame shows now
  const pushed = useRef(0); // history entries this page added (only for browsers without the Navigation API)

  useEffect(() => {
    const origin = new URL(SELECTOR_URL).origin;
    const on3dPage = () => /\/cennik\/(?:[^/]+\/)?3d\/?$/i.test(window.location.pathname);
    const titleOf = (w: string | null) => (w && views.walks[w]?.title) || views.selector;
    const addressOf = (w: string | null) => (!w ? href('/cennik/3d') : views.walks[w] ? href(`/cennik/${views.walks[w].id}/3d`) : `${href('/cennik/3d')}?walk=${w}`);
    // The walk's back button (Jano, 3 Dec 2026: a real Back - opened from the price table it returns to the table, opened
    // from the selector to the selector). With an earlier page of the site in this tab's history, that is the browser's
    // Back. Without one (the walk's address opened directly, e.g. a shared link) the selector is the place to go.
    const goBack = () => {
      const nav = (window as Window & { navigation?: { currentEntry?: { index: number } | null } }).navigation;
      const earlier = nav?.currentEntry ? nav.currentEntry.index > 0 // the entries of this site in this tab
        : pushed.current > 0 || (!!document.referrer && new URL(document.referrer).origin === window.location.origin);
      if (earlier) return window.history.back();
      shown.current = null;
      pushed.current += 1;
      window.history.pushState(null, '', addressOf(null));
      document.title = titleOf(null);
      setLoad((p) => ({ walk: null, unit: null, n: p.n + 1 }));
    };
    const onMessage = (e: MessageEvent) => {
      const d = e.data as { source?: unknown; type?: unknown; view?: unknown; walk?: unknown } | null;
      if (e.origin !== origin || !d || d.source !== 'zm-3d') return;
      if (d.type === 'back') return goBack();
      if (d.type !== 'view') return;
      let w: string | null;
      if (d.view === 'walk' && typeof d.walk === 'string' && /^[a-z0-9_-]+$/i.test(d.walk)) w = d.walk.toLowerCase();
      else if (d.view === 'selector') w = null;
      else return;
      shown.current = w;
      if (viewOfAddress() !== w) { pushed.current += 1; window.history.pushState(null, '', addressOf(w)); }
      document.title = titleOf(w);
    };
    const onPop = () => {
      if (!on3dPage()) return; // leaving for another page
      const w = viewOfAddress();
      document.title = titleOf(w);
      if (w === shown.current) return;
      shown.current = w;
      setLoad((p) => ({ walk: w, unit: null, n: p.n + 1 })); // a new frame: its first load adds nothing to the history
    };
    window.addEventListener('message', onMessage);
    window.addEventListener('popstate', onPop);
    return () => { window.removeEventListener('message', onMessage); window.removeEventListener('popstate', onPop); };
  }, [views, href, viewOfAddress]);

  return (
    <iframe key={load.n} src={(load.walk && walkFrameUrl(load.walk, lang)) || `${selectorUrl(lang, load.unit ?? undefined)}&embed=1`} title={title}
      allow="fullscreen; accelerometer; gyroscope" allowFullScreen className="block size-full border-0" />
  );
}

// Figma "ponuka byvania - 3D" (desktop 1440) and "Mobile - ponuka byvania - 3D" (402): the page around the 3D view.
// The view itself is the 3D selector from 3d.ziegermill.sk (published by the Studio), shown here in a frame;
// what is inside it (unit card, compass, walkthrough) is the selector's own.
export default function Offer3dPage({ walk, views }: { walk?: string; views: FrameViews }) {
  const { t } = useLang();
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
          {ready && <Frame views={views} unitWalk={walk} title={t.offer.view3d} />}
        </div>
        <p className="px-5 pt-3 text-[13px] leading-[1.4] opacity-80 lg:px-px">{t.offer.visualNote}</p>
      </main>
      <Footer pad="pt-[52px] lg:pt-[72px]" />
    </div>
  );
}
