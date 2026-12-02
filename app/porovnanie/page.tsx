'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { googleSans } from '../_site/font';
import { PROPOSAL_FRAME } from '../_site/lang';

// Internal: the live texts (left) beside the proposed ones (right, docs/website-texts-review-2026-12-02.md).
// Both frames show the real pages at the design width, scaled to fit. Neither frame scrolls on its own: each is as
// tall as its page and this page scrolls, so there is one scrollbar and the two sides cannot drift. Sections are
// padded to the taller of the two, so the same section starts at the same height on both sides.
// Each section carries a number on both sides, for talking about it ("screen 4").
const PAGES = [['/', 'Domov'], ['/cennik', 'Cenník'], ['/cennik/A25', 'Jednotka']] as const;
const WIDTHS = { desktop: 1440, mobile: 402 } as const;
const PARTS = 'main > *, footer';
const GUTTER = 40; // the strip left of each frame that carries the section numbers

export default function Compare() {
  const [path, setPath] = useState<string>('/');
  const [device, setDevice] = useState<keyof typeof WIDTHS>('desktop');
  const [colW, setColW] = useState(0);
  const [heights, setHeights] = useState([0, 0]);
  const [tops, setTops] = useState<number[]>([]); // where each numbered section starts, in page pixels
  const cols = useRef<HTMLDivElement>(null);
  const frames = useRef<(HTMLIFrameElement | null)[]>([null, null]);

  useEffect(() => {
    const el = cols.current!;
    const measure = () => setColW((el.clientWidth - 8) / 2 - GUTTER);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const align = useCallback(() => {
    const docs = frames.current.map((f) => { try { return f?.contentDocument ?? null; } catch { return null; } });
    if (docs.some((d) => !d?.body)) return;
    const parts = docs.map((d) => [...d!.querySelectorAll<HTMLElement>(PARTS)]);
    parts.flat().forEach((e) => { e.style.minHeight = ''; });
    if (parts[0].length === parts[1].length) {
      const natural = parts.map((list) => list.map((e) => e.getBoundingClientRect().height));
      parts[0].forEach((_, i) => {
        const h = Math.max(natural[0][i], natural[1][i]);
        if (Math.abs(natural[0][i] - natural[1][i]) > 1) parts.forEach((list) => { list[i].style.minHeight = `${h}px`; });
      });
    }
    setHeights(docs.map((d) => d!.body.scrollHeight));
    setTops(parts[0].map((e) => e.getBoundingClientRect().top + (docs[0]!.defaultView?.scrollY ?? 0)));
  }, []);

  // The pages settle after loading (fonts, pictures, the map), so the sections are measured a few times.
  useEffect(() => {
    const timers = [600, 1500, 3000, 6000].map((ms) => setTimeout(align, ms));
    return () => timers.forEach(clearTimeout);
  }, [path, device, colW, align]);

  const width = WIDTHS[device];
  const scale = colW ? Math.min(1, colW / width) : 1;
  const frame = (i: number, name?: string) => (
    <div className="relative flex-1" style={{ height: Math.max(heights[i], 600) * scale }}>
      <div className="absolute inset-y-0 right-0 overflow-hidden bg-zm-neutral" style={{ left: GUTTER }}>
      <iframe ref={(el) => { frames.current[i] = el; }} name={name} key={`${path}-${device}`} src={path} onLoad={align}
        title={name ? 'Návrh' : 'Teraz'} scrolling="no" className="absolute left-1/2 top-0 origin-top border-0"
        style={{ width, height: Math.max(heights[i], 600), transform: `translateX(-50%) scale(${scale})` }} />
      </div>
      {tops.map((y, n) => (
        <span key={n} className="pointer-events-none absolute left-0 flex h-9 items-center justify-center bg-zm-orange text-[18px] font-bold text-black"
          style={{ top: y * scale, width: GUTTER - 4 }}>{n + 1}</span>
      ))}
    </div>
  );
  const btn = (on: boolean) => `px-3 py-[6px] text-[14px] font-bold uppercase ${on ? 'bg-zm-orange text-black' : 'text-zm-neutral hover:bg-black'}`;
  const pick = (fn: () => void) => () => { setHeights([0, 0]); setTops([]); fn(); window.scrollTo(0, 0); };

  return (
    <div className={`${googleSans.className} min-h-svh bg-zm-dark text-zm-neutral`}>
      <div className="sticky top-0 z-10 bg-zm-dark">
        <div className="flex flex-wrap items-center gap-2 px-3 py-2">
          <strong className="mr-2 text-[14px] uppercase">Texty: teraz a návrh</strong>
          {PAGES.map(([p, label]) => <button key={p} type="button" className={btn(path === p)} onClick={pick(() => setPath(p))}>{label}</button>)}
          <span className="mx-2 h-5 w-px bg-zm-neutral/40" />
          <button type="button" className={btn(device === 'desktop')} onClick={pick(() => setDevice('desktop'))}>Počítač</button>
          <button type="button" className={btn(device === 'mobile')} onClick={pick(() => setDevice('mobile'))}>Mobil</button>
        </div>
        <div className="grid grid-cols-2 gap-2 pb-1 text-[13px] font-bold uppercase"><span style={{ paddingLeft: GUTTER }}>Teraz</span><span style={{ paddingLeft: GUTTER }}>Návrh</span></div>
      </div>
      <div ref={cols} className="flex items-start gap-2">
        {frame(0)}
        {frame(1, PROPOSAL_FRAME)}
      </div>
    </div>
  );
}
