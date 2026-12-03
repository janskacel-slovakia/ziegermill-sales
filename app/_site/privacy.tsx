import React from 'react';
import { googleSans } from './font';
import Header from './Header';
import Footer from './Footer';
import { company, type Lang } from './content';

// The privacy page (Figma "TEXT stránka"), in the three languages. The wording is the designers' placeholder (bracketed
// gaps; their section 3 was unrelated filler, left out) plus the newsletter consent of 3 Dec 2026 - the final text has to
// come from the company's lawyer, and the English and German are translations of that draft.
// {name} {address} {ico} {register}: the company's details (content.ts).
type Block = { h?: string; p: string };
type Text = { title: string; description: string; lead: [string, string]; sections: { title: string; blocks: Block[] }[] };

export const PRIVACY: Record<Lang, Text> = {
  SK: {
    title: 'Ochrana osobných údajov',
    description: 'Ako Ziegermill spracúva osobné údaje návštevníkov webu a záujemcov o ateliéry a byty.',
    lead: ['Podľa nariadenia GDPR', '(Nariadenie (EÚ) 2016/679) a vnútroštátnym predpisom'],
    sections: [
      {
        title: '1. Kto spracúva Vaše osobné údaje?',
        blocks: [
          { p: 'Prevádzkovateľom je {name}, so sídlom {address}, IČO {ico}, zapísaná v registri: {register} (ďalej „my“ alebo „prevádzkovateľ“).' },
          { p: 'Vo veciach ochrany osobných údajov nás môžete kontaktovať na [kontaktný e-mail] alebo písomne na adrese nášho sídla. Do predmetu e-mailu môžete uviesť „Ochrana osobných údajov“.' },
        ],
      },
      {
        title: '2. Na koho sa tieto zásady vzťahujú?',
        blocks: [
          { p: 'Tieto zásady vysvetľujú spracúvanie osobných údajov návštevníkov nášho webu [webová adresa] a fyzických osôb, ktoré nás kontaktujú alebo zastupujú našich zákazníkov, záujemcov, dodávateľov a iných obchodných partnerov. Patrí sem aj komunikácia so zástupcami právnických osôb, orgánov verejnej správy a ďalších organizácií pri príprave cenových ponúk, objednávok, zmlúv a pri ich plnení.' },
          { p: 'Obchodné meno, sídlo alebo IČO právnickej osoby samy osebe nie sú osobnými údajmi fyzickej osoby. Meno jej zástupcu, pracovný e-mail umožňujúci určiť konkrétnu osobu, telefón, funkcia alebo podpis však osobnými údajmi byť môžu. Ochrana podľa GDPR sa vzťahuje aj na tieto údaje v pracovnom a obchodnom kontexte.' },
        ],
      },
      {
        title: '3. Na aké účely a na akom právnom základe údaje používame?',
        blocks: [
          { h: 'Vybavenie dopytu a obchodná spolupráca', p: 'Osobné údaje kontaktných osôb používame na zodpovedanie dopytov, dohodnutie rokovania, prípravu cenových ponúk, objednávok a zmlúv, overenie oprávnenia zastupovať organizáciu, koordináciu dodávok a služieb a komunikáciu súvisiacu s konkrétnym dopytom alebo obchodnou spoluprácou.' },
          { p: 'Právnym základom je oprávnený záujem podľa čl. 6 ods. 1 písm. f) GDPR. Týmto záujmom je účelná komunikácia s organizáciami a riadne vytváranie a plnenie obchodných vzťahov.' },
          { p: 'Oprávnený záujem uplatňujeme len vtedy, ak je spracúvanie nevyhnutné a nad týmto záujmom neprevažujú Vaše záujmy alebo základné práva a slobody.' },
          { h: 'Novinky zo stavby a zmeny v ponuke', p: 'Ak vo formulári zaškrtnete, že chcete dostávať novinky, budeme Vám na uvedený e-mail posielať informácie o priebehu stavby a o zmenách v ponuke projektu Ziegermill. Na tento účel používame Vaše meno a e-mailovú adresu.' },
          { p: 'Právnym základom je Váš súhlas podľa čl. 6 ods. 1 písm. a) GDPR. Súhlas je dobrovoľný, nie je podmienkou odoslania formulára a môžete ho kedykoľvek odvolať – odkazom v každom zaslanom e-maile alebo správou na kontakt uvedený v bode 1. Odvolanie súhlasu nemá vplyv na zákonnosť spracúvania pred jeho odvolaním.' },
          { h: 'Účtovné a zákonné povinnosti', p: 'Údaje v účtovných dokladoch a súvisiacich evidenciách spracúvame na vedenie účtovníctva, preukázanie obchodných prípadov a plnenie súvisiacich zákonných povinností.' },
          { p: 'Právnym základom je čl. 6 ods. 1 písm. c) GDPR, najmä v spojení so zákonom č. 431/2002 Z. z. o účtovníctve.' },
          { h: 'Ochrana práv a bezpečnosť', p: 'V potrebnom rozsahu spracúvame údaje aj na preukazovanie, uplatňovanie alebo obhajovanie právnych nárokov a na ochranu webu a informačných systémov pred zneužitím.' },
          { p: 'Právnym základom je čl. 6 ods. 1 písm. f) GDPR. Oprávnenými záujmami sú ochrana našich práv, bezpečnosť komunikácie a spoľahlivá prevádzka služieb.' },
          { h: 'Návštevnosť webu', p: 'Návštevnosť webu meriame službou Cloudflare Web Analytics. Nepoužíva cookies, nič neukladá vo Vašom zariadení a nevytvára profily návštevníkov – získavame len súhrnné počty návštev jednotlivých stránok.' },
          { p: 'Právnym základom je oprávnený záujem podľa čl. 6 ods. 1 písm. f) GDPR, ktorým je zlepšovanie webu.' },
          { h: 'Vybavovanie žiadostí podľa GDPR', p: 'Osobné údaje spracúvame na vybavovanie Vašich žiadostí o výkon práv podľa GDPR a na preukázanie ich vybavenia.' },
          { p: 'Právnym základom je plnenie zákonnej povinnosti podľa čl. 6 ods. 1 písm. c) GDPR.' },
        ],
      },
    ],
  },
  EN: {
    title: 'Privacy policy',
    description: 'How Ziegermill processes the personal data of website visitors and of people interested in the studios and apartments.',
    lead: ['Under the GDPR', '(Regulation (EU) 2016/679) and national law'],
    sections: [
      {
        title: '1. Who processes your personal data?',
        blocks: [
          { p: 'The controller is {name}, with its registered office at {address}, company ID (IČO) {ico}, registered in: {register} (“we” or “the controller”).' },
          { p: 'In matters of personal data protection you can contact us at [contact e-mail] or in writing at the address of our registered office. You may put “Personal data protection” in the subject line of the e-mail.' },
        ],
      },
      {
        title: '2. Who does this policy apply to?',
        blocks: [
          { p: 'This policy explains the processing of personal data of visitors to our website [web address] and of natural persons who contact us or who represent our customers, prospective buyers, suppliers and other business partners. It also covers communication with representatives of legal entities, public authorities and other organisations when preparing quotations, orders and contracts and when performing them.' },
          { p: 'The business name, registered office or company ID of a legal entity are not in themselves personal data of a natural person. The name of its representative, a work e-mail that identifies a particular person, a telephone number, a position or a signature may, however, be personal data. Protection under the GDPR also applies to such data in a work and business context.' },
        ],
      },
      {
        title: '3. For what purposes and on what legal basis do we use the data?',
        blocks: [
          { h: 'Handling enquiries and business cooperation', p: 'We use the personal data of contact persons to answer enquiries, arrange meetings, prepare quotations, orders and contracts, verify the authority to represent an organisation, coordinate deliveries and services, and communicate about a particular enquiry or business cooperation.' },
          { p: 'The legal basis is legitimate interest under Art. 6(1)(f) GDPR. That interest is efficient communication with organisations and the proper creation and performance of business relationships.' },
          { p: 'We rely on legitimate interest only where the processing is necessary and your interests or fundamental rights and freedoms do not override it.' },
          { h: 'News from the construction and changes in the offer', p: 'If you tick in the form that you wish to receive news, we will send information about the progress of construction and about changes in the offer of the Ziegermill project to the e-mail address you gave. For this purpose we use your name and e-mail address.' },
          { p: 'The legal basis is your consent under Art. 6(1)(a) GDPR. Consent is voluntary, it is not a condition for sending the form, and you can withdraw it at any time – through the link in every e-mail we send or by a message to the contact given in section 1. Withdrawing consent does not affect the lawfulness of processing before the withdrawal.' },
          { h: 'Accounting and legal obligations', p: 'We process data in accounting documents and related records to keep accounts, to evidence business transactions and to meet the related legal obligations.' },
          { p: 'The legal basis is Art. 6(1)(c) GDPR, in particular in conjunction with Slovak Act No. 431/2002 Coll. on Accounting.' },
          { h: 'Protection of rights and security', p: 'To the extent necessary we also process data to establish, exercise or defend legal claims and to protect the website and information systems against misuse.' },
          { p: 'The legal basis is Art. 6(1)(f) GDPR. The legitimate interests are the protection of our rights, the security of communication and the reliable operation of services.' },
          { h: 'Website traffic', p: 'We measure visits to the website with Cloudflare Web Analytics. It uses no cookies, stores nothing on your device and builds no visitor profiles – we only get aggregate counts of visits to the individual pages.' },
          { p: 'The legal basis is legitimate interest under Art. 6(1)(f) GDPR, namely improving the website.' },
          { h: 'Handling requests under the GDPR', p: 'We process personal data to handle your requests to exercise rights under the GDPR and to evidence that they were handled.' },
          { p: 'The legal basis is compliance with a legal obligation under Art. 6(1)(c) GDPR.' },
        ],
      },
    ],
  },
  DE: {
    title: 'Datenschutz',
    description: 'Wie Ziegermill die personenbezogenen Daten der Website-Besucher und der Interessenten für Ateliers und Wohnungen verarbeitet.',
    lead: ['Gemäß der DSGVO', '(Verordnung (EU) 2016/679) und den nationalen Vorschriften'],
    sections: [
      {
        title: '1. Wer verarbeitet Ihre personenbezogenen Daten?',
        blocks: [
          { p: 'Verantwortlicher ist {name}, mit Sitz {address}, Identifikationsnummer (IČO) {ico}, eingetragen im Register: {register} (im Folgenden „wir“ oder „der Verantwortliche“).' },
          { p: 'In Fragen des Datenschutzes erreichen Sie uns unter [Kontakt-E-Mail] oder schriftlich an der Adresse unseres Sitzes. Im Betreff der E-Mail können Sie „Datenschutz“ angeben.' },
        ],
      },
      {
        title: '2. Für wen gelten diese Grundsätze?',
        blocks: [
          { p: 'Diese Grundsätze erläutern die Verarbeitung personenbezogener Daten der Besucher unserer Website [Webadresse] und natürlicher Personen, die uns kontaktieren oder unsere Kunden, Interessenten, Lieferanten und andere Geschäftspartner vertreten. Dazu gehört auch die Kommunikation mit Vertretern juristischer Personen, Behörden und anderer Organisationen bei der Vorbereitung von Angeboten, Bestellungen und Verträgen sowie bei deren Erfüllung.' },
          { p: 'Firma, Sitz oder Identifikationsnummer einer juristischen Person sind für sich genommen keine personenbezogenen Daten einer natürlichen Person. Der Name ihres Vertreters, eine dienstliche E-Mail-Adresse, die eine bestimmte Person erkennen lässt, Telefon, Funktion oder Unterschrift können jedoch personenbezogene Daten sein. Der Schutz nach der DSGVO gilt auch für diese Daten im beruflichen und geschäftlichen Zusammenhang.' },
        ],
      },
      {
        title: '3. Zu welchen Zwecken und auf welcher Rechtsgrundlage verwenden wir die Daten?',
        blocks: [
          { h: 'Bearbeitung von Anfragen und geschäftliche Zusammenarbeit', p: 'Die personenbezogenen Daten von Kontaktpersonen verwenden wir, um Anfragen zu beantworten, Besprechungen zu vereinbaren, Angebote, Bestellungen und Verträge vorzubereiten, die Vertretungsbefugnis zu prüfen, Lieferungen und Leistungen zu koordinieren und im Zusammenhang mit einer konkreten Anfrage oder Zusammenarbeit zu kommunizieren.' },
          { p: 'Rechtsgrundlage ist das berechtigte Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Dieses Interesse ist die zweckmäßige Kommunikation mit Organisationen sowie die ordnungsgemäße Begründung und Erfüllung von Geschäftsbeziehungen.' },
          { p: 'Auf das berechtigte Interesse stützen wir uns nur, wenn die Verarbeitung erforderlich ist und Ihre Interessen oder Grundrechte und Grundfreiheiten nicht überwiegen.' },
          { h: 'Neuigkeiten vom Bau und Änderungen im Angebot', p: 'Wenn Sie im Formular ankreuzen, dass Sie Neuigkeiten erhalten möchten, senden wir Ihnen an die angegebene E-Mail-Adresse Informationen über den Baufortschritt und über Änderungen im Angebot des Projekts Ziegermill. Dafür verwenden wir Ihren Namen und Ihre E-Mail-Adresse.' },
          { p: 'Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Die Einwilligung ist freiwillig, sie ist keine Bedingung für das Absenden des Formulars, und Sie können sie jederzeit widerrufen – über den Link in jeder zugesandten E-Mail oder durch eine Nachricht an den in Punkt 1 genannten Kontakt. Der Widerruf berührt nicht die Rechtmäßigkeit der Verarbeitung bis zum Widerruf.' },
          { h: 'Buchhaltung und gesetzliche Pflichten', p: 'Daten in Buchungsbelegen und zugehörigen Aufzeichnungen verarbeiten wir zur Führung der Buchhaltung, zum Nachweis von Geschäftsvorfällen und zur Erfüllung der damit verbundenen gesetzlichen Pflichten.' },
          { p: 'Rechtsgrundlage ist Art. 6 Abs. 1 lit. c DSGVO, insbesondere in Verbindung mit dem slowakischen Gesetz Nr. 431/2002 Slg. über die Buchhaltung.' },
          { h: 'Schutz von Rechten und Sicherheit', p: 'Im erforderlichen Umfang verarbeiten wir Daten auch zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen sowie zum Schutz der Website und der Informationssysteme vor Missbrauch.' },
          { p: 'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Die berechtigten Interessen sind der Schutz unserer Rechte, die Sicherheit der Kommunikation und der zuverlässige Betrieb der Dienste.' },
          { h: 'Besucherzahlen der Website', p: 'Die Besuche der Website messen wir mit Cloudflare Web Analytics. Der Dienst verwendet keine Cookies, speichert nichts auf Ihrem Gerät und erstellt keine Besucherprofile – wir erhalten nur zusammengefasste Besuchszahlen der einzelnen Seiten.' },
          { p: 'Rechtsgrundlage ist das berechtigte Interesse nach Art. 6 Abs. 1 lit. f DSGVO, nämlich die Verbesserung der Website.' },
          { h: 'Bearbeitung von Anträgen nach der DSGVO', p: 'Wir verarbeiten personenbezogene Daten, um Ihre Anträge auf Ausübung der Rechte nach der DSGVO zu bearbeiten und deren Erledigung nachzuweisen.' },
          { p: 'Rechtsgrundlage ist die Erfüllung einer rechtlichen Verpflichtung nach Art. 6 Abs. 1 lit. c DSGVO.' },
        ],
      },
    ],
  },
};

