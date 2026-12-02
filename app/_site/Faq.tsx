'use client';
/* eslint-disable @next/next/no-img-element */

import { useId, useState } from 'react';
import { Rich } from './ui';

// Figma "FAQ": Closed (beige) and Open (white), both with the brown 4 px underline.
export default function Faq({ question, answer, defaultOpen = false }: { question: string; answer: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`border-b-4 border-zm-dark text-zm-dark ${open ? 'bg-white' : 'bg-zm-neutral'}`}>
      <h4>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={id}
          className="flex min-h-[64px] w-full items-center gap-4 p-4 text-left text-[18px] font-medium leading-[1.25] lg:gap-6">
          <span className="min-w-0 flex-1">{question}</span>
          <img src={open ? '/site/collapse.svg' : '/site/expand.svg'} alt="" width={32} height={32} className="size-8 shrink-0 self-start" />
        </button>
      </h4>
      <div id={id} hidden={!open} className="pb-6 pl-4 pr-[52px] text-[16px] leading-[1.4]">
        <Rich text={answer} />
      </div>
    </div>
  );
}
