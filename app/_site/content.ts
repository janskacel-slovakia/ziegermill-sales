// Texts of the public site (design: Figma "ZIEGERMILL FINAL WEB").
// SK: approved by Jano on 3 Dec 2026 (the designers' copy, reviewed). EN and DE: translated from it the same day,
// to be proofread by a native speaker.
// `**bold**` marks the bold runs of the design; <Rich> renders them.

export type Lang = 'SK' | 'EN' | 'DE';
export const LANGS: Lang[] = ['SK', 'EN', 'DE'];

type Faq = { q: string; a: string | null };
type FaqGroup = { title: string; items: Faq[] };

export type Content = {
  nav: { gallery: string; project: string; location: string; history: string; offer: string; offerShort: string; menu: string; close: string };
  hero: { lead: string; cta: string; more: string; moreShort: string; h1: string; imageAlt: string };
  gallery: { prev: string; next: string; zoom: string; close: string; imageAlt: string };
  about: { title: string; text: string; text2?: string; stat: [string, string, string] }; // text2: a second paragraph (so far only in the proposal)
  history: { title: string; paragraphs: string[] };
  spaces: { title: string; paragraphs: string[] };
  walk: { title: [string, string]; places: { name: string; time: string }[] };
  model: { title: [string, string]; text: string; cta: string; imageAlt: string };
  faq: { title: [string, string]; pending: string; groups: FaqGroup[] };
  contact: { title: [string, string]; unitTitle: [string, string] };
  form: {
    title: [string, string]; text: string; name: string; email: string; phone: string;
    consent: string; consentLink: string; newsletter: string; submit: string; sending: string; // newsletter: the second, optional consent
    okTitle: [string, string]; okText: string; errTitle: [string, string]; errText: string; close: string;
    required: string; emailInvalid: string; // the fields' "Zabudnuté" state
    unitTitle: string; unitText: string; floorIn: Record<number, string>; // the unit detail's form: {unit}, {floor}
  };
  offer: {
    title: string; view3d: string; viewTable: string; filterFloor: string; filterRooms: string; filterStatus: string; all: string;
    cols: { name: string; floor: string; area: string; exterior: string; rooms: string; orientation: string; price: string };
    status: { available: string; reserved: string; sold: string };
    kind: { atelier: string; flat: string };
    compass: { S: string; J: string; V: string; Z: string }; // the price list's Slovak points of the compass
    sortBy: string; detailShort: string; more: [string, string, string]; // {n}: one, 2-4, 5 and more
    open3d: string; detail: string; loading: string; error: string; empty: string; reset: string; soon: string; back: string;
    // unit detail
    priceVat: string; facts: { floor: string; area: string; layout: string; orientation: string; exterior: string };
    outside: string; roomsLong: string; compassFull: Record<string, string>;
    interested: string; walk: string; download: string; share: string; copied: string; notFound: string;
    standardTitle: string; standardText: string; standardCta: string;
    // the unit page's second section, by the unit's type (floors 2-3, 4-5, 6): {layout} {kind} {floor} {orientation} {balcony}
    intro: Record<'standard' | 'loft' | 'top', { title: string; text: string }>; introBalcony: string; illustrative: string; ownVisual: string;
    // small print (Jano, 3 Dec 2026): under the price list; beside visualisations and the 3D
    priceNote: string; visualNote: string;
    // a unit whose detail page is not switched on yet (Jano, 4 Dec 2026): the price list's label, the page's sentence
    preparing: string; detailSoon: string;
    // the unit's floor plan from the Studio (Jano, 4 Dec 2026): its name, the large view's open and close
    plan: string; planZoom: string; planClose: string;
  };
  footer: { privacy: string };
};

