'use client';
/* eslint-disable @next/next/no-img-element */

import { googleSans } from './font';
import { FIT_SCREEN } from './fit';
import { useLang } from './lang';
import { h2, lead, wrap, PrimaryLink, Rich } from './ui';
import Header, { OFFER_URL } from './Header';
import Footer from './Footer';
import Faq from './Faq';
import Gallery from './Gallery';
import type { SiteMedia, VisualMedia } from '../lib/media';
import LocationMap from './LocationMap';
import { OFFER_3D_URL } from './OfferHead';


// The hero shows the design's own picture (Jano, 3 Dec 2026): the building behind the brick halls. Other renders are
// those already on the site.
const HERO_IMAGE = '/hero.jpg';
const MODEL_IMAGE = '/gallery-4.jpg';
const GALLERY = ['/gallery-8.jpg', '/gallery-9.jpg', '/gallery-10.jpg', '/gallery-1.jpg', '/gallery-3.jpg', '/gallery-7.jpg', '/gallery-4.jpg', '/gallery-5.jpg', '/gallery-6.jpg', '/gallery-2.jpg'];

// The two historical photographs are one scan (public/history.jpg, 1376 x 768): 1905 on the left, 1911 on the right.
function HistoryPhoto({ side, className = '' }: { side: 'left' | 'right'; className?: string }) {
  const left = side === 'left';
  return (
    <div className={`relative overflow-hidden ${left ? 'aspect-[398/650]' : 'aspect-[820/650]'} ${className}`}>
      <img src="/history.jpg" alt={left ? 'Areál továrne na pohľadnici z roku 1905' : 'Budova mlyna a taviarne v roku 1911'} loading="lazy" decoding="async"
        className={`absolute top-[-5.4%] max-w-none grayscale ${left ? 'left-[-16.83%] w-[345.7%]' : 'left-[-62.2%] w-[167.8%]'}`} />
    </div>
  );
}

const year = 'font-bold leading-[1.1] text-white text-[44px] lg:text-[72px]';

// Figma "v3" (desktop 1440) and "HP Mobile - 402w".
const pic = (v: VisualMedia) => ({ src: v.mid, srcSet: `${v.thumb} 480w, ${v.mid} ${Math.round(v.w / 2)}w, ${v.img} ${v.w}w`, thumb: v.thumb });

