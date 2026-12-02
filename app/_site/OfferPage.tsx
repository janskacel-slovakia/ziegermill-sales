'use client';

import { googleSans } from './font';
import Header from './Header';
import Footer from './Footer';
import OfferHead from './OfferHead';
import OfferTable from './OfferTable';
import type { Unit } from './offer';

// Figma "ponuka byvania - tabulka" (desktop 1440) and "Mobile - ponuka byvania - tabulka" (402).
export default function OfferPage({ units }: { units?: Unit[] }) {
  return (
    <div className={`${googleSans.className} zm-page bg-zm-orange text-black antialiased`}>
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 pb-7 pt-8 lg:px-7 lg:pb-[134px] lg:pt-[49px]">
        <OfferHead view="table" />
        <div className="mt-8 lg:mt-[51px]">
          <OfferTable initial={units} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
