'use client';
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from './lang';

// Figma homepage gallery: one large render, arrows, the zoom square and the thumbnail strip.
export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const touch = useRef<number | null>(null);
  const n = images.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % n), [n]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + n) % n), [n]);

  useEffect(() => {
    if (!zoom) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'Escape') setZoom(false);
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [zoom, next, prev]);

  const swipe = {
    onTouchStart: (e: React.TouchEvent) => { touch.current = e.targetTouches[0].clientX; },
    onTouchEnd: (e: React.TouchEvent) => {
      if (touch.current === null) return;
      const d = touch.current - e.changedTouches[0].clientX;
      touch.current = null;
      if (d > 50) next();
      else if (d < -50) prev();
    },
  };

  const arrow = (dir: 'prev' | 'next', cls: string) => (
    <button type="button" onClick={dir === 'prev' ? prev : next} aria-label={dir === 'prev' ? t.gallery.prev : t.gallery.next}
      className={`flex size-11 items-center justify-center bg-black transition-colors hover:bg-zm-dark ${cls}`}>
      <img src="/site/arrow-right-gallery.svg" alt="" width={24} height={24} className={`size-6 ${dir === 'prev' ? 'rotate-180' : ''}`} />
    </button>
  );

  return (
    <>
      <div className="relative h-[550px] overflow-hidden lg:h-[800px]" {...swipe}>
        {images.map((src, i) => (
          <img key={src} src={src} alt={`${alt} ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} decoding="async"
            className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${i === index ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black/40 lg:hidden" />

        {arrow('prev', 'absolute left-8 top-1/2 hidden -translate-y-1/2 lg:flex')}
        {arrow('next', 'absolute right-8 top-1/2 hidden -translate-y-1/2 lg:flex')}

        <button type="button" onClick={() => setZoom(true)} aria-label={t.gallery.zoom}
          className="absolute left-1/2 top-1/2 hidden size-[126px] -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-black/10 transition-colors hover:bg-black/30 lg:flex">
          <img src="/site/zoom-in.svg" alt="" width={24} height={24} className="size-6" />
        </button>
        {/* mobile: the whole picture opens the large view */}
        <button type="button" onClick={() => setZoom(true)} aria-label={t.gallery.zoom} className="absolute inset-0 lg:hidden" />

        <ul className="absolute bottom-[63px] left-0 flex max-w-full gap-2 overflow-x-auto px-5 [scrollbar-width:none] lg:bottom-8 lg:left-auto lg:right-[30px] lg:max-w-[664px] lg:px-0">
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button type="button" onClick={() => setIndex(i)} aria-label={`${i + 1} / ${n}`} aria-current={i === index}
                className={`relative block size-[52px] lg:size-[104px] ${i === index ? 'outline-3 -outline-offset-3 outline-zm-orange lg:outline-5 lg:-outline-offset-5' : ''}`}>
                <img src={src} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {zoom && (
        <div role="dialog" aria-modal="true" aria-label={t.gallery.zoom} className="fixed inset-0 z-50 flex items-center justify-center bg-black/95" {...swipe}>
          <button type="button" onClick={() => setZoom(false)} aria-label={t.gallery.close} className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center lg:right-8 lg:top-8">
            <img src="/site/close-white.svg" alt="" width={32} height={32} className="size-8" />
          </button>
          {arrow('prev', 'absolute left-2 z-10 lg:left-8')}
          <img src={images[index]} alt={`${alt} ${index + 1}`} className="max-h-[88vh] max-w-[92vw] object-contain lg:max-w-[84vw]" />
          {arrow('next', 'absolute right-2 z-10 lg:right-8')}
          <p className="absolute bottom-6 text-[14px] font-bold tracking-[-0.28px] text-white" aria-live="polite">{index + 1} / {n}</p>
        </div>
      )}
    </>
  );
}
