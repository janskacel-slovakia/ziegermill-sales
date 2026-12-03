// Texts of the public site (design: Figma "ZIEGERMILL FINAL WEB").
// SK: approved by Jano on 3 Dec 2026 (the designers' copy, reviewed). EN and DE still translate the OLD Slovak texts -
// to be redone from the new ones (audit M28).
// `**bold**` marks the bold runs of the design; <Rich> renders them.

export type Lang = 'SK' | 'EN' | 'DE';
export const LANGS: Lang[] = ['SK', 'EN', 'DE'];

type Faq = { q: string; a: string | null };
type FaqGroup = { title: string; items: Faq[] };

export type Content = {
  nav: { project: string; location: string; history: string; offer: string; offerShort: string; menu: string; close: string };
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
    intro: Record<'standard' | 'loft' | 'top', { title: string; text: string }>; introBalcony: string; illustrative: string;
  };
  footer: { privacy: string };
};

// Slovak: the texts Jano approved on 3 Dec 2026 (the review's proposal with his own edits from /porovnanie).
// FAQ sums and dates come from the contract drafts of 16 Nov 2026 - compare with the signed versions before the launch.
const SK: Content = {
  nav: { project: 'O projekte', location: 'Lokalita', history: 'História', offer: 'Ponuka', offerShort: 'Ponuka', menu: 'Menu', close: 'Zavrieť' },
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
    text2: '**Priestory si prispôsobíte na bývanie, na prácu alebo na oboje pod jednou strechou.** Odovzdávame ich v hotovom štandarde, takže sa nemusíte púšťať do stavebných úprav: stačí si doniesť nábytok a vlastný vkus.',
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
        title: 'Priznaný betón, veľké okná a priestor, ktorý si zariadite po svojom.',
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
  },
  footer: { privacy: 'Ochrana osobných údajov' },
};

