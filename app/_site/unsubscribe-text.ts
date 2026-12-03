import type { Lang } from './content';

// Texts of the newsletter's unsubscribe page (app/_site/Unsubscribe.tsx); apart from it so the server pages can read the titles.
export const UNSUBSCRIBE: Record<Lang, { title: string; description: string; text: string; button: string; working: string; done: string; bad: string; failed: string; home: string }> = {
  SK: {
    title: 'Odhlásenie z noviniek', description: 'Odhlásenie z e-mailových noviniek projektu Ziegermill.',
    text: 'Jedným kliknutím prestaneme na vašu adresu posielať novinky o projekte Ziegermill.',
    button: 'Odhlásiť sa', working: 'Odhlasujem…',
    done: 'Hotovo. Novinky vám už posielať nebudeme. Ak si to rozmyslíte, stačí znova vyplniť formulár na našej stránke.',
    bad: 'Tento odkaz nie je platný. Skúste ho otvoriť znova priamo z e-mailu s novinkami.',
    failed: 'Odhlásenie sa nepodarilo. Skúste to, prosím, o chvíľu znova.', home: 'Späť na úvodnú stránku',
  },
  EN: {
    title: 'Unsubscribe from the news', description: 'Unsubscribe from the Ziegermill project’s e-mail news.',
    text: 'With one click we will stop sending news about the Ziegermill project to your address.',
    button: 'Unsubscribe', working: 'Unsubscribing…',
    done: 'Done. We will not send you any more news. If you change your mind, just fill in the form on our website again.',
    bad: 'This link is not valid. Please open it again straight from the news e-mail.',
    failed: 'We could not unsubscribe you. Please try again in a moment.', home: 'Back to the homepage',
  },
  DE: {
    title: 'Von den Neuigkeiten abmelden', description: 'Abmeldung von den E-Mail-Neuigkeiten des Projekts Ziegermill.',
    text: 'Mit einem Klick senden wir keine Neuigkeiten zum Projekt Ziegermill mehr an Ihre Adresse.',
    button: 'Abmelden', working: 'Wird abgemeldet…',
    done: 'Erledigt. Wir senden Ihnen keine Neuigkeiten mehr. Falls Sie es sich anders überlegen, füllen Sie einfach erneut das Formular auf unserer Website aus.',
    bad: 'Dieser Link ist nicht gültig. Bitte öffnen Sie ihn erneut direkt aus der E-Mail mit den Neuigkeiten.',
    failed: 'Die Abmeldung ist fehlgeschlagen. Bitte versuchen Sie es gleich noch einmal.', home: 'Zurück zur Startseite',
  },
};
