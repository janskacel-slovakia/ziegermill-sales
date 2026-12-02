'use client';

import { googleSans } from '../_site/font';
import Header from '../_site/Header';
import Footer from '../_site/Footer';
import OfferHead from '../_site/OfferHead';
import OfferTable from '../_site/OfferTable';

// Figma "ponuka byvania - tabulka" (desktop 1440) and "Mobile - ponuka byvania - tabulka" (402).
export default function OfferPage() {
  return (
    <div className={`${googleSans.className} bg-zm-orange text-black antialiased`}>
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 pb-7 pt-8 lg:px-7 lg:pb-[134px] lg:pt-[49px]">
        <OfferHead view="table" />
        <div className="mt-8 lg:mt-[51px]">
          <OfferTable />
        </div>
      </main>
      <Footer />
    </div>
  );
}