// site: the pictures Jano ticked in the Studio for the home page's places (app/lib/media.ts); a place with nothing ticked keeps its own file.
export default function HomePage({ site }: { site?: SiteMedia | null }) {
  const hero = site?.hero ? pic(site.hero) : { src: HERO_IMAGE, srcSet: undefined };
  const model = site?.model ? pic(site.model) : { src: MODEL_IMAGE, srcSet: undefined };
  const { t, href } = useLang();
  const selector = href(OFFER_3D_URL); // the 3D inside the site, not the bare selector (Jano, 3 Dec 2026)

  return (
    <div id="top" className={`${googleSans.className} zm-page bg-zm-orange text-black antialiased${FIT_SCREEN ? ' zm-fit' : ''}`}>
      <Header home />
      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1440px] px-[10px] pt-2 lg:px-6 lg:pt-[30px]">
          <h1 className="sr-only">{t.hero.h1}</h1>
          <div className="zm-fit-hero relative hidden h-[974px] lg:block">
            <img src="/site/hero-pattern.svg" alt="" className="absolute inset-0 size-full" />
            <img src="/site/hero-logo.svg" alt="" className="absolute left-0 top-[43px] w-[46.77%]" />
            <img src={hero.src} srcSet={hero.srcSet} sizes="45vw" alt={t.hero.imageAlt} className="zm-fit-hero-img absolute left-[53.23%] top-[34px] h-[776px] w-[44.47%] object-cover object-[78%_50%]" />
            <div className="absolute left-[2.87%] top-[354px] min-h-[275px] w-[43.1%] bg-zm-orange px-[31px] pb-[33px] pt-[26px]">
              <p className="text-[24px] font-bold leading-none">{t.hero.lead}</p>
              <div className="mt-6 flex items-center justify-between gap-6">
                <PrimaryLink href={href(OFFER_URL)}>{t.hero.cta}</PrimaryLink>
                <a href="#projekt" className="text-[24px] font-bold leading-none underline">{t.hero.more}</a>
              </div>
            </div>
          </div>

          <div className="lg:hidden">
            <div className="relative h-[507px]">
              <img src="/site/hero-pattern-m.svg" alt="" className="absolute inset-x-0 top-0 h-[441px] w-full" />
              <img src="/site/hero-logo.svg" alt="" className="absolute left-0 top-[22px] w-full" />
              <img src={hero.src} srcSet={hero.srcSet} sizes="100vw" alt="" className="absolute -right-[10px] left-[53px] top-[202px] h-[305px] w-[calc(100%-43px)] object-cover object-[70%_45%]" />
            </div>
            <div className="px-[10px]">
              <p className="mt-10 text-[20px] font-bold leading-none">{t.hero.lead}</p>
              <a href="#projekt" className="mt-[9px] inline-block text-[20px] font-bold leading-none underline">{t.hero.moreShort}</a>
              <PrimaryLink href={href(OFFER_URL)} className="mt-4 w-full">{t.hero.cta}</PrimaryLink>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="galeria" aria-label="Galéria" className="mx-auto mt-[52px] max-w-[1440px] scroll-mt-[68px] lg:mt-[30px] lg:scroll-mt-[86px] lg:px-6">
          <Gallery images={site?.gallery.length ? site.gallery.map(pic) : GALLERY} alt={t.gallery.imageAlt} />
          <p className="px-5 pt-3 text-[13px] leading-[1.4] opacity-80 lg:px-0">{t.offer.visualNote}</p>
        </section>

        {/* O projekte */}
        <section id="projekt" className="mx-auto mt-[46px] max-w-[1440px] scroll-mt-[70px] lg:mt-[72px] lg:flex lg:justify-between lg:px-6">
          <div className="flex flex-col gap-8 px-5 lg:w-[449px] lg:shrink-0 lg:gap-[104px] lg:px-0">
            <h2 className={h2}>{t.about.title}</h2>
            <div className="flex flex-col gap-5">
              <p className={lead}><Rich text={t.about.text} /></p>
              {t.about.text2 && <p className={lead}><Rich text={t.about.text2} /></p>}
            </div>
          </div>
          <div className="relative mx-[10px] mt-[74px] h-[474px] lg:mx-0 lg:mt-0 lg:h-[845px] lg:w-[48.92%] zm-fit-h">
            <img src="/site/about-pattern.svg" alt="" className="absolute inset-0 hidden size-full lg:block" />
            <img src="/site/about-pattern-m.svg" alt="" className="absolute inset-0 size-full lg:hidden" />
            <div className="absolute left-0 top-[25px] h-[174px] w-[68.85%] bg-zm-neutral lg:hidden" />
            <p className="absolute left-9 top-9 text-[44px] font-bold leading-[1.1] lg:left-[16.3%] lg:top-[74px] lg:text-[72px]">
              {t.about.stat[0]}<br />{t.about.stat[1]}<br />{t.about.stat[2]}
            </p>
          </div>
        </section>

        {/* História */}
        <section id="historia" className="mt-[71px] scroll-mt-[60px] bg-zm-dark lg:mt-[72px] lg:scroll-mt-[70px]">
          <div className="mx-auto max-w-[1440px] pb-[119px] lg:flex lg:items-start lg:px-6 lg:pb-[142px] lg:pt-[187px] zm-fit-history">
            {/* Mobile: the photographs overlap, the years sit on their edges */}
            <div className="relative pt-[78px] lg:hidden">
              <p className={`${year} absolute left-0 top-[49px] z-10 w-[66.4%] text-center`}>1905</p>
              <HistoryPhoto side="left" className="w-[66.4%]" />
              <div className="relative z-10 -mt-[129px] ml-auto w-[71.1%]">
                <HistoryPhoto side="right" />
                <p className={`${year} absolute inset-x-0 -bottom-4 text-center`}>1911</p>
              </div>
            </div>

            <div className="relative hidden w-[53%] shrink-0 lg:block">
              <div className="relative w-[41.3%]">
                <HistoryPhoto side="left" />
                <p className={`${year} absolute -bottom-[37px] left-0`}>1905</p>
              </div>
              <div className="absolute left-[48.1%] top-0 w-[49.6%]">
                <p className={`${year} relative z-10`}>1911</p>
                <HistoryPhoto side="right" className="-mt-[27px]" />
                <img src="/site/logo-cutout.svg" alt="" className="mt-[94px] h-[62px] w-[207px] opacity-10" />
              </div>
            </div>

            <div className="mt-[102px] flex flex-col gap-8 px-5 text-zm-neutral lg:ml-[6.03%] lg:mt-0 lg:w-[449px] lg:gap-[104px] lg:px-0">
              <h2 className={h2}>{t.history.title}</h2>
              <div className="flex flex-col gap-[1.2em] text-[20px] leading-[1.2] lg:text-[24px]">
                {t.history.paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
              </div>
            </div>
          </div>
        </section>

        {/* Unikátne priestory + lokalita */}
        <section id="lokalita" className="scroll-mt-[60px] pt-16 lg:scroll-mt-[70px] lg:pt-[72px]">
          <div className={`${wrap} flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-6`}>
            <h2 className={`${h2} lg:max-w-[449px]`}>{t.spaces.title}</h2>
            <div className={`flex flex-col gap-[1.1em] ${lead}`}>
              {t.spaces.paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
            </div>
          </div>
          <div className="relative mt-16 lg:mt-[68px]">
            <LocationMap className="h-[603px] w-full lg:h-[1047px] zm-fit-map" />
            <div className="pointer-events-none relative z-10 mx-auto max-w-[1440px] px-5 lg:absolute lg:inset-0 lg:px-6">
              <div className="pointer-events-auto relative zm-fit-card -mt-[66px] flex flex-col gap-8 bg-zm-dark p-8 text-zm-neutral lg:mt-[235px] lg:w-[447px] lg:gap-[104px]">
                <h3 className="text-[40px] font-bold uppercase leading-none tracking-[-1.2px] lg:text-[52px] lg:tracking-[-1.56px]">
                  {t.walk.title[0]} <br className="hidden lg:block" />{t.walk.title[1]}
                </h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-[14px] leading-[1.1] lg:block lg:text-[16px]">
                  {t.walk.places.map((p) => (
                    <li key={p.name} className="flex flex-col gap-3 border-b border-zm-neutral py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
                      <span className="font-medium">{p.name}</span>
                      <span className="whitespace-nowrap">{p.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3D model */}
        <section className="mx-auto mt-20 max-w-[1440px] lg:mt-[158px] lg:grid lg:grid-cols-2 lg:gap-6 lg:px-6">
          <div className="hidden flex-col gap-8 lg:flex lg:max-w-[449px]">
            <h2 className={h2}>{t.model.title[0]}<br />{t.model.title[1]}</h2>
            <p className={`${lead} max-w-[332px]`}><Rich text={t.model.text} /></p>
          </div>
          <div className="relative h-[700px] lg:-mr-6 lg:h-[868px] zm-fit-h zm-fit-edge">
            <img src={model.src} srcSet={model.srcSet} sizes="(min-width: 1024px) 50vw, 100vw" alt={t.model.imageAlt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-x-0 top-0 h-[260px] bg-gradient-to-b from-black/55 to-transparent lg:hidden" />
            <h2 className="absolute inset-x-5 top-10 text-center text-[40px] font-bold uppercase leading-[1.1] tracking-[-1.2px] text-white lg:hidden">
              {t.model.title[0]} {t.model.title[1]}
            </h2>
            <div className="absolute inset-x-5 bottom-11 lg:inset-x-0 lg:bottom-auto lg:top-1/2 lg:flex lg:-translate-y-1/2 lg:justify-center">
              <PrimaryLink href={selector} className="w-full lg:w-auto">{t.model.cta}</PrimaryLink>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={`${wrap} mt-20 lg:mt-[71px]`}>
          <h2 className={h2}>{t.faq.title[0]}<br />{t.faq.title[1]}</h2>
          <div className="mt-[52px] flex flex-col gap-[52px] lg:mt-[104px]">
            {t.faq.groups.map((g) => (
              <div key={g.title} className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
                <h3 className="text-[24px] font-bold uppercase leading-[1.15] tracking-[-0.72px] lg:max-w-[260px] lg:flex-1">{g.title}</h3>
                <div className="flex flex-col gap-2 lg:ml-auto lg:w-[49.14%]">
                  {g.items.map((f) => <Faq key={f.q} question={f.q} answer={f.a ?? t.faq.pending} />)}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