const EN: Content = {
  nav: { project: 'The project', location: 'Location', history: 'History', offer: 'Homes on offer', offerShort: 'Offer', menu: 'Menu', close: 'Close' },
  hero: {
    lead: 'Loft apartments and studios in the former mill and smelter in the new centre of Petržalka. Heinrich Zieger’s iconic early-20th-century architecture comes alive in a modern spirit.',
    cta: 'Homes on offer', more: 'More about the project', moreShort: 'More',
    h1: 'Ziegermill – loft apartments and studios in Petržalka, Bratislava', imageAlt: 'Visualisation of the Ziegermill project in Petržalka',
  },
  gallery: { prev: 'Previous image', next: 'Next image', zoom: 'Enlarge image', close: 'Close gallery', imageAlt: 'Ziegermill – visualisation' },
  about: {
    title: 'The project',
    text: 'The project offers a limited collection of **34 studios and** **3 apartments with high ceilings,** quality materials and a distinctive architectural design. **Exposed reinforced concrete, generous ceiling heights and huge ribbon windows.**',
    stat: ['37', 'studios and', 'apartments'],
  },
  history: {
    title: 'History',
    paragraphs: [
      '**The project builds on an industrial history going back to 1899**, when Peter Westen’s enamelware factory was founded.',
      'The original buildings were later cleared and some of them were damaged by fire. **The new buildings of the first decade of the 20th century were designed by the German architect Heinrich Zieger** (1873 – 1943) and built together with the company Wayss & Freytag.',
      'They included the smelter, the mill and the warehouse.',
    ],
  },
  spaces: {
    title: 'Unique spaces',
    paragraphs: [
      'Ziegermill is being created in the historic building of the former mill and smelter in the Matador industrial area in Petržalka. **Heinrich Zieger’s original architecture is complemented by a sensitive rooftop and side extension with loft apartments and studios**, which keep the authentic industrial character of the place.',
      '**The location is just a short way from the city centre** and is being gradually revitalised, with strong potential for the future. **A railway station with a direct connection to Vienna is nearby.**',
    ],
  },
  walk: {
    title: ['On foot.', 'Close by.'],
    places: [
      { name: 'Vienna Gate (pharmacy, groceries)', time: '4 min.' },
      { name: 'Matadorka swimming pool', time: '4 min.' },
      { name: 'Petržalka railway station', time: '6 min.' },
      { name: 'Larger supermarket', time: '10 min.' },
      { name: 'Sad Janka Kráľa park', time: '25 min.' },
      { name: 'Bratislava Castle', time: '40 min.' },
    ],
  },
  model: {
    title: ['Walk', 'through your new home'],
    text: '**No static renders -** walk through the apartments and corridors of the building in a fully interactive 3D environment.',
    cta: 'Enter the 3D model', imageAlt: 'Interior of a studio in Ziegermill – visualisation',
  },
  faq: {
    title: ['Answers', 'to your questions'],
    pending: 'We are preparing the answer.',
    groups: [
      { title: 'Sales, registration and dates', items: [
        { q: 'When will the official pre-sale start?', a: null },
        { q: 'Can I join the priority waiting list now?', a: null },
        { q: 'When are final approval and handover planned?', a: null },
      ] },
      { title: 'Offer and typology', items: [
        { q: 'What types of apartments / spaces will be offered (from how many to how many rooms)?', a: null },
        { q: 'Will there be commercial spaces for rent or sale (retail, gastro, services)?', a: null },
        { q: 'In what condition will the units be handed over (shell vs. finished standard)?', a: 'Units will be handed over in **finished standard** as a rule. The exact technical specification of materials and fittings will be presented **when official sales start**. The project will also offer **individual client changes.**' },
      ] },
      { title: 'Parking and facilities', items: [
        { q: 'How will parking for residents and visitors be handled?', a: null },
        { q: 'Will there be preparation for EV charging stations?', a: null },
      ] },
      { title: 'Financing', items: [
        { q: 'What deposit is paid when signing the contract?', a: null },
        { q: 'Will the project have a partner mortgage bank?', a: null },
      ] },
    ],
  },
  contact: { title: ['Interested', 'in buying directly?'], unitTitle: ['Or contact', 'us directly'] },
  form: {
    title: ['Be the first', 'to know'],
    text: 'Leave us your contact details and you will be among the first to hear all the news about the project and the construction.',
    name: 'Full name', email: 'E-mail', phone: 'Phone number',
    consent: 'I agree to the processing of my personal data for the purpose of being contacted about the Ziegermill project.',
    consentLink: 'More information', newsletter: 'I would also like to receive news from the construction and changes in the offer by e-mail.', submit: 'Send my interest', sending: 'Sending…',
    okTitle: ['Thank you', 'for your interest'], okText: 'We have received your details. **Our sales team will contact you soon.**',
    errTitle: ['Something', 'went wrong'], errText: 'Please try filling in the form again.', close: 'Close',
    required: 'This field is required', emailInvalid: 'Enter a valid e-mail address',
    unitTitle: 'Interested in {unit} on the {floor} floor?', unitText: 'Leave us your contact and we will gladly arrange a meeting where you will learn everything you need.',
    floorIn: { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' },
  },
  offer: {
    title: 'Homes on offer', view3d: '3D view', viewTable: 'Table', filterFloor: 'Floor', filterRooms: 'Rooms', filterStatus: 'Status', all: 'All',
    cols: { name: 'Unit', floor: 'Floor', area: 'Total area', exterior: 'Outdoor', rooms: 'Rooms', orientation: 'Orientation', price: 'Price' },
    status: { available: 'Available', reserved: 'Reserved', sold: 'Sold' },
    kind: { atelier: 'Studio', flat: 'Apartment' },
    compass: { S: 'N', J: 'S', V: 'E', Z: 'W' },
    sortBy: 'Sort by', detailShort: 'Detail', more: ['Load {n} more', 'Load {n} more', 'Load {n} more'],
    open3d: 'Show in 3D', detail: 'Unit detail', loading: 'Loading the offer…', error: 'The offer could not be loaded. Please try again.',
    empty: 'No unit matches the selection.', reset: 'Clear filters', soon: 'The floor plan is being prepared.', back: 'Back to the offer',
    priceVat: 'Price incl. VAT', facts: { floor: 'Floor', area: 'Area', layout: 'Layout', orientation: 'Orientation', exterior: 'Outdoor space' },
    outside: 'outdoors', roomsLong: '{n}-room',
    compassFull: { S: 'north', J: 'south', V: 'east', Z: 'west', SV: 'north-east', SZ: 'north-west', JV: 'south-east', JZ: 'south-west' },
    interested: 'I am interested', walk: 'Walk through the unit', download: 'Download the floor plan', share: 'Share', copied: 'Link copied', notFound: 'We could not find this unit in the offer.',
    standardTitle: 'Exposed reinforced concrete, generous ceiling heights and huge ribbon windows.',
    standardText: 'Download the technical standard document.', standardCta: 'Download the technical standard',
    intro: {
      standard: { title: 'Exposed concrete, large windows and a space to furnish your own way.', text: 'A {layout} {kind} on floor {floor}. Windows facing {orientation}{balcony}. Handed over in the finished standard.' },
      loft: { title: 'A loft with a gallery and a ceiling over five metres high.', text: 'A {layout} {kind} on floor {floor} with a gallery. Windows facing {orientation}{balcony}. Handed over in the finished standard.' },
      top: { title: 'The top floor, a gallery and a ceiling five and a half metres high.', text: 'A {layout} {kind} on the top floor with a gallery. Windows facing {orientation}{balcony}. Handed over in the finished standard.' },
    },
    introBalcony: ', balcony {area}', illustrative: 'Illustrative visualisation.',
  },
  footer: { privacy: 'Privacy policy' },
};

const DE: Content = {
  nav: { project: 'Das Projekt', location: 'Lage', history: 'Geschichte', offer: 'Wohnangebot', offerShort: 'Angebot', menu: 'Menü', close: 'Schließen' },
  hero: {
    lead: 'Loftwohnungen und Ateliers im Gebäude der ehemaligen Mühle und Schmelzerei im neuen Zentrum von Petržalka. Die ikonische Architektur Heinrich Ziegers vom Anfang des 20. Jahrhunderts lebt in modernem Geist wieder auf.',
    cta: 'Wohnangebot', more: 'Mehr zum Projekt', moreShort: 'Mehr',
    h1: 'Ziegermill – Loftwohnungen und Ateliers in Petržalka, Bratislava', imageAlt: 'Visualisierung des Projekts Ziegermill in Petržalka',
  },
  gallery: { prev: 'Vorheriges Bild', next: 'Nächstes Bild', zoom: 'Bild vergrößern', close: 'Galerie schließen', imageAlt: 'Ziegermill – Visualisierung' },
  about: {
    title: 'Das Projekt',
    text: 'Das Projekt bietet eine limitierte Kollektion von **34 Ateliers und** **3 Wohnungen mit hohen Decken,** hochwertigen Materialien und markanter Architektur. **Sichtbeton, überdurchschnittliche Raumhöhen und riesige Fensterbänder.**',
    stat: ['37', 'Ateliers und', 'Wohnungen'],
  },
  history: {
    title: 'Geschichte',
    paragraphs: [
      '**Das Projekt knüpft an eine Industriegeschichte an, die bis 1899 zurückreicht**, als Peter Westens Emailgeschirrfabrik gegründet wurde.',
      'Die ursprünglichen Bauten wurden jedoch abgetragen, ein Teil davon wurde durch einen Brand beschädigt. **Die neuen Gebäude des ersten Jahrzehnts des 20. Jahrhunderts entwarf der deutsche Architekt Heinrich Zieger** (1873 – 1943) und errichtete sie gemeinsam mit der Firma Wayss & Freytag.',
      'Dazu gehörten die Schmelzerei, die Mühle und das Lager.',
    ],
  },
  spaces: {
    title: 'Einzigartige Räume',
    paragraphs: [
      'Ziegermill entsteht im historischen Gebäude der ehemaligen Mühle und Schmelzerei im Industrieareal Matador in Petržalka. **Die ursprüngliche Architektur Heinrich Ziegers wird durch eine behutsame Aufstockung und einen Anbau mit Loftwohnungen und Ateliers ergänzt**, die den authentischen Industriecharakter des Ortes bewahren.',
      '**Die Lage ist nur einen Katzensprung vom Stadtzentrum entfernt** und wird schrittweise revitalisiert, mit großem Potenzial für die Zukunft. **In der Nähe liegt ein Bahnhof mit direkter Verbindung nach Wien.**',
    ],
  },
  walk: {
    title: ['Zu Fuß.', 'Ganz nah.'],
    places: [
      { name: 'Vienna Gate (Apotheke, Lebensmittel)', time: '4 Min.' },
      { name: 'Freibad Matadorka', time: '4 Min.' },
      { name: 'Bahnhof Petržalka', time: '6 Min.' },
      { name: 'Größerer Supermarkt', time: '10 Min.' },
      { name: 'Park Sad Janka Kráľa', time: '25 Min.' },
      { name: 'Burg Bratislava', time: '40 Min.' },
    ],
  },
  model: {
    title: ['Gehen Sie', 'durch Ihr neues Zuhause'],
    text: '**Keine statischen Renderings -** gehen Sie durch die Wohnungen und Gänge des Gebäudes in einer vollständig interaktiven 3D-Umgebung.',
    cta: 'Zum 3D-Modell', imageAlt: 'Innenraum eines Ateliers im Ziegermill – Visualisierung',
  },
  faq: {
    title: ['Antworten', 'auf Ihre Fragen'],
    pending: 'Die Antwort wird vorbereitet.',
    groups: [
      { title: 'Verkauf, Registrierung und Termine', items: [
        { q: 'Wann startet der offizielle Vorverkauf?', a: null },
        { q: 'Kann man sich schon jetzt auf die Vorzugs-Warteliste setzen lassen?', a: null },
        { q: 'Wann sind Kollaudierung und Übergabe der Räume geplant?', a: null },
      ] },
      { title: 'Angebot und Typologie', items: [
        { q: 'Welche Wohnungs- / Raumtypen werden angeboten (von wie vielen bis wie viele Zimmer)?', a: null },
        { q: 'Gibt es im Projekt auch Gewerbeflächen zur Miete oder zum Kauf (Handel, Gastronomie, Dienstleistungen)?', a: null },
        { q: 'In welchem Zustand werden die Einheiten übergeben (Rohbau vs. fertiger Standard)?', a: 'Die Einheiten werden standardmäßig im **fertigen Standard** übergeben. Die genaue technische Spezifikation der Materialien und der Ausstattung wird **mit dem Start des offiziellen Verkaufs** vorgestellt. Teil des Projekts ist auch die **Möglichkeit individueller Kundenänderungen.**' },
      ] },
      { title: 'Parken und Infrastruktur', items: [
        { q: 'Wie wird das Parken für Bewohner und Besucher gelöst?', a: null },
        { q: 'Wird es eine Vorbereitung für E-Ladestationen geben?', a: null },
      ] },
      { title: 'Finanzierung', items: [
        { q: 'Welche Anzahlung ist bei Vertragsunterzeichnung fällig?', a: null },
        { q: 'Wird das Projekt eine Partnerbank für Hypotheken haben?', a: null },
      ] },
    ],
  },
  contact: { title: ['Interesse', 'am Direktkauf?'], unitTitle: ['Oder kontaktieren', 'Sie uns direkt'] },
  form: {
    title: ['Seien Sie', 'als Erste dabei'],
    text: 'Hinterlassen Sie uns Ihren Kontakt und Sie erfahren alle Neuigkeiten zum Projekt und zum Bau als Erste.',
    name: 'Vor- und Nachname', email: 'E-Mail', phone: 'Telefonnummer',
    consent: 'Ich stimme der Verarbeitung meiner personenbezogenen Daten zum Zweck der Kontaktaufnahme zum Projekt Ziegermill zu.',
    consentLink: 'Mehr Informationen', newsletter: 'Ich möchte auch Neuigkeiten vom Bau und Änderungen im Angebot per E-Mail erhalten.', submit: 'Interesse senden', sending: 'Wird gesendet…',
    okTitle: ['Vielen Dank', 'für Ihr Interesse'], okText: 'Wir haben Ihren Kontakt erhalten. **Unser Verkaufsteam meldet sich bald bei Ihnen.**',
    errTitle: ['Etwas ist', 'schiefgelaufen'], errText: 'Bitte füllen Sie das Formular erneut aus.', close: 'Schließen',
    required: 'Dieses Feld ist ein Pflichtfeld', emailInvalid: 'Geben Sie eine gültige E-Mail-Adresse ein',
    unitTitle: 'Interesse an {unit} im {floor} Geschoss?', unitText: 'Hinterlassen Sie uns Ihren Kontakt und wir vereinbaren gern ein Treffen, bei dem Sie alles Nötige erfahren.',
    floorIn: { 1: 'ersten', 2: 'zweiten', 3: 'dritten', 4: 'vierten', 5: 'fünften', 6: 'sechsten' },
  },
  offer: {
    title: 'Wohnangebot', view3d: '3D-Ansicht', viewTable: 'Tabelle', filterFloor: 'Geschoss', filterRooms: 'Zimmer', filterStatus: 'Status', all: 'Alle',
    cols: { name: 'Einheit', floor: 'Geschoss', area: 'Gesamtfläche', exterior: 'Außenfläche', rooms: 'Zimmer', orientation: 'Ausrichtung', price: 'Preis' },
    status: { available: 'Frei', reserved: 'Reserviert', sold: 'Verkauft' },
    kind: { atelier: 'Atelier', flat: 'Wohnung' },
    compass: { S: 'N', J: 'S', V: 'O', Z: 'W' },
    sortBy: 'Sortieren nach', detailShort: 'Detail', more: ['{n} weitere laden', '{n} weitere laden', '{n} weitere laden'],
    open3d: 'In 3D anzeigen', detail: 'Detail der Einheit', loading: 'Angebot wird geladen…', error: 'Das Angebot konnte nicht geladen werden. Bitte versuchen Sie es erneut.',
    empty: 'Keine Einheit entspricht der Auswahl.', reset: 'Filter zurücksetzen', soon: 'Der Grundriss wird vorbereitet.', back: 'Zurück zum Angebot',
    priceVat: 'Preis inkl. MwSt.', facts: { floor: 'Geschoss', area: 'Fläche', layout: 'Aufteilung', orientation: 'Ausrichtung', exterior: 'Außenfläche' },
    outside: 'außen', roomsLong: '{n}-Zimmer',
    compassFull: { S: 'Norden', J: 'Süden', V: 'Osten', Z: 'Westen', SV: 'Nordosten', SZ: 'Nordwesten', JV: 'Südosten', JZ: 'Südwesten' },
    interested: 'Ich bin interessiert', walk: 'Durch die Einheit gehen', download: 'Grundriss herunterladen', share: 'Teilen', copied: 'Link kopiert', notFound: 'Diese Einheit haben wir im Angebot nicht gefunden.',
    standardTitle: 'Sichtbeton, großzügige Raumhöhen und riesige Fensterbänder.',
    standardText: 'Laden Sie das Dokument zum technischen Standard herunter.', standardCta: 'Technischen Standard herunterladen',
    intro: {
      standard: { title: 'Sichtbeton, große Fenster und ein Raum, den Sie nach Ihrem Geschmack einrichten.', text: '{layout} ({kind}) im {floor}. Geschoss. Fenster nach {orientation}{balcony}. Übergabe im fertigen Standard.' },
      loft: { title: 'Loft mit Galerie und über fünf Meter hoher Decke.', text: '{layout} ({kind}) im {floor}. Geschoss mit Galerie. Fenster nach {orientation}{balcony}. Übergabe im fertigen Standard.' },
      top: { title: 'Oberstes Geschoss, Galerie und fünfeinhalb Meter hohe Decke.', text: '{layout} ({kind}) im obersten Geschoss mit Galerie. Fenster nach {orientation}{balcony}. Übergabe im fertigen Standard.' },
    },
    introBalcony: ', Balkon {area}', illustrative: 'Beispielvisualisierung.',
  },
  footer: { privacy: 'Datenschutz' },
};

export const content: Record<Lang, Content> = { SK, EN, DE };

// Contact for direct sale. Placeholder values from the design - replace with the real agent before going live.
export const directSale = { name: 'Peter Vzorovič', phone: '+421 910 221 112', email: 'vzorovic@ziegermill.sk', placeholder: true };

export const company = { name: 'Mlyn Matadorka s. r. o.', address: 'Bajkalská 9, 831 04 Bratislava - mestská časť Nové Mesto', ico: '57 512 213', register: 'Obchodný register Mestského súdu Bratislava III, oddiel Sro, vložka č. 197719/B', copyright: '©2026 Ziegermill' };
