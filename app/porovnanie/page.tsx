'use client';

import { useEffect, useRef, useState } from 'react';
import { googleSans } from '../_site/font';
import { PROPOSAL_FRAME } from '../_site/lang';

// Internal: the live texts (left) beside the proposed ones (right, docs/website-texts-review-2026-12-02.md).
// Both frames show the real pages at the design width, scaled to fit, and scroll together.
const PAGES = [['/', 'Domov'], ['/cennik', 'Cenník'], ['/cennik/A25', 'Jednotka']] as const;
const WIDTHS = { desktop: 1440, mobile: 402 } as const;

export default function Compare() {
  const [path, setPath] = useState<string>('/');
  const [device, setDevice] = useState<keyof typeof WIDTHS>('desktop');
  const [box, setBox] = useState({ w: 0, h: 0 });
  const wrap = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLIFrameElement>(null);
  const right = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // One frame scrolls, the other follows by the same share of its own height.
  const follow = (from: HTMLIFrameElement | null, to: HTMLIFrameElement | null) => {
    const a = from?.contentWindow, b = to?.contentWindow;
    if (!a || !b) return;
    a.addEventListener('scroll', () => {
      const ad = a.document.documentElement, bd = b.document.documentElement;
      const share = a.scrollY / Math.max(1, ad.scrollHeight - a.innerHeight);
      const y = share * Math.max(0, bd.scrollHeight - b.innerHeight);
      if (Math.abs(b.scrollY - y) > 2) b.scrollTo(0, y); // the 2 px slack stops the two from chasing each other
    }, { passive: true });
  };
  const wire = () => { follow(left.current, right.current); follow(right.current, left.current); };

  const width = WIDTHS[device];
  const half = Math.max(0, (box.w - 8) / 2);
  const scale = half ? Math.min(1, half / width) : 1;
  const frame = (ref: React.RefObject<HTMLIFrameElement | null>, name?: string) => (
    <div className="relative flex-1 overflow-hidden bg-zm-neutral">
      <iframe ref={ref} name={name} key={`${path}-${device}-${name ?? 'now'}`} src={path} onLoad={wire} title={name ? 'Návrh' : 'Teraz'}
        className="absolute left-1/2 top-0 origin-top border-0"
        style={{ width, height: box.h / scale, transform: `translateX(-50%) scale(${scale})` }} />
    </div>
  );
  const btn = (on: boolean) => `px-3 py-[6px] text-[14px] font-bold uppercase ${on ? 'bg-zm-orange text-black' : 'text-zm-neutral hover:bg-black'}`;

  return (
    <div className={`${googleSans.className} flex h-svh flex-col bg-zm-dark text-zm-neutral`}>
      <div className="flex flex-wrap items-center gap-2 px-3 py-2">
        <strong className="mr-2 text-[14px] uppercase">Texty: teraz a návrh</strong>
        {PAGES.map(([p, label]) => <button key={p} type="button" className={btn(path === p)} onClick={() => setPath(p)}>{label}</button>)}
        <span className="mx-2 h-5 w-px bg-zm-neutral/40" />
        <button type="button" className={btn(device === 'desktop')} onClick={() => setDevice('desktop')}>Počítač</button>
        <button type="button" className={btn(device === 'mobile')} onClick={() => setDevice('mobile')}>Mobil</button>
      </div>
      <div className="grid grid-cols-2 gap-2 px-3 pb-1 text-[13px] font-bold uppercase"><span>Teraz</span><span>Návrh</span></div>
      <div ref={wrap} className="flex min-h-0 flex-1 gap-2">
        {frame(left)}
        {frame(right, PROPOSAL_FRAME)}
      </div>
    </div>
  );
}
