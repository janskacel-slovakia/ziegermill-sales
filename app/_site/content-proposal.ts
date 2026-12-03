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
    lead: 'Ateliéry a loftové byty v Petržalke, pár krokov od stanice s priamym vlakom do Viedne. Továrenská architektúra Heinricha Ziegera zo začiatku 20. storočia sa vracia v novej podobe.',
    cta: 'Pozrieť cenník',
    h1: 'Ziegermill – ateliéry a loftové byty v Petržalke, Bratislava',
  },
  about: {
    ...SK.about,
    text: 'Ziegermill prináša 34 ateliérov a 3 byty – od kompaktných jednoizbových až po veľkorysé lofty s galériou. **Priznaný betón, veľké okná a na horných podlažiach stropy vysoké vyše päť metrov.** Väčšina má balkón, k domu patrí podzemná garáž a živé prízemie s obchodmi a službami.',
    text2: '**Ateliér v Ziegermille si prispôsobíte sebe – na bývanie, na prácu alebo na oboje pod jednou strechou.** Odovzdávame ho v hotovom štandarde, takže sa nemusíte púšťať do stavebných úprav: stačí si doniesť nábytok a vlastný vkus.',
  },
  history: {
    ...SK.history,
    paragraphs: [
      '**Príbeh miesta sa začal v roku 1899**, keď tu Peter Westen založil továreň na smaltovaný riad.',
      'Po požiari pôvodných hál navrhol nové budovy nemecký architekt **Heinrich Zieger** (1873 – 1943). Zo železobetónu ich postavila firma Wayss & Freytag a patrili k najväčším stavbám svojho druhu v celej monarchii.',
      '**Sklad, mlyn a taviareň smaltu dali Ziegermill meno aj tvar.** Nová stavba na ne nadväzuje siluetou a tehlovou fasádou.',
    ],
  },
  spaces: {
    title: 'Lokalita Petržalka',
    paragraphs: [
      '**Na stanicu je to pár minút pešo a priamy vlak vás odvezie do Viedne približne za hodinu.** Centrum Bratislavy máte na skok autom aj MHD.',
      'Bývalý továrenský areál Matadorka sa mení na novú mestskú štvrť. **Ziegermill v nej zachováva to najcennejšie – industriálny charakter a tehlovú tvár pôvodnej Ziegerovej stavby.**',
    ],
  },
  walk: {
    ...SK.walk,
    places: [
      { name: 'Vienna Gate (obchody, lekáreň)', time: '5 min.' },
      { name: 'Kúpalisko Matadorka', time: '5 min.' },
      { name: 'Stanica Petržalka', time: '7 min.' },
      { name: 'Supermarket', time: '17 min.' },
      { name: 'Sad Janka Kráľa', time: '30 min.' },
      { name: 'Bratislavský hrad', time: '50 min.' },
    ],
  },
  model: {
    ...SK.model,
    title: ['Prejdite', 'sa domom skôr, než vyrastie'],
    text: '**Vyberte si jednotku v 3D modeli** a pozrite sa, aký z nej bude výhľad. Do prvých ateliérov a bytu môžete vojsť už dnes, ďalšie pribúdajú.',
  },
  contact: { ...SK.contact, title: ['Chcete si dohodnúť', 'stretnutie?'] },
  form: {
    ...SK.form,
    title: ['Ozveme', 'sa vám'],
    text: 'Nechajte nám kontakt a ozveme sa vám s ponukou, ktorá vás zaujíma.',
  },
  offer: {
    ...SK.offer,
    title: 'Ateliéry a byty',
    cols: { ...SK.offer.cols, area: 'Plocha interiéru' },
    walk: 'Prejsť sa v 3D',
    standardTitle: 'Priznaný betón, veľké okná a lofty s vysokými stropmi.',
  },
};

// --- Jano's own edits on top of the proposal (page /porovnanie, table text_proposals) ---
// A text's key is its path in the Content object: "hero.lead", "history.paragraphs.1", "walk.places.3.name".

export function flatten(obj: unknown, prefix = '', out: Record<string, string> = {}): Record<string, string> {
  if (typeof obj === 'string') out[prefix] = obj;
  else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  }
  return out;
}

export function withEdits(base: Content, edits: Record<string, string>): Content {
  const copy = structuredClone(base) as unknown as Record<string, unknown>;
  for (const [key, value] of Object.entries(edits)) {
    const path = key.split('.');
    let at: Record<string, unknown> | undefined = copy;
    for (const step of path.slice(0, -1)) at = at?.[step] as Record<string, unknown> | undefined;
    const last = path[path.length - 1];
    if (at && typeof at[last] === 'string') at[last] = value; // only texts that exist; an old key is ignored
  }
  return copy as unknown as Content;
}
