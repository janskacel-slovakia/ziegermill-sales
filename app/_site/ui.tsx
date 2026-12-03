import React from 'react';

// "**bold**" runs of the design's copy. A line break typed in the text is kept (3 Dec, for steps in an answer).
export function Rich({ text }: { text: string }) {
  return (
    <span className="whitespace-pre-line">
      {text.split('**').map((part, i) => (i % 2 ? <strong key={i} className="font-bold">{part}</strong> : <React.Fragment key={i}>{part}</React.Fragment>))}
    </span>
  );
}

// Figma "Button / Primary": desktop 20 px hugging its text, mobile 18 px full width with the arrow at the right.
const primary =
  'inline-flex items-center justify-between gap-[10px] bg-zm-blue p-6 text-[18px] font-bold uppercase leading-none tracking-[-0.36px] text-white transition-colors hover:bg-[#28809f] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-not-allowed disabled:opacity-60 lg:justify-start lg:text-[20px] lg:tracking-[-0.6px]';

export function Arrow() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/site/arrow-right.svg" alt="" width={24} height={24} className="size-6 shrink-0" />;
}

export function PrimaryLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={`${primary} ${className}`}>
      <span className="whitespace-nowrap">{children}</span>
      <Arrow />
    </a>
  );
}

export function PrimaryButton({ children, className = '', ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} className={`${primary} ${className}`}>
      <span className="whitespace-nowrap">{children}</span>
      <Arrow />
    </button>
  );
}

// Section titles: 72 px on desktop, 52 px on mobile.
export const h2 = 'text-[52px] font-bold uppercase leading-none tracking-[-1.56px] lg:text-[72px] lg:tracking-[-2.16px]';
// Running text: 24 px on desktop, 20 px on mobile.
export const lead = 'text-[20px] leading-[1.2] lg:text-[24px] lg:leading-[1.1]';
// Page gutter: 24 px on desktop, 20 px on mobile, capped at the design's 1440 px.
export const wrap = 'mx-auto w-full max-w-[1440px] px-5 lg:px-6';
