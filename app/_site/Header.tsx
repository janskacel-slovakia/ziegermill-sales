'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react';
import { LANGS } from './content';
import { useLang, useLangSync } from './lang';
import { Arrow } from './ui';
import { GALLERY_MENU } from './fit';

export const OFFER_URL = '/cennik';

// Figma "Button / Language": the current language with the others in a small list under (or over) it.
function LanguageButton({ large = false, up = false }: { large?: boolean; up?: boolean }) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);

  const box = large
    ? 'h-[72px] gap-[10px] px-5 text-[18px] tracking-[-0.54px]'
    : 'h-[38px] gap-1 px-[10px] text-[16px] tracking-[-0.32px]';

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Jazyk / Language: ${lang}`}
        className={`flex items-center border-3 border-black font-bold uppercase leading-none text-black ${box}`}
      >
        {lang}
        <img src="/site/chevron-down.svg" alt="" width={24} height={24} className={`size-6 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul role="listbox" className={`absolute left-0 z-10 w-full border-3 border-black bg-zm-neutral ${up ? 'bottom-full -mb-[3px]' : 'top-full -mt-[3px]'}`}>
          {LANGS.filter((l) => l !== lang).map((l) => (
            <li key={l} role="option" aria-selected={false}>
              <button
                type="button"
                onClick={() => { setLang(l); setOpen(false); }}
                className={`block w-full text-left font-bold uppercase leading-none text-black hover:bg-white ${large ? 'px-5 py-4 text-[18px]' : 'px-[10px] py-2 text-[16px]'}`}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Figma "Header": Desktop 70 px, Mobile 60 px with the menu sheet ("Menu open").
export default function Header({ home = false }: { home?: boolean }) {
  const { t, href } = useLang();
  useLangSync();
  const [menu, setMenu] = useState(false);
  const base = home ? '' : href('/');
  const links = [
    // the page's own order (Ivan Vajda, 2 Dec 2026: "O projekte, História, Lokalita")
    ...(GALLERY_MENU ? [{ href: `${base}#galeria`, label: t.nav.gallery }] : []),
    { href: `${base}#projekt`, label: t.nav.project },
    { href: `${base}#historia`, label: t.nav.history },
    { href: `${base}#lokalita`, label: t.nav.location },
  ];

  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [menu]);

  const logo = (cls: string) => (
    <a href={home ? '#top' : href('/')} aria-label="Ziegermill" className={`block shrink-0 ${cls}`}>
      <img src="/site/logo.svg" alt="Ziegermill" width={173} height={52} className="size-full" />
    </a>
  );

  return (
    <header className="sticky top-0 z-40 bg-zm-orange">
      {/* Desktop */}
      <div className="mx-auto hidden h-[70px] max-w-[1440px] items-center px-6 lg:flex">
        {logo('h-[52px] w-[173px]')}
        <div className="ml-10"><LanguageButton /></div>
        <nav className="ml-auto flex items-center gap-8" aria-label="Hlavná navigácia">
          <ul className="flex items-center gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[16px] font-bold uppercase leading-[1.1] tracking-[-0.32px] text-black underline-offset-4 hover:underline">{l.label}</a>
              </li>
            ))}
          </ul>
          <a href={href(OFFER_URL)} className="bg-zm-blue px-4 py-[10px] text-[16px] font-bold uppercase leading-[1.1] tracking-[-0.32px] text-white transition-colors hover:bg-[#28809f]">{t.nav.offer}</a>
        </nav>
      </div>

      {/* Mobile */}
      <div className="flex h-[60px] items-center pl-[10px] pr-1 lg:hidden">
        {logo('h-[39px] w-[131px]')}
        <a href={href(OFFER_URL)} className="ml-auto flex h-[50px] items-center justify-center bg-zm-blue px-4 text-[16px] font-bold uppercase leading-[1.1] tracking-[-0.32px] text-white">{t.nav.offerShort}</a>
        <button type="button" onClick={() => setMenu(true)} aria-label={t.nav.menu} aria-expanded={menu} className="ml-[5px] flex size-[50px] items-center justify-center bg-white">
          <img src="/site/menu.svg" alt="" width={24} height={24} className="size-6 -scale-x-100" />
        </button>
      </div>

      {menu && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setMenu(false)} aria-hidden="true" />
          <div role="dialog" aria-modal="true" aria-label={t.nav.menu} className="fixed inset-x-0 top-0 z-50 bg-zm-neutral px-5 pb-5 pt-[5px] lg:hidden">
            <div className="-ml-[10px] -mr-4 flex h-[50px] items-center justify-between">
              {logo('h-[39px] w-[131px]')}
              <button type="button" onClick={() => setMenu(false)} aria-label={t.nav.close} className="flex size-[50px] items-center justify-center bg-white">
                <img src="/site/close.svg" alt="" width={24} height={24} className="size-6" />
              </button>
            </div>
            <ul className="mt-[52px] flex flex-col items-center gap-8">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setMenu(false)} className="text-[24px] font-bold uppercase leading-[1.1] tracking-[-0.48px] text-black">{l.label}</a>
                </li>
              ))}
            </ul>
            <div className="mt-[52px] flex items-center gap-3">
              <LanguageButton large up />
              <a href={href(OFFER_URL)} className="flex h-[72px] min-w-0 flex-1 items-center justify-between bg-zm-blue px-6 text-[18px] font-bold uppercase leading-none tracking-[-0.54px] text-white">
                <span className="whitespace-nowrap">{t.nav.offer}</span>
                <Arrow />
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
