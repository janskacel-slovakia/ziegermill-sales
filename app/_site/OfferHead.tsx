'use client';

import { useLang } from './lang';
import { OFFER_URL } from './Header';

export const OFFER_3D_URL = '/cennik/3d';
// "3D" on a unit: the 3D page with that unit asked for
export const unit3dUrl = (unitId: string) => `${OFFER_3D_URL}?unit=${encodeURIComponent(unitId)}`;

// The offer pages' head (Figma "ponuka byvania - 3D" / "- tabulka"): the title and the "3D zobrazenie | Tabuľka" switch.
export default function OfferHead({ view }: { view: '3d' | 'table' }) {
  const { t, href } = useLang();
  const tab = 'flex flex-1 items-center justify-center whitespace-nowrap p-4 text-[16px] font-bold uppercase leading-none lg:flex-none lg:py-[18px] lg:text-[20px] lg:tracking-[-0.6px]';
  const on = `${tab} bg-white text-black`;
  const off = `${tab} text-white hover:bg-white/10`;

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
      <h1 className="text-[40px] font-bold uppercase leading-none tracking-[-1.2px] lg:-ml-[3px] lg:text-[72px] lg:tracking-[-2.16px]">{t.offer.title}</h1>
      <nav aria-label={t.offer.title} className="flex bg-zm-dark p-[10px]">
        {view === '3d' ? <span aria-current="page" className={on}>{t.offer.view3d}</span> : <a href={href(OFFER_3D_URL)} className={off}>{t.offer.view3d}</a>}
        {view === 'table' ? <span aria-current="page" className={on}>{t.offer.viewTable}</span> : <a href={href(OFFER_URL)} className={off}>{t.offer.viewTable}</a>}
      </nav>
    </div>
  );
}
