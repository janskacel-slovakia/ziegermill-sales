'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react';
import { googleSans } from './font';
import { useLang } from './lang';
import Header, { OFFER_URL } from './Header';
import Footer from './Footer';
import { badge } from './OfferTable';
import { area, hasDetail, layoutOf, orientationLong, price, unitName, useUnits, walkUrl, type Unit } from './offer';

// The second section is the unit's own (Jano, 3 Dec 2026): a text put together from its data by its type, and its own
// picture. UNIT_IMAGE gets one still from each unit's 3D walk as they are made (file in public/units/); until then the
// type's render stands in, marked as illustrative. Types: floors 2-3 usual height, 4-5 loft with gallery, 6 top floor.
type Kind = 'standard' | 'loft' | 'top';
const kindOf = (floor: number): Kind => (floor <= 3 ? 'standard' : floor <= 5 ? 'loft' : 'top');
const UNIT_IMAGE: Record<string, string> = {}; // e.g. A25: '/units/a25.jpg'
const TYPE_IMAGE: Record<Kind, string> = { standard: '/gallery-2.jpg', loft: '/gallery-4.jpg', top: '/gallery-8.jpg' };
// The technical standard document: not supplied yet, the button stays switched off until it is.
const STANDARD_URL: string | null = null;

const iconButton = 'flex size-[54px] items-center justify-center bg-zm-dark transition-colors hover:bg-black focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black';
const action = 'flex h-12 items-center justify-center text-[16px] font-bold uppercase leading-none transition-colors lg:h-[62px] lg:text-[18px] lg:tracking-[-0.54px]';