const fill = (s: string) => s.replace('{name}', company.name).replace('{address}', company.address).replace('{ico}', company.ico).replace('{register}', company.register);

export default function PrivacyPage({ lang }: { lang: Lang }) {
  const t = PRIVACY[lang];
  return (
    <div className={`${googleSans.className} zm-page bg-zm-orange text-black antialiased`}>
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 pt-10 lg:grid lg:grid-cols-2 lg:gap-6 lg:px-6 lg:pt-[52px]">
        <div className="lg:max-w-[565px]">
          <h1 className="text-[44px] font-bold leading-none tracking-[-1.32px] lg:text-[72px] lg:tracking-[-2.16px]">{t.title}</h1>
          <p className="mt-6 text-[18px] leading-[1.45] lg:mt-[29px]"><strong className="font-bold">{t.lead[0]}</strong> {t.lead[1]}</p>
        </div>
        <div className="mt-10 flex flex-col gap-[52px] bg-white px-6 py-10 text-zm-dark lg:mt-0 lg:p-[52px]">
          {t.sections.map((s) => (
            <section key={s.title} className="flex flex-col gap-5">
              <h2 className="text-[24px] font-medium leading-[1.25] tracking-[-0.72px] lg:text-[28px] lg:tracking-[-0.84px]">{s.title}</h2>
              <div className="flex flex-col gap-2 text-[18px] leading-[1.25]">
                {s.blocks.map((b, i) => (
                  <React.Fragment key={i}>
                    {b.h && <h3 className="font-bold">{b.h}</h3>}
                    <p>{fill(b.p)}</p>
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
