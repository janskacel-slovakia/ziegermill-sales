'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';

// The floor plan's scale bar, drawn by the page beside the plan's buttons (Jano, 5 Dec 2026: the bar inside the picture
// was tiny and its numbers cut off). Its length follows the picture as it is shown: `image` is the plan's <img> (shown
// whole, object-contain or at its own ratio), `w` x `h` the file's size and `mPerPx` the metres one pixel of that file
// stands for (the Studio's manifest, app/lib/media.ts). Whole metres from 0, as many as fit (5 at most); measured again
// whenever the picture or the bar's own room changes size.
export default function PlanScale({ image, w, h, mPerPx, className = '' }: { image: RefObject<HTMLImageElement | null>; w: number; h: number; mPerPx: number; className?: string }) {
  const room = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState<{ px: number; n: number } | null>(null); // one metre in CSS px, metres drawn

  useEffect(() => {
    const img = image.current, box = room.current;
    if (!img || !box) return;
    const measure = () => {
      const shown = Math.min(img.clientWidth, (img.clientHeight * w) / h); // the picture's drawn width inside its box
      const px = shown / (w * mPerPx);
      const n = Math.min(5, Math.floor((box.clientWidth - 48) / px)); // 48: room for the "m" right, the same left so the bar stays centred
      setBar(shown > 0 && n >= 1 ? { px, n } : null);
    };
    measure();
    const seen = new ResizeObserver(measure);
    seen.observe(img);
    seen.observe(box);
    return () => seen.disconnect();
  }, [image, w, h, mPerPx]);

  const len = bar ? bar.px * bar.n : 0;
  return (
    <div ref={room} className={`min-w-0 ${className}`}>
      {bar && (
        <svg width={len + 48} height={30} viewBox={`-24 0 ${len + 48} 30`} role="img" aria-label={`0 – ${bar.n} m`} className="mx-auto block text-zm-dark" fontSize={12} fill="currentColor">
          {Array.from({ length: bar.n }, (_, i) => (
            <rect key={i} x={i * bar.px} y={1} width={bar.px} height={7} fill={i % 2 ? '#fff' : 'currentColor'} stroke="currentColor" strokeWidth={1} />
          ))}
          {Array.from({ length: bar.n + 1 }, (_, i) => (
            <text key={i} x={i * bar.px} y={24} textAnchor="middle">{i}</text>
          ))}
          <text x={len + 8} y={24} textAnchor="start">m</text>
        </svg>
      )}
    </div>
  );
}