// Slovak: the texts Jano approved on 3 Dec 2026 (the review's proposal with his own edits from /porovnanie).
// FAQ sums and dates come from the contract drafts of 16 Nov 2026 - compare with the signed versions before the launch.
const SK: Content = {
  nav: { gallery: 'Galéria', project: 'O projekte', location: 'Lokalita', history: 'História', offer: 'Ponuka', offerShort: 'Ponuka', menu: 'Menu', close: 'Zavrieť' },
  hero: {
    lead: 'Loftové ateliéry a byty v novej štvrti Petržalky. Industriálna architektúra Heinricha Ziegera zo začiatku 20. storočia sa vracia v novej podobe.',
    cta: 'Pozrieť ponuku',
    more: 'Viac o projekte',
    moreShort: 'Viac',
    h1: 'Ziegermill – ateliéry a loftové byty v Petržalke, Bratislava',
    imageAlt: 'Vizualizácia projektu Ziegermill v Petržalke',
  },
  gallery: { prev: 'Predchádzajúci obrázok', next: 'Ďalší obrázok', zoom: 'Zväčšiť obrázok', close: 'Zavrieť galériu', imageAlt: 'Ziegermill – vizualizácia' },
  about: {
    title: 'O projekte',
    text: 'Ziegermill prináša 34 ateliérov a 3 byty, od kompaktných jednoizbových až po veľkorysé lofty s galériou. **Priznaný betón, obrovské okná, vysoké stropy a presvetlené izby.**',
    stat: ['37', 'ateliérov', 'a bytov'],
    text2: '**Priestory si prispôsobíte na bývanie, na prácu alebo na oboje pod jednou strechou.** Odovzdávame ich v hotovom štandarde, takže sa nemusíte púšťať do stavebných úprav.',
  },
  history: {
    title: 'História',
    paragraphs: [
      '**Príbeh miesta sa začal v roku 1899**, keď tu Peter Westen založil továreň na smaltovaný riad.',
      'Po požiari pôvodných hál navrhol nové budovy nemecký architekt **Heinrich Zieger** (1873 – 1943). Železobetónovú kostru postavila firma Wayss & Freytag, fasády boli z okrových tehál z neďalekej Durvayovej tehelne. Areál patril k najväčším železobetónovým stavbám Rakúsko-Uhorska.',
      '**Sklad, mlyn a taviareň smaltu dali projektu jeho meno aj tvár.**',
    ],
  },
  spaces: {
    title: 'Nová štvrť Petržalky',
    paragraphs: [
      'Do centra mesta je to na skok autom aj MHD. **Na stanicu je to pár minút pešo a priamy vlak vás do Viedne odvezie za hodinu.**',
      'Bývalý industriálny areál Matadorka prechádza postupnou revitalizáciou a mení sa na novú mestskú štvrť. **Ziegermill v nej zachováva industriálny charakter a tehlovú tvár pôvodnej stavby.**',
    ],
  },
  walk: {
    title: ['Pešo.', 'Na skok.'],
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
    title: ['Prejdite', 'sa bytmi skôr, ako budova vyrastie'],
    text: '**Vyberte si jednotku v plne interaktívnom 3D modeli** a pozrite sa, ako bude vyzerať zariadená a aký z nej bude výhľad.',
    cta: 'Vstúpte do 3D modelu',
    imageAlt: 'Interiér ateliéru v Ziegermill – vizualizácia',
  },
  faq: {
    title: ['Odpovede', 'na vaše otázky'],
    pending: 'Odpoveď pripravujeme.',
    groups: [
      {
        title: 'Ateliér alebo byt',
        items: [
          {
            q: 'Aký je rozdiel medzi ateliérom a bytom?',
            a: 'Na pohľad ani na život v nich rozdiel nenájdete – rovnaký štandard, rovnaké materiály, ten istý dom. **Líšia sa len zápisom v katastri:** byt je zapísaný ako byt, ateliér ako nebytový priestor s označením ateliér. Územný plán v tejto lokalite dovoľuje len niekoľko bytov, preto je väčšina jednotiek ateliérmi. Prihlásenie na trvalý pobyt v ateliéri závisí od mestskej časti.',
          },
          { q: 'Môžem ateliér prenajímať alebo v ňom podnikať?', a: 'Áno, oboje. Ateliér môžete užívať sami, prenajímať, aj v ňom podnikať.' },
        ],
      },
      {
        title: 'Kúpa a financovanie',
        items: [
          {
            q: 'Ako prebieha kúpa krok za krokom?',
            a: 'V troch krokoch:\n**1. Rezervácia:** podpíšete rezervačnú zmluvu a zaplatíte rezervačný poplatok.\n**2. Zmluva o budúcej kúpnej zmluve:** nasleduje do 30 dní, najskôr však po začatí výstavby, a s ňou prvá časť ceny.\n**3. Kúpna zmluva:** po kolaudácii doplatíte zvyšok, podpíšeme kúpnu zmluvu a jednotku vám odovzdáme.',
          },
          {
            q: 'Koľko sa platí pri rezervácii a pri podpise zmluvy?',
            a: 'Rezervačný poplatok je **5 000 €** a celý sa započíta do kúpnej ceny. Pri zmluve o budúcej kúpnej zmluve sa platí **20 % z ceny**, zvyšok až po kolaudácii.',
          },
          {
            q: 'Sú ceny v cenníku s DPH?',
            a: 'Áno, ceny sú **vrátane DPH** a zahŕňajú aj štandard vybavenia. Parkovacie miesto sa kupuje samostatne.',
          },
          {
            q: 'Môžem kúpu financovať hypotékou?',
            a: 'Áno. **Banky bežne financujú byty aj ateliéry.** Úver si môžete vybaviť v banke podľa vlastného výberu a my k tomu poskytneme potrebnú súčinnosť vrátane zriadenia záložného práva v prospech vašej banky.',
          },
        ],
      },
      {
        title: 'Stavba a štandard',
        items: [
          {
            q: 'Kedy sa začne stavať a kedy sa bude odovzdávať?',
            a: 'O kolaudáciu plánujeme požiadať **do polovice roka 2029**. Jednotky odovzdávame po kolaudácii a podpise kúpnej zmluvy. Začiatok výstavby oznámime.',
          },
          {
            q: 'V akom stave jednotku dostanem?',
            a: 'V **dokončenom štandarde**, takže sa nemusíte púšťať do stavebných úprav. Presný popis materiálov a vybavenia nájdete na stránke konkrétneho priestoru. Pri ateliéroch s galériou je galéria v cene.',
          },
          {
            q: 'Môžem si upraviť dispozíciu alebo materiály?',
            a: 'Áno, o **klientske zmeny** môžete požiadať v termínoch určených v zmluve. Meniť sa nedajú nosné konštrukcie, fasáda, okná a hlavné rozvody. Zmeny sa oceňujú samostatne, pokiaľ nie sú súčasťou bezplatnej zmeny v rámci ponúkaného štandardu.',
          },
          {
            q: 'Ako sa bude kúriť a chladiť?',
            a: 'Teplo dodáva **tepelné čerpadlo** a do miestností ide podlahovým vykurovaním. V lete tá istá podlaha chladí. Loftové ateliéry a byty s vysokými stropmi a galériou rátajú aj s prídavnou klimatizáciou.',
          },
        ],
      },
      {
        title: 'Parkovanie a dom',
        items: [
          {
            q: 'Ako je riešené parkovanie?',
            a: 'Parkovacie miesta sú v **podzemnej garáži** aj vonku pri dome. Kupujú sa samostatne k jednotke; voľné miesta a ceny vám pošleme na požiadanie.',
          },
          { q: 'Dá sa v garáži nabíjať elektromobil?', a: 'Áno, s nabíjaním elektromobilov sa v podzemnej garáži počíta. Podrobnosti upresníme.' },
          { q: 'Čo bude na prízemí?', a: 'Priestor pre služby. Konkrétnu prevádzku predstavíme včas.' },
        ],
      },
      {
        title: 'Obhliadka',
        items: [
          {
            q: 'Môžem si jednotku pozrieť vopred?',
            a: 'Áno. Do ateliérov a bytov môžete vojsť už dnes v **3D prechádzke** priamo na tejto stránke. Radi vám projekt predstavíme aj osobne – nechajte nám kontakt a ozveme sa.',
          },
        ],
      },
    ],
  },
  contact: { title: ['Chcete vedieť viac?', 'Ozvite sa nám.'], unitTitle: ['Alebo nás', 'kontaktujte priamo'] },
  form: {
    title: ['Alebo nám', 'nechajte kontakt'],
    text: 'Nechajte nám kontakt a ozveme sa vám s aktuálnou ponukou a odpoveďami na vaše otázky. Ak chcete, budeme vám posielať aj novinky.',
    name: 'Meno a priezvisko',
    email: 'E-mail',
    phone: 'Telefónne číslo',
    consent: 'Súhlasím so spracovaním osobných údajov za účelom kontaktovania ohľadom projektu Ziegermill.',
    consentLink: 'Viac informácií',
    newsletter: 'Chcem e-mailom dostávať novinky.',
    submit: 'Odoslať záujem',
    sending: 'Odosielam…',
    okTitle: ['Ďakujeme', 'za váš záujem'],
    okText: 'Váš kontakt sme prijali. **Naše obchodné oddelenie sa vám čoskoro ozve.**',
    errTitle: ['Niečo sa', 'pokazilo'],
    errText: 'Skúste znovu vyplniť formulár.',
    close: 'Zavrieť',
    required: 'Toto pole je povinné vyplniť',
    emailInvalid: 'Zadajte platnú e-mailovú adresu',
    unitTitle: 'Máte záujem o {unit} na {floor} podlaží?',
    unitText: 'Nechajte nám kontakt a ozveme sa vám.',
    floorIn: { 1: 'prvom', 2: 'druhom', 3: 'treťom', 4: 'štvrtom', 5: 'piatom', 6: 'šiestom' },
  },
  offer: {
    title: 'Ponuka',
    view3d: '3D zobrazenie',
    viewTable: 'Tabuľka',
    filterFloor: 'Podlažie',
    filterRooms: 'Počet izieb',
    filterStatus: 'Stav',
    all: 'Všetky',
    cols: {
      name: 'Názov jednotky',
      floor: 'Podlažie',
      area: 'Interiér',
      exterior: 'Balkón',
      rooms: 'Počet izieb',
      orientation: 'Orientácia',
      price: 'Cena',
    },
    status: { available: 'Voľný', reserved: 'Rezervovaný', sold: 'Predaný' },
    kind: { atelier: 'Ateliér', flat: 'Byt' },
    compass: { S: 'S', J: 'J', V: 'V', Z: 'Z' },
    sortBy: 'Zoradiť podľa',
    detailShort: 'Detail',
    more: ['Načítať ďalšiu {n}', 'Načítať ďalšie {n}', 'Načítať ďalších {n}'],
    open3d: 'Zobraziť v 3D',
    detail: 'Detail jednotky',
    loading: 'Načítavam ponuku…',
    error: 'Ponuku sa nepodarilo načítať. Skúste to, prosím, znova.',
    empty: 'Výberu nezodpovedá žiadna jednotka.',
    reset: 'Zrušiť filtre',
    soon: 'Pôdorys pripravujeme.',
    back: 'Späť na ponuku',
    priceVat: 'Cena s DPH',
    facts: { floor: 'Podlažie', area: 'Interiér', layout: 'Dispozícia', orientation: 'Orientácia', exterior: 'Balkón' },
    outside: 'balkón',
    roomsLong: '{n}-izbový',
    compassFull: { S: 'sever', J: 'juh', V: 'východ', Z: 'západ', SV: 'severovýchod', SZ: 'severozápad', JV: 'juhovýchod', JZ: 'juhozápad' },
    interested: 'Mám záujem',
    walk: 'Prejsť sa v 3D',
    download: 'Stiahnuť pôdorys',
    share: 'Zdieľať',
    copied: 'Odkaz je skopírovaný',
    notFound: 'Túto jednotku sme v ponuke nenašli.',
    standardTitle: 'Priznaný betón, veľké okná a lofty s vysokými stropmi.',
    standardText: 'Stiahnite si dokument s technickým štandardom.',
    standardCta: 'Stiahnuť technický štandard',
    intro: {
      standard: {
        title: 'Priznaný betón a veľké okná.',
        text: '{layout} {kind} na {floor}. podlaží. Okná na {orientation}{balcony}. Odovzdávame ho v hotovom štandarde.',
      },
      loft: {
        title: 'Loft s galériou a stropom vysokým vyše päť metrov.',
        text: '{layout} {kind} na {floor}. podlaží s galériou. Okná na {orientation}{balcony}. Odovzdávame ho v hotovom štandarde.',
      },
      top: {
        title: 'Najvyššie podlažie, galéria a strop vysoký päť a pol metra.',
        text: '{layout} {kind} na najvyššom podlaží s galériou. Okná na {orientation}{balcony}. Odovzdávame ho v hotovom štandarde.',
      },
    },
    introBalcony: ', balkón {area}',
    illustrative: 'Ilustračná vizualizácia.',
    ownVisual: 'Zariadenie a okolie na vizualizácii sú ilustračné a nie sú súčasťou ponuky.',
    priceNote: 'Ceny sú uvedené vrátane DPH. Cenník má informatívny charakter a nie je záväznou ponukou.',
    visualNote: 'Vizualizácie a 3D prehliadky sú ilustračné. Zariadenie, materiály a výhľady sa môžu od skutočnosti líšiť.',
    preparing: 'Pripravujeme',
    plan: 'Pôdorys', planZoom: 'Zväčšiť pôdorys', planClose: 'Zavrieť pôdorys',
    detailSoon: 'Podrobnosti a 3D prehliadku tohto priestoru pripravujeme. Cenu a výmery nájdete v ponuke.',
  },
  footer: { privacy: 'Ochrana osobných údajov' },
};

