'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { googleSans } from './font';
import { useLang } from './lang';
import Header from './Header';
import Footer from './Footer';
import OfferHead from './OfferHead';
import { SELECTOR_URL, selectorUrl, walkFrameUrl } from './offer';
import { KEEP_SELECTOR } from './fit';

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
//
// The selector stays in memory behind a walk (Jano, 5 Dec 2026: "3D selector being always reloaded, when I click back
// from the flat 3D walk ... can we keep it in memory" - on computers; phones keep the reload, two 3D scenes are too much
// for them). There the selector is loaded with "keep=1", and the contract grows by:
//   frame -> page   window.parent.postMessage({ source: 'zm-3d', type: 'open', walk: 'a25' }, '*')
//                   the selector, in place of its location.replace(): it stays as it is, this page puts the walk into a
//                   second frame over it. A selector that doesn't know "keep" yet still moves itself: handled as before.
//   page -> frame   postMessage({ source: 'zm-site', type: 'pause' } / { ..., type: 'resume' }, <3D origin>)
//                   to the selector while it is hidden behind a walk: stop drawing / draw again.
function Frame({ views, unitWalk, title }: { views: FrameViews; unitWalk?: string; title: string }) {
  const { lang, href } = useLang();
  // the view the address names: "/cennik/A25/3d" -> "a25", "?walk=a25" -> "a25", else the selector (null)
  const viewOfAddress = useCallback(() => {
    const m = /\/cennik\/([^/]+)\/3d\/?$/i.exec(window.location.pathname);
    const id = m ? decodeURIComponent(m[1]).toUpperCase() : null;
    const byId = id ? Object.keys(views.walks).find((w) => views.walks[w].id === id) : undefined;
    return byId ?? new URLSearchParams(window.location.search).get('walk')?.toLowerCase() ?? null;
  }, [views]);
  // Only on computers with enough memory: the kept selector holds about 4 GB in the browser (measured 5 Dec 2026), so the
  // browser must report 8 GB (Chrome, Edge; Safari and Firefox report nothing and reload the selector as before).
  const [keep] = useState(() => KEEP_SELECTOR && window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches
    && ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 0) >= 8);
  // The frames: the selector's (sel: loaded or not; n counts its reloads) and a walk's, over it (walk; wn counts its loads).
  // At first the page's own view, then whatever the frames and Back / Forward ask for.
  const [load, setLoad] = useState(() => {
    const walk = unitWalk?.toLowerCase() ?? viewOfAddress();
    return { sel: !walk, n: 0, walk, wn: 0, unit: new URLSearchParams(window.location.search).get('unit') }; // ?unit=A04: the selector opens at that unit
  });
  const shown = useRef(load.walk); // what is on screen now
  const pushed = useRef(0); // history entries this page added (only for browsers without the Navigation API)
  const selFrame = useRef<HTMLIFrameElement>(null);
  const selMoved = useRef(false); // the selector's frame went to a walk itself (location.replace): the selector is gone from it

  useEffect(() => {
    const origin = new URL(SELECTOR_URL).origin;
    const on3dPage = () => /\/cennik\/(?:[^/]+\/)?3d\/?$/i.test(window.location.pathname);
    const titleOf = (w: string | null) => (w && views.walks[w]?.title) || views.selector;
    const addressOf = (w: string | null) => (!w ? href('/cennik/3d') : views.walks[w] ? href(`/cennik/${views.walks[w].id}/3d`) : `${href('/cennik/3d')}?walk=${w}`);
    const tell = (type: 'pause' | 'resume') => selFrame.current?.contentWindow?.postMessage({ source: 'zm-site', type }, origin);
    // Put a view on screen. The selector: the one kept behind the walk if it is still there, else a new one.
    // A walk: over the kept selector, else alone.
    const show = (w: string | null) => {
      shown.current = w;
      const kept = keep && !!selFrame.current && !selMoved.current;
      if (kept) tell(w ? 'pause' : 'resume');
      else selMoved.current = false; // the selector's frame is loaded anew or dropped
      setLoad((p) => (w
        ? { ...p, sel: kept, walk: w, wn: p.wn + 1 }
        : { ...p, sel: true, n: kept ? p.n : p.n + 1, walk: null, unit: kept ? p.unit : null }));
    };
    // The walk's back button (Jano, 3 Dec 2026: a real Back - opened from the price table it returns to the table, opened
    // from the selector to the selector). With an earlier page of the site in this tab's history, that is the browser's
    // Back. Without one (the walk's address opened directly, e.g. a shared link) the selector is the place to go.
    const goBack = () => {
      const nav = (window as Window & { navigation?: { currentEntry?: { index: number } | null } }).navigation;
      const earlier = nav?.currentEntry ? nav.currentEntry.index > 0 // the entries of this site in this tab
        : pushed.current > 0 || (!!document.referrer && new URL(document.referrer).origin === window.location.origin);
      if (earlier) return window.history.back();
      pushed.current += 1;
      window.history.pushState(null, '', addressOf(null));
      document.title = titleOf(null);
      show(null);
    };
    const onMessage = (e: MessageEvent) => {
      const d = e.data as { source?: unknown; type?: unknown; view?: unknown; walk?: unknown } | null;
      if (e.origin !== origin || !d || d.source !== 'zm-3d') return;
      if (d.type === 'back') return goBack();
      const walk = typeof d.walk === 'string' && /^[a-z0-9_-]+$/i.test(d.walk) ? d.walk.toLowerCase() : null;
      const fromSel = !!selFrame.current && e.source === selFrame.current.contentWindow;
      if (d.type === 'open' && walk && fromSel) { // the kept selector asks for a walk
        if (viewOfAddress() !== walk) { pushed.current += 1; window.history.pushState(null, '', addressOf(walk)); }
        document.title = titleOf(walk);
        return show(walk);
      }
      if (d.type !== 'view') return;
      let w: string | null;
      if (d.view === 'walk' && walk) w = walk;
      else if (d.view === 'selector') w = null;
      else return;
      if (fromSel) selMoved.current = !!w; // its frame shows a walk now, or the selector again
      else if (!w) return; // only the selector's own frame speaks for the selector
      if (fromSel || w === shown.current) shown.current = w;
      else return; // a frame that is no longer on screen
      if (viewOfAddress() !== w) { pushed.current += 1; window.history.pushState(null, '', addressOf(w)); }
      document.title = titleOf(w);
    };
    const onPop = () => {
      if (!on3dPage()) return; // leaving for another page
      const w = viewOfAddress();
      document.title = titleOf(w);
      if (w === shown.current) return;
      show(w); // a new frame's first load adds nothing to the history
    };
    window.addEventListener('message', onMessage);
    window.addEventListener('popstate', onPop);
    return () => { window.removeEventListener('message', onMessage); window.removeEventListener('popstate', onPop); };
  }, [views, href, viewOfAddress, keep]);

  // On phones a walk fills the screen under the header and the page doesn't scroll (Jano, 5 Dec 2026: "maximize it until
  // the bottom of the screen and don't allow scroll down. if user wants to get to the form, he will tap back button
  // first"). The class does it (globals.css, below 1024 px only); --zm-head is the header's height.
  const walkShown = !!load.walk;
  useEffect(() => {
    if (!walkShown) return;
    const root = document.documentElement;
    const head = () => root.style.setProperty('--zm-head', `${document.querySelector('header')?.getBoundingClientRect().height ?? 68}px`);
    head();
    root.classList.add('zm-walk-full');
    window.addEventListener('resize', head);
    return () => { root.classList.remove('zm-walk-full'); window.removeEventListener('resize', head); };
  }, [walkShown]);

  const frame = 'absolute inset-0 block size-full border-0';
  return (
    <div className="relative size-full">
      {load.sel && (
        <iframe ref={selFrame} key={`s${load.n}`} src={`${selectorUrl(lang, load.unit ?? undefined)}&embed=1${keep ? '&keep=1' : ''}`} title={title}
          allow="fullscreen; accelerometer; gyroscope" allowFullScreen className={`${frame} ${load.walk ? 'invisible' : ''}`} />
      )}
      {load.walk && (
        <iframe key={`w${load.wn}`} src={walkFrameUrl(load.walk, lang) || undefined} title={title}
          allow="fullscreen; accelerometer; gyroscope" allowFullScreen className={frame} />
      )}
    </div>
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
        <div ref={box} className="zm-3d-box mt-8 h-[627px] bg-zm-neutral lg:ml-px lg:mt-[51px] lg:h-[1027px] lg:max-h-[calc(100svh/var(--zm-zoom,1)_-_110px)] lg:min-h-[560px]">
          {ready && <Frame views={views} unitWalk={walk} title={t.offer.view3d} />}
        </div>
        <p className="px-5 pt-3 text-[13px] leading-[1.4] opacity-80 lg:px-px">{t.offer.visualNote}</p>
      </main>
      <Footer pad="pt-[52px] lg:pt-[72px]" />
    </div>
  );
}
