import type { Metadata } from 'next';
import { googleSans } from './_site/font';
import Header, { OFFER_URL } from './_site/Header';
import Footer from './_site/Footer';

const HOME = "/";

export const metadata: Metadata = { title: 'Stránka sa nenašla', robots: { index: false, follow: false } };

// A wrong address or a unit that is not in the price list.
export default function NotFound() {
  return (
    <div className={`${googleSans.className} zm-page bg-zm-orange text-black antialiased`}>
      <Header />
      <main className="mx-auto min-h-[50vh] max-w-[1440px] px-5 pb-16 pt-8 lg:px-6 lg:pt-[52px]">
        <h1 className="text-[40px] font-bold uppercase leading-none tracking-[-1.2px] lg:text-[72px] lg:tracking-[-2.16px]">Stránka sa nenašla</h1>
        <p className="mt-6 text-[20px] leading-[1.2] lg:text-[24px]">Adresa, ktorú hľadáte, na našom webe nie je. Skúste ponuku bývania alebo úvodnú stránku.</p>
        <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[20px] font-bold leading-none lg:text-[24px]">
          <a href={OFFER_URL} className="underline">Ponuka bývania</a>
          <a href={HOME} className="underline">Úvodná stránka</a>
        </p>
      </main>
      <Footer />
    </div>
  );
}
