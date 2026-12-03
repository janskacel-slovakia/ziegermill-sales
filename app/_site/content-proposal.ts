import { content, type Content } from './content';

// Proposed Slovak texts from the review of 2 Dec 2026 (docs/website-texts-review-2026-12-02.md). Not live: shown only
// in the right-hand frame of /porovnanie (see lang.ts). Once Jano approves a section, its text moves into content.ts
// and leaves this file.
const SK = content.SK;

export const proposalSK: Content = {
  ...SK,
  nav: { ...SK.nav, offer: 'Ponuka' }, // 'Ponuka' everywhere (Jano, 3 Dec): menu, the price list's heading, the hero button
  hero: {
    ...SK.hero,
    lead: 'Ateliéry a loftové byty v Petržalke, pár krokov od stanice s priamym vlakom do Viedne. Továrenská architektúra Heinricha Ziegera zo začiatku 20. storočia sa vracia v novej podobe.',
    cta: 'Pozrieť ponuku',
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
  // FAQ (3 Dec, Jano): the pre-sale questions are out, sales start with the launch. Answers come from the contract drafts of
  // 16 Nov 2026 (reservation, future purchase, purchase) and Jano's word; no answer is missing since 3 Dec (permanent residence: only the one sentence in the first answer, his choice to drop the question; monthly costs dropped, not known in advance).
  // Sums and dates in the answers are the drafts' bracketed values - check them against the signed versions before going live.
  // Mortgage (Jano, 3 Dec): contracted mortgage banks are still being arranged, nothing agreed yet - name them in the
  // mortgage answer only once he says they are agreed.
  faq: {
    ...SK.faq,
    groups: [
      { title: 'Ateliér alebo byt', items: [
        { q: 'Aký je rozdiel medzi ateliérom a bytom?', a: 'Na pohľad ani na život v nich rozdiel nenájdete – rovnaký štandard, rovnaké materiály, ten istý dom. **Líšia sa len zápisom v katastri:** byt je zapísaný ako byt, ateliér ako nebytový priestor s označením ateliér. Územný plán v tejto lokalite dovoľuje len niekoľko bytov, preto je väčšina jednotiek ateliérmi. Prihlásenie na trvalý pobyt v ateliéri závisí od mestskej časti.' },
        { q: 'Môžem ateliér prenajímať alebo v ňom podnikať?', a: 'Áno, oboje. Ateliér môžete užívať sami, prenajímať, aj v ňom podnikať.' },
      ] },
      { title: 'Kúpa a platby', items: [
        { q: 'Ako prebieha kúpa krok za krokom?', a: 'V troch krokoch. **Rezervácia:** podpíšete rezervačnú zmluvu a zaplatíte rezervačný poplatok. **Zmluva o budúcej kúpnej zmluve:** nasleduje do 30 dní, najskôr však po začatí výstavby, a s ňou prvá časť ceny. **Kúpna zmluva:** po kolaudácii doplatíte zvyšok, podpíšeme kúpnu zmluvu a jednotku vám odovzdáme.' },
        { q: 'Koľko sa platí pri rezervácii a pri podpise zmluvy?', a: 'Rezervačný poplatok je **5 000 €** a celý sa započíta do kúpnej ceny. Pri zmluve o budúcej kúpnej zmluve sa platí **20 % z ceny**, zvyšok až po kolaudácii.' },
        { q: 'Sú ceny v cenníku s DPH?', a: 'Áno, ceny sú **vrátane DPH** a zahŕňajú aj štandard vybavenia. Parkovacie miesto sa kupuje samostatne.' },
        { q: 'Môžem kúpu financovať hypotékou?', a: 'Áno. **Banky bežne financujú byty aj ateliéry.** Úver si môžete vybaviť v banke podľa vlastného výberu a my k tomu poskytneme potrebnú súčinnosť vrátane zriadenia záložného práva v prospech vašej banky.' },
      ] },
      { title: 'Stavba a štandard', items: [
        { q: 'Kedy sa začne stavať a kedy sa bude odovzdávať?', a: 'O kolaudáciu plánujeme požiadať **do polovice roka 2029**. Jednotky odovzdávame po kolaudácii a podpise kúpnej zmluvy. Začiatok výstavby oznámime.' },
        { q: 'V akom stave jednotku dostanem?', a: 'V **dokončenom štandarde**, takže sa nemusíte púšťať do stavebných úprav. Presný popis materiálov a vybavenia je prílohou zmluvy. Pri ateliéroch s galériou je galéria v cene.' },
        { q: 'Môžem si upraviť dispozíciu alebo materiály?', a: 'Áno, o **klientske zmeny** môžete požiadať v termínoch, ktoré vám oznámime. Meniť sa nedajú nosné konštrukcie, fasáda, okná a hlavné rozvody. Zmeny sa oceňujú samostatne.' },
        { q: 'Ako sa bude kúriť a chladiť?', a: 'Teplo dodáva **tepelné čerpadlo** a do miestností ide podlahovým vykurovaním. V lete tá istá podlaha chladí.' },
      ] },
      { title: 'Parkovanie a dom', items: [
        { q: 'Ako je riešené parkovanie?', a: 'Parkovacie miesta sú v **podzemnej garáži** a pri dome. Kupujú sa samostatne k jednotke; voľné miesta a ceny vám pošleme na požiadanie.' },
        { q: 'Dá sa v garáži nabíjať elektromobil?', a: 'Áno, s nabíjaním elektromobilov sa v podzemnej garáži počíta. Podrobnosti upresníme.' },
        { q: 'Čo bude na prízemí?', a: 'Priestory pre obchody a služby, aby dom žil aj pre okolie. Konkrétne prevádzky predstavíme postupne.' },
      ] },
      { title: 'Obhliadka', items: [
        { q: 'Môžem si jednotku pozrieť vopred?', a: 'Áno. Do prvých ateliérov a bytu môžete vojsť už dnes v **3D prechádzke** priamo na tejto stránke. Radi vám projekt predstavíme aj osobne – nechajte nám kontakt a ozveme sa.' },
      ] },
    ],
  },
  contact: { ...SK.contact, title: ['Chcete si dohodnúť', 'stretnutie?'] },
  form: {
    ...SK.form,
    title: ['Ozveme', 'sa vám'],
    text: 'Nechajte nám kontakt a ozveme sa vám s ponukou, ktorá vás zaujíma.',
    unitText: 'Nechajte nám kontakt a ozveme sa vám.',
  },
  offer: {
    ...SK.offer,
    title: 'Ponuka',
    cols: { ...SK.offer.cols, area: 'Interiér', exterior: 'Balkón' }, // two columns, no total (Jano, 3 Dec; there are no terraces)
    facts: { ...SK.offer.facts, area: 'Interiér', exterior: 'Balkón' },
    outside: 'balkón',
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
