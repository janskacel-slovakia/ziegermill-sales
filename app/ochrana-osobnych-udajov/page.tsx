import type { Metadata } from 'next';
import React from 'react';
import { googleSans } from '../_site/font';
import Header from '../_site/Header';
import Footer from '../_site/Footer';
import { pageMeta } from '../lib/site';
import { company } from '../_site/content';

export const metadata: Metadata = pageMeta({
  title: 'Ochrana osobných údajov',
  description: 'Ako Ziegermill spracúva osobné údaje návštevníkov webu a záujemcov o bývanie.',
  path: '/ochrana-osobnych-udajov',
  languages: false, // Slovak only
});

// Figma "TEXT stránka". The wording is the designers' placeholder (bracketed gaps, and their section 3 was
// unrelated filler, left out here) - the final text has to come from the company's lawyer.
type Block = { h?: string; p: React.ReactNode };
const sections: { title: string; blocks: Block[] }[] = [
  {
    title: '1. Kto spracúva Vaše osobné údaje?',
    blocks: [
      { p: <>Prevádzkovateľom je {company.name}, so sídlom {company.address}, IČO {company.ico}, zapísaná v registri: {company.register} (ďalej „my“ alebo „prevádzkovateľ“).</> },
      { p: <>Vo veciach ochrany osobných údajov nás môžete kontaktovať na [kontaktný e-mail] alebo písomne na adrese nášho sídla. Do predmetu e-mailu môžete uviesť „Ochrana osobných údajov“.</> },
    ],
  },
  {
    title: '2. Na koho sa tieto zásady vzťahujú?',
    blocks: [
      { p: <>Tieto zásady vysvetľujú spracúvanie osobných údajov návštevníkov nášho webu [webová adresa] a fyzických osôb, ktoré nás kontaktujú alebo zastupujú našich zákazníkov, záujemcov, dodávateľov a iných obchodných partnerov. Patrí sem aj komunikácia so zástupcami právnických osôb, orgánov verejnej správy a ďalších organizácií pri príprave cenových ponúk, objednávok, zmlúv a pri ich plnení.</> },
      { p: <>Obchodné meno, sídlo alebo IČO právnickej osoby samy osebe nie sú osobnými údajmi fyzickej osoby. Meno jej zástupcu, pracovný e-mail umožňujúci určiť konkrétnu osobu, telefón, funkcia alebo podpis však osobnými údajmi byť môžu. Ochrana podľa GDPR sa vzťahuje aj na tieto údaje v pracovnom a obchodnom kontexte.</> },
    ],
  },
  {
    title: '3. Na aké účely a na akom právnom základe údaje používame?',
    blocks: [
      { h: 'Vybavenie dopytu a obchodná spolupráca', p: <>Osobné údaje kontaktných osôb používame na zodpovedanie dopytov, dohodnutie rokovania, prípravu cenových ponúk, objednávok a zmlúv, overenie oprávnenia zastupovať organizáciu, koordináciu dodávok a služieb a komunikáciu súvisiacu s konkrétnym dopytom alebo obchodnou spoluprácou.</> },
      { p: <>Právnym základom je oprávnený záujem podľa čl. 6 ods. 1 písm. f) GDPR. Týmto záujmom je účelná komunikácia s organizáciami a riadne vytváranie a plnenie obchodných vzťahov.</> },
      { p: <>Oprávnený záujem uplatňujeme len vtedy, ak je spracúvanie nevyhnutné a nad týmto záujmom neprevažujú Vaše záujmy alebo základné práva a slobody.</> },
      // 3 Dec 2026: the form's second, optional tick-box (leads.newsletter). Draft wording, for the lawyer like the rest.
      { h: 'Novinky zo stavby a zmeny v ponuke', p: <>Ak vo formulári zaškrtnete, že chcete dostávať novinky, budeme Vám na uvedený e-mail posielať informácie o priebehu stavby a o zmenách v ponuke projektu Ziegermill. Na tento účel používame Vaše meno a e-mailovú adresu.</> },
      { p: <>Právnym základom je Váš súhlas podľa čl. 6 ods. 1 písm. a) GDPR. Súhlas je dobrovoľný, nie je podmienkou odoslania formulára a môžete ho kedykoľvek odvolať – odkazom v každom zaslanom e-maile alebo správou na kontakt uvedený v bode 1. Odvolanie súhlasu nemá vplyv na zákonnosť spracúvania pred jeho odvolaním.</> },
      { h: 'Účtovné a zákonné povinnosti', p: <>Údaje v účtovných dokladoch a súvisiacich evidenciách spracúvame na vedenie účtovníctva, preukázanie obchodných prípadov a plnenie súvisiacich zákonných povinností.</> },
      { p: <>Právnym základom je čl. 6 ods. 1 písm. c) GDPR, najmä v spojení so zákonom č. 431/2002 Z. z. o účtovníctve.</> },
      { h: 'Ochrana práv a bezpečnosť', p: <>V potrebnom rozsahu spracúvame údaje aj na preukazovanie, uplatňovanie alebo obhajovanie právnych nárokov a na ochranu webu a informačných systémov pred zneužitím.</> },
      { p: <>Právnym základom je čl. 6 ods. 1 písm. f) GDPR. Oprávnenými záujmami sú ochrana našich práv, bezpečnosť komunikácie a spoľahlivá prevádzka služieb.</> },
      { h: 'Vybavovanie žiadostí podľa GDPR', p: <>Osobné údaje spracúvame na vybavovanie Vašich žiadostí o výkon práv podľa GDPR a na preukázanie ich vybavenia.</> },
      { p: <>Právnym základom je plnenie zákonnej povinnosti podľa čl. 6 ods. 1 písm. c) GDPR.</> },
    ],
  },
];

export default function Privacy() {
  return (
    <div className={`${googleSans.className} zm-page bg-zm-orange text-black antialiased`}>
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 pt-10 lg:grid lg:grid-cols-2 lg:gap-6 lg:px-6 lg:pt-[52px]">
        <div className="lg:max-w-[565px]">
          <h1 className="text-[44px] font-bold leading-none tracking-[-1.32px] lg:text-[72px] lg:tracking-[-2.16px]">Ochrana osobných údajov</h1>
          <p className="mt-6 text-[18px] leading-[1.45] lg:mt-[29px]"><strong className="font-bold">Podľa nariadenia GDPR</strong> (Nariadenie (EÚ) 2016/679) a vnútroštátnym predpisom</p>
        </div>
        <div className="mt-10 flex flex-col gap-[52px] bg-white px-6 py-10 text-zm-dark lg:mt-0 lg:p-[52px]">
          {sections.map((s) => (
            <section key={s.title} className="flex flex-col gap-5">
              <h2 className="text-[24px] font-medium leading-[1.25] tracking-[-0.72px] lg:text-[28px] lg:tracking-[-0.84px]">{s.title}</h2>
              <div className="flex flex-col gap-2 text-[18px] leading-[1.25]">
                {s.blocks.map((b, i) => (
                  <React.Fragment key={i}>
                    {b.h && <h3 className="font-bold">{b.h}</h3>}
                    <p>{b.p}</p>
                  </React.Fragment>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
