import { content, type Content } from './content';

// Proposed Slovak texts from the review of 2 Dec 2026 (docs/website-texts-review-2026-12-02.md). Not live: shown only
// in the right-hand frame of /porovnanie (see lang.ts). Once Jano approves a section, its text moves into content.ts
// and leaves this file.
const SK = content.SK;

export const proposalSK: Content = {
  ...SK,
  nav: { ...SK.nav, offer: 'Cenník' },
  hero: {
    ...SK.hero,
    lead: 'Ateliéry a loftové byty v Petržalke, 7 minút pešo od stanice s priamym vlakom do Viedne. Stavba podľa továrenskej architektúry Heinricha Ziegera z rokov 1909 – 1912: 37 jednotiek od 33 do 152 m², na horných podlažiach so stropmi vysokými vyše 5 metrov.',
    cta: 'Pozrieť cenník',
    h1: 'Ziegermill – ateliéry a loftové byty v Petržalke, Bratislava',
  },
  about: {
    ...SK.about,
    text: 'Ziegermill v Petržalke má 34 ateliérov a 3 byty na 2. až 6. podlaží, od jednoizbových s 33 m² po štvorizbové lofty so 152 m². **Na 4. až 6. podlaží sú priestory vysoké 5,15 až 5,50 m s galériou; okná siahajú cez celú výšku.** Stropy a obvodové steny sú z priznaného železobetónu. 26 jednotiek má balkón. **Hliníkové okná s trojsklom a vonkajšími žalúziami, podlahové kúrenie, garáž a pivničné kobky v podzemí, obchody a služby na prízemí.**',
  },
  history: {
    ...SK.history,
    paragraphs: [
      '**Petržalská smaltovňa vznikla v roku 1899** ako továreň Petra Westena na smaltovaný riad.',
      'Keď pôvodné haly zničil požiar, nové navrhol v roku 1909 nemecký továrenský architekt **Heinrich Zieger** (1873 – 1943) a do roku 1912 ich zo železobetónu postavila firma Wayss & Freytag. Areál patril k najväčším železobetónovým stavbám vtedajšej monarchie.',
      '**Na mieste nášho domu stál sklad, mlyn na sklovinu a taviareň smaltu – odtiaľ meno Ziegermill.** Nová stavba drží ich tvar a tehlovú fasádu. Po vojne sa závod stal súčasťou Matadoru; miestni ho dodnes volajú Matadorka.',
    ],
  },
  spaces: {
    title: 'Lokalita Petržalka',
    paragraphs: [
      '**Zo Ziegermill ste za 7 minút pešo na stanici Bratislava-Petržalka, odkiaľ ide každú hodinu priamy vlak do Viedne – cesta trvá asi hodinu.** Do centra Bratislavy je to autom či autobusom pár minút.',
      'Dom stojí v bývalom továrenskom areáli Matadorka, ktorý sa mení na novú mestskú štvrť. **Nová stavba drží tvar a tehlovú fasádu pôvodnej Ziegerovej budovy;** nadstavba a prístavba sú od nej odlíšené svetlou omietkou.',
    ],
  },
  walk: {
    ...SK.walk,
    places: [
      { name: 'Vienna Gate (Tesco Expres, lekáreň, dm)', time: '5 min.' },
      { name: 'Kúpalisko Matadorka (letné)', time: '5 min.' },
      { name: 'Stanica Petržalka (vlak do Viedne)', time: '7 min.' },
      { name: 'Tesco, Hálova', time: '17 min.' },
      { name: 'Sad Janka Kráľa', time: '30 min.' },
      { name: 'Bratislavský hrad', time: '50 min.' },
    ],
  },
  model: {
    ...SK.model,
    title: ['Prejdite', 'sa vaším budúcim priestorom'],
    text: '**Vyberte si jednotku priamo v 3D modeli domu** a pozrite sa, kde leží a kam má výhľad. Prvé ateliéry a byt si už môžete prejsť zvnútra, ďalšie pribúdajú.',
  },
  contact: { ...SK.contact, title: ['Chcete si dohodnúť', 'stretnutie?'] },
  form: {
    ...SK.form,
    title: ['Ozveme', 'sa vám'],
    text: 'Nechajte nám kontakt. Ozveme sa vám a pošleme podklady k jednotkám, ktoré vás zaujímajú.',
  },
  offer: {
    ...SK.offer,
    title: 'Ateliéry a byty',
    cols: { ...SK.offer.cols, area: 'Plocha interiéru' },
    walk: 'Prejsť sa v 3D',
    standardTitle: 'Stropy a obvodové steny z priznaného železobetónu, vysoké okná s trojsklom, podlahové kúrenie.',
  },
};