// Figma "ponuka byvania - detail jednotky" (desktop 1440) and "Mobile - ponuka byvania - detail jednotky" (402).
export default function UnitPage({ id, initial }: { id: string; initial?: Unit[] }) {
  const { lang, t, href } = useLang();
  const { units, state } = useUnits(initial);
  const [copied, setCopied] = useState(false);
  const o = t.offer;
  const listed = units.find((u) => u.id === id);
  const unit = listed && hasDetail(listed) ? listed : undefined; // not switched on yet: no card, one sentence (Jano, 4 Dec 2026)
  // The whole card (floor plan + the unit's data and buttons) is on screen at once (Jano, 4 Dec 2026: "shouldn't the whole
  // section be visible from the page load? I need to scroll down to see whole floor plan"): on desktop the card is never
  // taller than the window under the header, and on arrival the page scrolls it right under the header when it doesn't
  // fit below the heading - as the 3D page does with its box. The unit's name stays on the card.
  const card = useRef<HTMLDivElement>(null);
  const found = !!unit;
  useEffect(() => {
    if (!found || !card.current || !window.matchMedia('(min-width: 1024px)').matches) return;
    const r = card.current.getBoundingClientRect();
    if (r.bottom <= window.innerHeight) return;
    const head = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
    window.scrollTo({ top: r.top + window.scrollY - head, behavior: 'smooth' });
  }, [found]);
  const name = listed ? unitName(listed, lang, t) : state === 'ready' ? o.detail : ' ';

  const share = async () => {
    const data = { title: `${name} | Ziegermill`, url: window.location.href };
    try {
      if (navigator.share) { await navigator.share(data); return; }
    } catch { return; /* the visitor closed the share sheet */ }
    // no share sheet (desktop browsers): copy the link, the old way where the clipboard is not allowed
    let ok = false;
    try { await navigator.clipboard.writeText(data.url); ok = true; } catch {
      const field = document.createElement('textarea');
      field.value = data.url;
      field.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(field);
      field.select();
      try { ok = document.execCommand('copy'); } catch { /* stays false */ }
      field.remove();
    }
    if (!ok) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const sold = unit?.status === 'sold';
  const walk = unit ? walkUrl(unit, lang) : null;
  const status = unit && (
    <span className={`whitespace-nowrap border-[3px] px-[10px] py-[6px] text-[14px] font-bold leading-[1.2] lg:flex lg:h-[50px] lg:items-center lg:border-4 lg:px-[18px] lg:py-0 lg:text-[20px] ${badge[unit.status] ?? badge.sold}`}>
      {o.status[unit.status] ?? unit.status}
    </span>
  );
  const exterior = unit ? area(unit.exterior_area, lang) : '-';
  // the design's order: desktop Podlažie, Plocha, Dispozícia, Orientácia, Exteriér; mobile Podlažie, Dispozícia, Plocha, Exteriér, Orientácia
  const facts: { k: string; v: React.ReactNode; order: string }[] = unit ? [
    { k: o.facts.floor, v: unit.floor_number, order: 'lg:order-1' },
    { k: o.facts.layout, v: layoutOf(unit, t), order: 'lg:order-3' },
    { k: o.facts.area, v: <>{area(unit.interior_area, lang)}{exterior !== '-' && <span className="hidden lg:inline"> + {exterior} {o.outside}</span>}</>, order: 'lg:order-2' },
    { k: o.facts.exterior, v: exterior, order: 'lg:order-5' },
    { k: o.facts.orientation, v: orientationLong(unit, t), order: 'lg:order-4' },
  ] : [];
  const kind = unit ? kindOf(unit.floor_number) : null;
  const ownImage = unit ? UNIT_IMAGE[unit.id] : undefined;
  const intro = unit && kind ? {
    title: o.intro[kind].title,
    text: o.intro[kind].text
      .replace('{layout}', layoutOf(unit, t))
      .replace('{kind}', (unit.unit_type === 'flat' ? o.kind.flat : o.kind.atelier).toLowerCase())
      .replace('{floor}', String(unit.floor_number))
      .replace('{orientation}', orientationLong(unit, t))
      .replace('{balcony}', unit.exterior_area ? o.introBalcony.replace('{area}', area(unit.exterior_area, lang)) : ''),
  } : null;
  const big = 'mt-[6px] text-[32px] font-bold leading-none tracking-[-0.96px] text-black lg:mt-2 lg:text-[52px] lg:tracking-[-1.56px]';
  const small = 'text-[14px] leading-none text-zm-dark lg:text-[18px]';

  return (
    <div className={`${googleSans.className} zm-page bg-zm-orange text-black antialiased`}>
      <Header />
      <main>
        {/* the brown band of the next section starts behind the card's lower part */}
        <div className="bg-[linear-gradient(to_bottom,transparent_calc(100%-96px),var(--color-zm-dark)_calc(100%-96px))] lg:bg-[linear-gradient(to_bottom,transparent_calc(100%-175px),var(--color-zm-dark)_calc(100%-175px))]">
          <div className="mx-auto max-w-[1440px] px-5 pt-8 lg:px-6 lg:pt-[52px]">
            <div className="flex items-center gap-5 lg:items-start lg:gap-8">
              <a href={href(OFFER_URL)} aria-label={o.back} className="flex size-[52px] shrink-0 items-center justify-center gap-[10px] bg-white text-[18px] font-bold uppercase leading-none tracking-[-0.54px] text-zm-dark transition-colors hover:bg-zm-neutral lg:mt-2 lg:w-auto lg:pl-[14px] lg:pr-5">
                <img src="/site/arrow-left.svg" alt="" width={17} height={17} className="m-[3.5px] size-[17px]" />
                <span className="hidden whitespace-nowrap lg:inline">{o.back}</span>
              </a>
              <h1 className="text-[40px] font-bold leading-none tracking-[-1.2px] lg:text-[72px] lg:tracking-[-2.16px]">{name}</h1>
            </div>

            {unit ? (
              <div ref={card} className="mt-5 lg:mt-8 lg:flex lg:h-[702px] lg:max-h-[calc(100svh/var(--zm-zoom,1)_-_110px)] lg:min-h-[580px]">
                {/* Floor plan */}
                <div className="relative h-[292px] bg-white lg:h-auto lg:w-[50.86%]">
                  <p className="absolute inset-x-5 top-[40%] text-center text-[16px] text-zm-dark/70 lg:top-[45%] lg:text-[20px]">{o.soon}</p>
                  <div className="absolute inset-x-5 bottom-5 flex items-center justify-between lg:inset-x-12 lg:bottom-[49px] lg:justify-start">
                    <div className="lg:hidden">{status}</div>
                    <div className="flex gap-2 lg:gap-3">
                      {unit.floor_plan_pdf_url && (
                        <a href={unit.floor_plan_pdf_url} target="_blank" rel="noopener noreferrer" aria-label={o.download} title={o.download} className={iconButton}>
                          <img src="/site/download.svg" alt="" width={20} height={19} className="h-[19px] w-5" />
                        </a>
                      )}
                      <button type="button" onClick={share} aria-label={o.share} title={o.share} className={iconButton}>
                        <img src="/site/send.svg" alt="" width={22} height={22} className="size-[22px]" />
                      </button>
                    </div>
                  </div>
                  <p role="status" className={`absolute bottom-[84px] right-5 bg-zm-dark px-3 py-2 text-[14px] text-white lg:bottom-[115px] lg:left-12 lg:right-auto ${copied ? '' : 'hidden'}`}>{copied ? o.copied : ''}</p>
                </div>

                {/* The unit */}
                <div className="relative flex flex-col bg-zm-neutral px-5 py-6 lg:flex-1 lg:justify-between lg:py-8 lg:pl-[43px] lg:pr-8">
                  <div>
                    <div className="grid grid-cols-2 gap-x-3 lg:flex lg:flex-col lg:gap-6">
                      <div>
                        <p className={small}>{name}</p>
                        <p className={big}>{area(unit.interior_area, lang)}</p>
                      </div>
                      {!sold && (
                        <div>
                          <p className={small}>{o.priceVat}</p>
                          <p className={`${big} whitespace-nowrap`}>{price(unit.price, lang)}</p>
                        </div>
                      )}
                    </div>
                    <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 lg:mt-8 lg:flex lg:flex-col lg:gap-3">
                      {facts.map((f) => (
                        <div key={f.k} className={`flex flex-col gap-[6px] lg:flex-row lg:gap-2 ${f.order}`}>
                          <dt className={`${small} lg:w-[132px] lg:shrink-0`}>{f.k}</dt>
                          <dd className="text-[16px] leading-none text-black lg:text-[18px]">{f.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="absolute right-8 top-8 hidden lg:block">{status}</div>
                  {(!sold || walk) && (
                    <div className="mt-6 flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:gap-3">
                      {!sold && <a href="#kontakt" className={`${action} bg-zm-blue text-white hover:bg-[#28809f] lg:flex-1 lg:px-3 lg:text-center`}>{o.interested}</a>}
                      {walk && <a href={walk} className={`${action} bg-zm-orange text-black hover:bg-[#f09a20] lg:flex-1 lg:px-3 lg:text-center`}>{o.walk}</a>}
                      <p className="pt-2 text-[13px] leading-[1.4] opacity-70 lg:w-full lg:pt-0">{!sold && `${o.priceNote} `}{walk && o.visualNote}</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-5 bg-white p-6 text-[18px] text-zm-dark lg:mt-8 lg:p-12" aria-busy={state === 'loading'}>
                {state === 'loading' ? o.loading : state === 'error' ? o.error : listed ? o.detailSoon : o.notFound}
              </div>
            )}
          </div>
        </div>

        {/* Technical standard */}
        {(unit || !listed) && <section className="bg-zm-dark text-zm-neutral">
          <div className="relative mx-auto max-w-[1440px] px-5 pt-[76px] lg:min-h-[916px] lg:px-6 lg:pt-[104px]">
            <div className="lg:w-[566px]">
              <h2 className="text-[32px] font-bold uppercase leading-none tracking-[-0.96px] lg:text-[52px] lg:tracking-[-1.56px]">{intro?.title ?? o.standardTitle}</h2>
              {intro && <p className="mt-6 text-[20px] leading-[1.15] lg:mt-[52px] lg:text-[24px] lg:leading-[1.15]">{intro.text}</p>}
              <p className="mt-6 text-[16px] leading-[1.2] opacity-80 lg:mt-[52px] lg:text-[18px]">{o.standardText}</p>
              {STANDARD_URL ? (
                <a href={STANDARD_URL} target="_blank" rel="noopener noreferrer" className="mt-4 flex h-16 items-center justify-center bg-white px-8 text-[18px] font-bold uppercase leading-none tracking-[-0.54px] text-zm-dark hover:bg-zm-neutral lg:mt-6 lg:inline-flex lg:h-[62px]">{o.standardCta}</a>
              ) : (
                <span aria-disabled="true" title={o.soon} className="mt-4 flex h-16 cursor-not-allowed items-center justify-center bg-white/60 px-8 text-[18px] font-bold uppercase leading-none tracking-[-0.54px] text-zm-dark lg:mt-6 lg:inline-flex lg:h-[62px]">{o.standardCta}</span>
              )}
            </div>
            <img src={ownImage ?? TYPE_IMAGE[kind ?? 'top']} alt={ownImage ? name : t.model.imageAlt} loading="lazy" decoding="async" className="-mx-5 mt-8 block h-[362px] w-[calc(100%+40px)] max-w-none object-cover lg:absolute lg:left-[50.83%] lg:right-0 lg:top-[104px] lg:mx-0 lg:mt-0 lg:h-[708px] lg:w-[49.17%]" />
            {unit && !ownImage && <p className="py-3 text-[13px] leading-none opacity-70 lg:absolute lg:left-[50.83%] lg:top-[820px] lg:py-0">{o.illustrative}</p>}
          </div>
        </section>}
      </main>
      <Footer unit={unit ? { name, floor: unit.floor_number } : undefined} />
    </div>
  );
}
