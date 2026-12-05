'use client';
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from './lang';

// Figma homepage gallery: one large render, arrows and the thumbnail strip. The zoom square and the large view are
// out (Jano, 3 Dec 2026: "stačia šípky, nebudeme otvárať väčšie obrázky"); on phones: swipe or the thumbnails.
// A picture is a file's address, or (from the Studio's manifest) its sizes: src with srcSet, and its own thumb.
export type GalleryImage = string | { src: string; srcSet?: string; thumb?: string };
export default function Gallery({ images: given, alt }: { images: GalleryImage[]; alt: string }) {
  const images = given.map((g) => (typeof g === 'string' ? { src: g, srcSet: undefined, thumb: g } : { src: g.src, srcSet: g.srcSet, thumb: g.thumb ?? g.src }));
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const touch = useRef<number | null>(null);
  const n = images.length;
  // The strip follows the picture (Jano, 5 Dec 2026): the shown picture's thumbnail is scrolled to the strip's middle,
  // so it and its orange frame are always in sight. Only the strip moves, never the page.
  const strip = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const ul = strip.current, li = ul?.children[index] as HTMLElement | undefined;
    if (!ul || !li) return;
    ul.scrollTo({ left: li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2, behavior: 'smooth' });
  }, [index]);

  const next = useCallback(() => setIndex((i) => (i + 1) % n), [n]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + n) % n), [n]);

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
      <div className="zm-fit-h relative h-[550px] overflow-hidden lg:h-[800px]" {...swipe}>
        {images.map(({ src, srcSet }, i) => (
          <img key={src} src={src} srcSet={srcSet} sizes={srcSet ? '100vw' : undefined} alt={`${alt} ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} decoding="async"
            className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${i === index ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black/40 lg:hidden" />

        {arrow('prev', 'absolute left-8 top-1/2 hidden -translate-y-1/2 lg:flex')}
        {arrow('next', 'absolute right-8 top-1/2 hidden -translate-y-1/2 lg:flex')}

        <ul ref={strip} className="absolute bottom-[63px] left-0 flex max-w-full gap-2 overflow-x-auto px-5 [scrollbar-width:none] lg:bottom-8 lg:left-auto lg:right-[30px] lg:max-w-[664px] lg:px-0">
          {images.map(({ src, thumb }, i) => (
            <li key={src} className="shrink-0">
              <button type="button" onClick={() => setIndex(i)} aria-label={`${i + 1} / ${n}`} aria-current={i === index}
                className={`relative block size-[52px] lg:size-[104px] ${i === index ? 'outline-3 -outline-offset-3 outline-zm-orange lg:outline-5 lg:-outline-offset-5' : ''}`}>
                <img src={thumb} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>
  );
}