// English and German: translated on 3 Dec 2026 from the Slovak texts approved that day - to be proofread by a native speaker.
const EN: Content = {
  nav: { gallery: 'Gallery', project: 'The project', location: 'Location', history: 'History', offer: 'Offer', offerShort: 'Offer', menu: 'Menu', close: 'Close' },
  hero: {
    lead: 'Loft studios and apartments in a new quarter of Petržalka. Heinrich Zieger\'s industrial architecture from the early 20th century returns in a new form.',
    cta: 'See the offer',
    more: 'More about the project',
    moreShort: 'More',
    h1: 'Ziegermill – studios and loft apartments in Petržalka, Bratislava',
    imageAlt: 'Visualisation of the Ziegermill project in Petržalka',
  },
  gallery: { prev: 'Previous image', next: 'Next image', zoom: 'Enlarge image', close: 'Close gallery', imageAlt: 'Ziegermill – visualisation' },
  about: {
    title: 'The project',
    text: 'Ziegermill brings 34 studios and 3 apartments, from compact one-room units to generous lofts with a gallery. **Exposed concrete, huge windows, high ceilings and rooms full of light.**',
    stat: ['37', 'studios and', 'apartments'],
    text2: '**Shape the space to suit you: for living, for work, or for both under one roof.** We hand it over in the finished standard, so there is no building work ahead of you.',
  },
  history: {
    title: 'History',
    paragraphs: [
      '**The story of the place began in 1899**, when Peter Westen founded an enamelware factory here.',
      'After a fire destroyed the original halls, the new buildings were designed by the German architect **Heinrich Zieger** (1873 – 1943). The reinforced-concrete frame was built by the company Wayss & Freytag, and the facades were of ochre bricks from the nearby Durvay brickworks. The works ranked among the largest reinforced-concrete structures of Austria-Hungary.',
      '**The warehouse, the mill and the enamel smelter gave the project its name and its face.**',
    ],
  },
  spaces: {
    title: 'A new quarter of Petržalka',
    paragraphs: [
      'The city centre is a short hop away by car or public transport. **The station is a few minutes on foot, and a direct train takes you to Vienna in an hour.**',
      'The former Matadorka industrial area is being revitalised step by step and is turning into a new city quarter. **Within it, Ziegermill keeps the industrial character and the brick face of the original building.**',
    ],
  },
  walk: {
    title: ['On foot.', 'Close by.'],
    places: [
      { name: 'Vienna Gate (shops, pharmacy)', time: '5 min.' },
      { name: 'Matadorka swimming pool', time: '5 min.' },
      { name: 'Petržalka railway station', time: '7 min.' },
      { name: 'Supermarket', time: '17 min.' },
      { name: 'Sad Janka Kráľa park', time: '30 min.' },
      { name: 'Bratislava Castle', time: '50 min.' },
    ],
  },
  model: {
    title: ['Walk', 'through the homes before the building rises'],
    text: '**Choose a unit in the fully interactive 3D model** and see how it will look furnished and what view it will have.',
    cta: 'Enter the 3D model',
    imageAlt: 'Interior of a studio in Ziegermill – visualisation',
  },
  faq: {
    title: ['Answers', 'to your questions'],
    pending: 'We are preparing the answer.',
    groups: [
      {
        title: 'Studio or apartment',
        items: [
          {
            q: 'What is the difference between a studio and an apartment?',
            a: 'You will not find a difference by looking at them or living in them – the same standard, the same materials, the same building. **They differ only in the land register entry:** an apartment is entered as an apartment, a studio as a non-residential space of the type "ateliér" (studio). The zoning plan here allows only a few apartments, which is why most units are studios. Registering a permanent residence in a studio depends on the city district.',
          },
          {
            q: 'Can I rent out a studio or run a business in it?',
            a: 'Yes, both. You can use a studio yourself, rent it out, or run a business in it.',
          },
        ],
      },
      {
        title: 'Purchase and financing',
        items: [
          {
            q: 'How does the purchase work, step by step?',
            a: 'In three steps:\n**1. Reservation:** you sign a reservation agreement and pay the reservation fee.\n**2. Future purchase agreement:** it follows within 30 days, though not before construction starts, together with the first part of the price.\n**3. Purchase agreement:** after final building approval you pay the rest, we sign the purchase agreement and hand the unit over to you.',
          },
          {
            q: 'How much is paid at reservation and at signing?',
            a: 'The reservation fee is **€5,000** and counts in full towards the purchase price. With the future purchase agreement you pay **20 % of the price**; the rest only after final building approval.',
          },
          {
            q: 'Do the prices in the price list include VAT?',
            a: 'Yes, the prices **include VAT** and also cover the standard fit-out. A parking space is bought separately.',
          },
          {
            q: 'Can I finance the purchase with a mortgage?',
            a: 'Yes. **Banks routinely finance both apartments and studios.** You can arrange the loan with a bank of your choice, and we will provide the cooperation needed, including setting up the lien in favour of your bank.',
          },
        ],
      },
      {
        title: 'Construction and standard',
        items: [
          {
            q: 'When will construction start and when is handover?',
            a: 'We plan to apply for final building approval **by mid-2029**. Units are handed over after the approval and the signing of the purchase agreement. We will announce the start of construction.',
          },
          {
            q: 'In what condition will I get the unit?',
            a: 'In the **finished standard**, so there is no building work ahead of you. The exact description of materials and fittings is on the page of each unit. In studios with a gallery, the gallery is included in the price.',
          },
          {
            q: 'Can I change the layout or the materials?',
            a: 'Yes, you can ask for **client changes** within the deadlines set in the contract. The load-bearing structure, the facade, the windows and the main service lines cannot be changed. Changes are priced separately unless they are part of a free change within the offered standard.',
          },
          {
            q: 'How will heating and cooling work?',
            a: 'Heat comes from a **heat pump** and reaches the rooms through underfloor heating. In summer the same floor cools. Loft studios and apartments with high ceilings and a gallery are also prepared for additional air conditioning.',
          },
        ],
      },
      {
        title: 'Parking and the building',
        items: [
          {
            q: 'How is parking arranged?',
            a: 'Parking spaces are in the **underground garage** and outside by the building. They are bought separately with a unit; we will send you the free spaces and prices on request.',
          },
          {
            q: 'Can an electric car be charged in the garage?',
            a: 'Yes, charging of electric cars is planned for the underground garage. We will give the details later.',
          },
          { q: 'What will be on the ground floor?', a: 'A space for services. We will present the specific tenant in good time.' },
        ],
      },
      {
        title: 'Viewing',
        items: [
          {
            q: 'Can I see the unit in advance?',
            a: 'Yes. You can step into the studios and apartments today in a **3D walkthrough** right on this site. We will also gladly present the project in person – leave us your contact details and we will get in touch.',
          },
        ],
      },
    ],
  },
  contact: { title: ['Want to know more?', 'Get in touch.'], unitTitle: ['Or contact', 'us directly'] },
  form: {
    title: ['Or leave us', 'your contact'],
    text: 'Leave us your contact details and we will get back to you with the current offer and answers to your questions. If you wish, we will also send you news.',
    name: 'Full name',
    email: 'E-mail',
    phone: 'Phone number',
    consent: 'I agree to the processing of my personal data for the purpose of being contacted about the Ziegermill project.',
    consentLink: 'More information',
    newsletter: 'I would like to receive news by e-mail.',
    submit: 'Send my interest',
    sending: 'Sending…',
    okTitle: ['Thank you', 'for your interest'],
    okText: 'We have received your details. **Our sales team will contact you soon.**',
    errTitle: ['Something', 'went wrong'],
    errText: 'Please try filling in the form again.',
    close: 'Close',
    required: 'This field is required',
    emailInvalid: 'Enter a valid e-mail address',
    unitTitle: 'Interested in {unit} on the {floor} floor?',
    unitText: 'Leave us your contact details and we will get back to you.',
    floorIn: { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' },
  },
  offer: {
    title: 'Offer',
    view3d: '3D view',
    viewTable: 'Table',
    filterFloor: 'Floor',
    filterRooms: 'Rooms',
    filterStatus: 'Status',
    all: 'All',
    cols: { name: 'Unit', floor: 'Floor', area: 'Interior', exterior: 'Balcony', rooms: 'Rooms', orientation: 'Orientation', price: 'Price' },
    status: { available: 'Available', reserved: 'Reserved', sold: 'Sold' },
    kind: { atelier: 'Studio', flat: 'Apartment' },
    compass: { S: 'N', J: 'S', V: 'E', Z: 'W' },
    sortBy: 'Sort by',
    detailShort: 'Detail',
    more: ['Load {n} more', 'Load {n} more', 'Load {n} more'],
    open3d: 'Show in 3D',
    detail: 'Unit detail',
    loading: 'Loading the offer…',
    error: 'The offer could not be loaded. Please try again.',
    empty: 'No unit matches the selection.',
    reset: 'Clear filters',
    soon: 'The floor plan is being prepared.',
    back: 'Back to the offer',
    priceVat: 'Price incl. VAT',
    facts: { floor: 'Floor', area: 'Interior', layout: 'Layout', orientation: 'Orientation', exterior: 'Balcony' },
    outside: 'balcony',
    roomsLong: '{n}-room',
    compassFull: { S: 'north', J: 'south', V: 'east', Z: 'west', SV: 'north-east', SZ: 'north-west', JV: 'south-east', JZ: 'south-west' },
    interested: 'I am interested',
    walk: 'Walk through in 3D',
    download: 'Download the floor plan',
    share: 'Share',
    copied: 'Link copied',
    notFound: 'We could not find this unit in the offer.',
    standardTitle: 'Exposed concrete, large windows and lofts with high ceilings.',
    standardText: 'Download the technical standard document.',
    standardCta: 'Download the technical standard',
    intro: {
      standard: {
        title: 'Exposed concrete and large windows.',
        text: 'A {layout} {kind} on floor {floor}. Windows facing {orientation}{balcony}. Handed over in the finished standard.',
      },
      loft: {
        title: 'A loft with a gallery and a ceiling over five metres high.',
        text: 'A {layout} {kind} on floor {floor} with a gallery. Windows facing {orientation}{balcony}. Handed over in the finished standard.',
      },
      top: {
        title: 'The top floor, a gallery and a ceiling five and a half metres high.',
        text: 'A {layout} {kind} on the top floor with a gallery. Windows facing {orientation}{balcony}. Handed over in the finished standard.',
      },
    },
    introBalcony: ', balcony {area}',
    illustrative: 'Illustrative visualisation.',
    ownVisual: 'Furnishings and surroundings in the visualisation are illustrative and not part of the offer.',
    priceNote: 'Prices include VAT. The price list is for information only and is not a binding offer.',
    visualNote: 'Visualisations and 3D walkthroughs are illustrative. Furnishings, materials and views may differ from reality.',
    preparing: 'Coming soon',
    plan: 'Floor plan', planZoom: 'Enlarge the floor plan', planClose: 'Close the floor plan',
    detailSoon: 'The details and the 3D walkthrough of this unit are being prepared. You will find its price and areas in the price list.',
  },
  footer: { privacy: 'Privacy policy' },
};

const DE: Content = {
  nav: { gallery: 'Galerie', project: 'Das Projekt', location: 'Lage', history: 'Geschichte', offer: 'Angebot', offerShort: 'Angebot', menu: 'Menü', close: 'Schließen' },
  hero: {
    lead: 'Loft-Ateliers und Wohnungen in einem neuen Viertel von Petržalka. Die Industriearchitektur von Heinrich Zieger vom Anfang des 20. Jahrhunderts kehrt in neuer Gestalt zurück.',
    cta: 'Zum Angebot',
    more: 'Mehr zum Projekt',
    moreShort: 'Mehr',
    h1: 'Ziegermill – Ateliers und Loftwohnungen in Petržalka, Bratislava',
    imageAlt: 'Visualisierung des Projekts Ziegermill in Petržalka',
  },
  gallery: { prev: 'Vorheriges Bild', next: 'Nächstes Bild', zoom: 'Bild vergrößern', close: 'Galerie schließen', imageAlt: 'Ziegermill – Visualisierung' },
  about: {
    title: 'Das Projekt',
    text: 'Ziegermill bringt 34 Ateliers und 3 Wohnungen, von kompakten Einzimmer-Einheiten bis zu großzügigen Lofts mit Galerie. **Sichtbeton, riesige Fenster, hohe Decken und lichtdurchflutete Räume.**',
    stat: ['37', 'Ateliers und', 'Wohnungen'],
    text2: '**Die Räume passen Sie sich an: zum Wohnen, zum Arbeiten oder für beides unter einem Dach.** Wir übergeben sie im fertigen Standard, Bauarbeiten bleiben Ihnen also erspart.',
  },
  history: {
    title: 'Geschichte',
    paragraphs: [
      '**Die Geschichte des Ortes begann 1899**, als Peter Westen hier eine Fabrik für Emailgeschirr gründete.',
      'Nach dem Brand der ursprünglichen Hallen entwarf der deutsche Architekt **Heinrich Zieger** (1873 – 1943) die neuen Gebäude. Das Stahlbetonskelett errichtete die Firma Wayss & Freytag, die Fassaden bestanden aus ockerfarbenen Ziegeln der nahen Ziegelei Durvay. Das Werk zählte zu den größten Stahlbetonbauten Österreich-Ungarns.',
      '**Lager, Mühle und Emailschmelze gaben dem Projekt seinen Namen und sein Gesicht.**',
    ],
  },
  spaces: {
    title: 'Ein neues Viertel in Petržalka',
    paragraphs: [
      'Ins Stadtzentrum ist es mit dem Auto oder den öffentlichen Verkehrsmitteln nur ein Katzensprung. **Zum Bahnhof sind es wenige Minuten zu Fuß, und der Direktzug bringt Sie in einer Stunde nach Wien.**',
      'Das ehemalige Industrieareal Matadorka wird Schritt für Schritt revitalisiert und wandelt sich zu einem neuen Stadtviertel. **Ziegermill bewahrt darin den industriellen Charakter und das Ziegelgesicht des ursprünglichen Baus.**',
    ],
  },
  walk: {
    title: ['Zu Fuß.', 'Ganz nah.'],
    places: [
      { name: 'Vienna Gate (Geschäfte, Apotheke)', time: '5 Min.' },
      { name: 'Freibad Matadorka', time: '5 Min.' },
      { name: 'Bahnhof Petržalka', time: '7 Min.' },
      { name: 'Supermarkt', time: '17 Min.' },
      { name: 'Park Sad Janka Kráľa', time: '30 Min.' },
      { name: 'Burg Bratislava', time: '50 Min.' },
    ],
  },
  model: {
    title: ['Gehen Sie', 'durch die Wohnungen, bevor das Gebäude steht'],
    text: '**Wählen Sie eine Einheit im voll interaktiven 3D-Modell** und sehen Sie, wie sie eingerichtet aussehen wird und welchen Ausblick sie hat.',
    cta: 'Zum 3D-Modell',
    imageAlt: 'Innenraum eines Ateliers im Ziegermill – Visualisierung',
  },
  faq: {
    title: ['Antworten', 'auf Ihre Fragen'],
    pending: 'Die Antwort wird vorbereitet.',
    groups: [
      {
        title: 'Atelier oder Wohnung',
        items: [
          {
            q: 'Was ist der Unterschied zwischen einem Atelier und einer Wohnung?',
            a: 'Weder beim Ansehen noch im Alltag finden Sie einen Unterschied – derselbe Standard, dieselben Materialien, dasselbe Haus. **Sie unterscheiden sich nur im Katastereintrag:** Eine Wohnung ist als Wohnung eingetragen, ein Atelier als Nichtwohnraum mit der Bezeichnung „ateliér“. Der Flächennutzungsplan erlaubt an diesem Standort nur wenige Wohnungen, deshalb sind die meisten Einheiten Ateliers. Die Anmeldung eines ständigen Wohnsitzes in einem Atelier hängt vom Stadtbezirk ab.',
          },
          {
            q: 'Kann ich ein Atelier vermieten oder darin ein Gewerbe betreiben?',
            a: 'Ja, beides. Ein Atelier können Sie selbst nutzen, vermieten oder darin ein Gewerbe betreiben.',
          },
        ],
      },
      {
        title: 'Kauf und Finanzierung',
        items: [
          {
            q: 'Wie läuft der Kauf Schritt für Schritt ab?',
            a: 'In drei Schritten:\n**1. Reservierung:** Sie unterzeichnen den Reservierungsvertrag und zahlen die Reservierungsgebühr.\n**2. Vorvertrag zum Kaufvertrag:** Er folgt innerhalb von 30 Tagen, frühestens jedoch nach Baubeginn, zusammen mit dem ersten Teil des Preises.\n**3. Kaufvertrag:** Nach der Bauabnahme zahlen Sie den Rest, wir unterzeichnen den Kaufvertrag und übergeben Ihnen die Einheit.',
          },
          {
            q: 'Wie viel zahlt man bei der Reservierung und bei Vertragsunterzeichnung?',
            a: 'Die Reservierungsgebühr beträgt **5 000 €** und wird vollständig auf den Kaufpreis angerechnet. Mit dem Vorvertrag zahlen Sie **20 % des Preises**, den Rest erst nach der Bauabnahme.',
          },
          {
            q: 'Enthalten die Preise in der Preisliste die Mehrwertsteuer?',
            a: 'Ja, die Preise verstehen sich **inklusive MwSt.** und umfassen auch die Standardausstattung. Ein Stellplatz wird separat gekauft.',
          },
          {
            q: 'Kann ich den Kauf mit einer Hypothek finanzieren?',
            a: 'Ja. **Banken finanzieren üblicherweise Wohnungen wie auch Ateliers.** Den Kredit können Sie bei einer Bank Ihrer Wahl abschließen, und wir leisten die nötige Mitwirkung, einschließlich der Bestellung des Pfandrechts zugunsten Ihrer Bank.',
          },
        ],
      },
      {
        title: 'Bau und Standard',
        items: [
          {
            q: 'Wann beginnt der Bau und wann ist die Übergabe?',
            a: 'Die Bauabnahme wollen wir **bis Mitte 2029** beantragen. Die Einheiten werden nach der Abnahme und der Unterzeichnung des Kaufvertrags übergeben. Den Baubeginn geben wir bekannt.',
          },
          {
            q: 'In welchem Zustand erhalte ich die Einheit?',
            a: 'Im **fertigen Standard**, Bauarbeiten bleiben Ihnen also erspart. Die genaue Beschreibung der Materialien und der Ausstattung finden Sie auf der Seite der jeweiligen Einheit. Bei Ateliers mit Galerie ist die Galerie im Preis enthalten.',
          },
          {
            q: 'Kann ich den Grundriss oder die Materialien ändern?',
            a: 'Ja, **Kundenänderungen** können Sie innerhalb der im Vertrag festgelegten Fristen beantragen. Nicht geändert werden können die Tragkonstruktion, die Fassade, die Fenster und die Hauptleitungen. Änderungen werden gesondert berechnet, sofern sie nicht Teil einer kostenlosen Änderung im Rahmen des angebotenen Standards sind.',
          },
          {
            q: 'Wie wird geheizt und gekühlt?',
            a: 'Die Wärme liefert eine **Wärmepumpe**, in die Räume gelangt sie über die Fußbodenheizung. Im Sommer kühlt derselbe Boden. Loft-Ateliers und Wohnungen mit hohen Decken und Galerie sind zusätzlich für eine Klimaanlage vorbereitet.',
          },
        ],
      },
      {
        title: 'Parken und das Haus',
        items: [
          {
            q: 'Wie ist das Parken gelöst?',
            a: 'Stellplätze gibt es in der **Tiefgarage** und draußen am Haus. Sie werden separat zur Einheit gekauft; freie Plätze und Preise senden wir Ihnen auf Anfrage.',
          },
          {
            q: 'Kann man in der Garage ein Elektroauto laden?',
            a: 'Ja, das Laden von Elektroautos ist in der Tiefgarage vorgesehen. Einzelheiten geben wir noch bekannt.',
          },
          { q: 'Was kommt ins Erdgeschoss?', a: 'Eine Fläche für Dienstleistungen. Den konkreten Betrieb stellen wir rechtzeitig vor.' },
        ],
      },
      {
        title: 'Besichtigung',
        items: [
          {
            q: 'Kann ich die Einheit vorab ansehen?',
            a: 'Ja. In die Ateliers und Wohnungen können Sie schon heute in einem **3D-Rundgang** direkt auf dieser Seite eintreten. Gern stellen wir Ihnen das Projekt auch persönlich vor – hinterlassen Sie uns Ihren Kontakt, und wir melden uns.',
          },
        ],
      },
    ],
  },
  contact: { title: ['Möchten Sie mehr wissen?', 'Melden Sie sich.'], unitTitle: ['Oder kontaktieren', 'Sie uns direkt'] },
  form: {
    title: ['Oder hinterlassen', 'Sie uns Ihren Kontakt'],
    text: 'Hinterlassen Sie uns Ihren Kontakt, und wir melden uns mit dem aktuellen Angebot und Antworten auf Ihre Fragen. Wenn Sie möchten, senden wir Ihnen auch Neuigkeiten.',
    name: 'Vor- und Nachname',
    email: 'E-Mail',
    phone: 'Telefonnummer',
    consent: 'Ich stimme der Verarbeitung meiner personenbezogenen Daten zum Zweck der Kontaktaufnahme zum Projekt Ziegermill zu.',
    consentLink: 'Mehr Informationen',
    newsletter: 'Ich möchte Neuigkeiten per E-Mail erhalten.',
    submit: 'Interesse senden',
    sending: 'Wird gesendet…',
    okTitle: ['Vielen Dank', 'für Ihr Interesse'],
    okText: 'Wir haben Ihren Kontakt erhalten. **Unser Verkaufsteam meldet sich bald bei Ihnen.**',
    errTitle: ['Etwas ist', 'schiefgelaufen'],
    errText: 'Bitte füllen Sie das Formular erneut aus.',
    close: 'Schließen',
    required: 'Dieses Feld ist ein Pflichtfeld',
    emailInvalid: 'Geben Sie eine gültige E-Mail-Adresse ein',
    unitTitle: 'Interesse an {unit} im {floor} Geschoss?',
    unitText: 'Hinterlassen Sie uns Ihren Kontakt, und wir melden uns bei Ihnen.',
    floorIn: { 1: 'ersten', 2: 'zweiten', 3: 'dritten', 4: 'vierten', 5: 'fünften', 6: 'sechsten' },
  },
  offer: {
    title: 'Angebot',
    view3d: '3D-Ansicht',
    viewTable: 'Tabelle',
    filterFloor: 'Geschoss',
    filterRooms: 'Zimmer',
    filterStatus: 'Status',
    all: 'Alle',
    cols: { name: 'Einheit', floor: 'Geschoss', area: 'Innenfläche', exterior: 'Balkon', rooms: 'Zimmer', orientation: 'Ausrichtung', price: 'Preis' },
    status: { available: 'Frei', reserved: 'Reserviert', sold: 'Verkauft' },
    kind: { atelier: 'Atelier', flat: 'Wohnung' },
    compass: { S: 'N', J: 'S', V: 'O', Z: 'W' },
    sortBy: 'Sortieren nach',
    detailShort: 'Detail',
    more: ['{n} weitere laden', '{n} weitere laden', '{n} weitere laden'],
    open3d: 'In 3D anzeigen',
    detail: 'Detail der Einheit',
    loading: 'Angebot wird geladen…',
    error: 'Das Angebot konnte nicht geladen werden. Bitte versuchen Sie es erneut.',
    empty: 'Keine Einheit entspricht der Auswahl.',
    reset: 'Filter zurücksetzen',
    soon: 'Der Grundriss wird vorbereitet.',
    back: 'Zurück zum Angebot',
    priceVat: 'Preis inkl. MwSt.',
    facts: { floor: 'Geschoss', area: 'Innenfläche', layout: 'Aufteilung', orientation: 'Ausrichtung', exterior: 'Balkon' },
    outside: 'Balkon',
    roomsLong: '{n}-Zimmer',
    compassFull: { S: 'Norden', J: 'Süden', V: 'Osten', Z: 'Westen', SV: 'Nordosten', SZ: 'Nordwesten', JV: 'Südosten', JZ: 'Südwesten' },
    interested: 'Ich bin interessiert',
    walk: 'In 3D durchgehen',
    download: 'Grundriss herunterladen',
    share: 'Teilen',
    copied: 'Link kopiert',
    notFound: 'Diese Einheit haben wir im Angebot nicht gefunden.',
    standardTitle: 'Sichtbeton, große Fenster und Lofts mit hohen Decken.',
    standardText: 'Laden Sie das Dokument zum technischen Standard herunter.',
    standardCta: 'Technischen Standard herunterladen',
    intro: {
      standard: {
        title: 'Sichtbeton und große Fenster.',
        text: '{layout} ({kind}) im {floor}. Geschoss. Fenster nach {orientation}{balcony}. Übergabe im fertigen Standard.',
      },
      loft: {
        title: 'Loft mit Galerie und über fünf Meter hoher Decke.',
        text: '{layout} ({kind}) im {floor}. Geschoss mit Galerie. Fenster nach {orientation}{balcony}. Übergabe im fertigen Standard.',
      },
      top: {
        title: 'Oberstes Geschoss, Galerie und fünfeinhalb Meter hohe Decke.',
        text: '{layout} ({kind}) im obersten Geschoss mit Galerie. Fenster nach {orientation}{balcony}. Übergabe im fertigen Standard.',
      },
    },
    introBalcony: ', Balkon {area}',
    illustrative: 'Beispielvisualisierung.',
    ownVisual: 'Einrichtung und Umgebung in der Visualisierung dienen der Veranschaulichung und sind nicht Teil des Angebots.',
    priceNote: 'Die Preise verstehen sich inklusive MwSt. Die Preisliste dient nur der Information und ist kein verbindliches Angebot.',
    visualNote: 'Visualisierungen und 3D-Rundgänge dienen der Veranschaulichung. Einrichtung, Materialien und Ausblicke können von der Wirklichkeit abweichen.',
    preparing: 'In Vorbereitung',
    plan: 'Grundriss', planZoom: 'Grundriss vergrößern', planClose: 'Grundriss schließen',
    detailSoon: 'Die Details und der 3D-Rundgang dieser Einheit sind in Vorbereitung. Preis und Flächen finden Sie in der Preisliste.',
  },
  footer: { privacy: 'Datenschutz' },
};

export const content: Record<Lang, Content> = { SK, EN, DE };

// Contact for direct sale. Placeholder values from the design - replace with the real agent before going live.
export const directSale = { name: 'Peter Vzorovič', phone: '+421 910 221 112', email: 'vzorovic@ziegermill.sk', placeholder: true };

export const company = { name: 'Mlyn Matadorka s. r. o.', address: 'Bajkalská 9, 831 04 Bratislava - mestská časť Nové Mesto', ico: '57 512 213', register: 'Obchodný register Mestského súdu Bratislava III, oddiel Sro, vložka č. 197719/B', copyright: '©2026 Ziegermill' };
