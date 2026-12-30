/* THE GERMAN TEXTS, in Swiss spelling (ss). Same entries as in en.ts. */
import type { Texts } from './en';

const months = ['Jan.', 'Feb.', 'März', 'April', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'] as const;
const numbers = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];

export const de: Texts = {
  /* browser tab, search engines and shared links */
  page: {
    title: 'Lucio Orlando, Full-Stack-Entwickler',
    description: 'Lucio Orlando, Full-Stack-Entwickler und Gründer von DivePilot. Projekte mit TypeScript, React, NestJS und PostgreSQL, eine Weltreise und ein CV zum Herunterladen.',
    shared: 'DivePilot, typst-swiss, Rappenspalter und Tellerwoche: was ich entwickle, und mein CV.',
  },
  menu: { projects: 'Projekte', trip: 'Reise', cv: 'CV', contact: 'Kontakt', language: 'Sprache', skip: 'Zum Inhalt' },
  /* an address that does not exist: title, text, button */
  notFound: ['Seite nicht gefunden', 'Unter dieser Adresse gibt es nichts. Projekte, CV und Kontakt sind alle auf der Startseite.', 'Zur Startseite'],
  opening: {
    role: 'Full-Stack-Entwickler und Gründer von DivePilot',
    /* count is the number of projects */
    intro: (count: number) => 'Ich baue Software, von der Datenbank bis zum letzten Pixel. ' + (count === 1 ? 'Dieses Projekt ist von mir.' : `Diese ${numbers[count] ?? count} sind von mir.`),
    photo: 'Demo-Foto von Vitaly Gariev, Unsplash',
    portrait: 'Porträt von Lucio Orlando',
  },

  /* one entry per project in src/data/projects.ts, under the same id. steps are [title, text], links are [text, address]. */
  projects: {
    divepilot: {
      line: 'Das ganze Tauchcenter in einer App',
      about: 'Ich gestalte und entwickle alles selbst, von der Datenbank bis zum Deployment. React, NestJS, PostgreSQL und Stripe, dazu eine iPhone-App in Swift.',
      links: [['DivePilot ansehen', 'https://divepilot.app/de/']],
      steps: [
        ['Ein ganzes Tauchcenter in einer App', 'Buchungen, Boote, Ausrüstung, Kurse, Team und Rechnungen. 19 Funktionen in sieben Sprachen.'],
        ['Es beginnt mit einem Gast', 'Anna bucht am Handy. Sie sieht, welche Plätze wirklich noch frei sind, in den Farben des Centers.'],
        ['Im Büro ist es sofort da', 'Niemand tippt etwas ab, und die App zeigt, was noch fehlt: Anna muss ein Formular unterschreiben.'],
        ['Anna bekommt ihren Platz', 'Gruppen, Guides und Ausrüstung stehen auf einer Seite. Anna auf den Bootsplan ziehen, oder die App verteilt alle Plätze.'],
        ['Die Crew sieht es live', 'Die Tafel im Center zeigt, wer eingecheckt hat und wer noch fehlt.'],
        ['Und nach dem Tauchgang', 'Jeder Tauchgang und jede Miete steht schon auf der Rechnung, und das Logbuch kommt aufs Handy.'],
      ],
    },
    typst: {
      line: 'Macht aus reinem Text Dokumente im Swiss Style',
      about: 'Open Source, mit Kommandozeilen-Tool und Editor im Browser. Gebaut mit Typst und Python.',
      links: [['Dokumentation', 'https://lucio-orlando.github.io/typst-swiss/'], ['GitHub', 'https://github.com/lucio-orlando/typst-swiss']],
      steps: [
        ['Am Anfang ist nur Text', 'Keine Kästen verschieben, keine Formatvorlagen reparieren. So tippe ich meinen Lebenslauf.'],
        ['Jede Zeile findet ihren Platz', 'Zwölf Spalten, eine Schrift, eine Akzentfarbe. Es ist mein echter Lebenslauf, gekürzt und ohne private Angaben.'],
        ['Dann ein Brief', 'Gleiches Design, anderer Inhalt. Nichts muss neu eingerichtet werden.'],
        ['Oder ein Bericht, oder ein Poster', 'Folien, Rechnungen, eine ganze Thesis: Es gibt 14 Vorlagen. Ein Befehl, eigener Text, fertiges PDF.'],
      ],
    },
    rappen: {
      line: 'Zehn Minuten im Monat für das Geld zu zweit',
      about: 'Läuft auf dem eigenen Computer, ohne Verbindung zur Bank. TypeScript, React, NestJS, PostgreSQL.',
      links: [['Dokumentation', 'https://lucio-orlando.github.io/rappenspalter/'], ['GitHub', 'https://github.com/lucio-orlando/rappenspalter']],
      steps: [
        ['Was die Bank schickt', 'Eine Kartenabrechnung, die niemand lesen will. Der gezeigte Haushalt ist erfunden.'],
        ['Nach Kategorien sortiert', 'Die App räumt jede Zeile auf und kennt die meisten Läden schon. Beim Rest fragt sie einmal pro Laden.'],
        ['Durch zwei geteilt', 'Je zur Hälfte oder nach Lohn. Die App weiss, wer wem etwas schuldet.'],
        ['Ein Ziel für den nächsten Monat', 'Zehn Minuten im Monat, dann einigen sich beide auf ein Ziel.'],
      ],
    },
    tellerwoche: {
      line: 'Plant das Essen einer Woche für einen Haushalt',
      about: 'Läuft in Docker auf einem Server zu Hause. TypeScript, Next.js, React, PostgreSQL.',
      links: [['Dokumentation', 'https://lucio-orlando.github.io/tellerwoche/'], ['GitHub', 'https://github.com/lucio-orlando/tellerwoche']],
      steps: [
        ['Jeder Tag hat seine Farbe', 'Was es gibt und wer mitisst, auf einen Blick. Die App spricht fünf Sprachen, der gezeigte Haushalt ist erfunden.'],
        ['Ein Gericht, für alle die passende Portion', 'Wer ein Kalorienziel hat, bekommt so viel, wie dazu passt. Die Nährwerte stammen aus der Schweizer Datenbank.'],
        ['Die Einkaufsliste folgt dem Plan', 'Darauf steht, was die Gerichte brauchen und zu Hause fehlt. Die Farben zeigen, für welchen Tag.'],
        ['Schritt für Schritt kochen', 'In grosser Schrift, und am Schluss sagt die App, wie viel auf welchen Teller kommt.'],
      ],
    },
  },

  trip: {
    name: 'Weltreise',
    about: 'August 2025 bis August 2026',
    steps: [
      ['17 Länder in 13 Monaten', 'Los ging es in Guatemala, und der Laptop kam mit.'],
      ['Jetzt spreche ich Spanisch', 'Unterwegs gelernt, heute fliessend. In acht der 17 Länder, den orangen, ist es die Alltagssprache.'],
      ['DivePilot entstand unterwegs', 'Im Januar 2026 in Japan. In den nächsten acht Ländern habe ich daran weitergebaut.'],
      ['Zurück mit einer Sprache und einem Produkt', 'Der letzte Halt war Ägypten, Ende August 2026.'],
    ],
  },
  /* the names on the map; the word on the left stays English in every language */
  countries: {
    'Guatemala': 'Guatemala', 'Honduras': 'Honduras', 'El Salvador': 'El Salvador', 'Mexico': 'Mexiko', 'Nicaragua': 'Nicaragua', 'Costa Rica': 'Costa Rica',
    'United Kingdom': 'Grossbritannien', 'Switzerland': 'Schweiz', 'Italy': 'Italien', 'Sri Lanka': 'Sri Lanka', 'Japan': 'Japan', 'Argentina': 'Argentinien',
    'Colombia': 'Kolumbien', 'Vietnam': 'Vietnam', 'Cambodia': 'Kambodscha', 'Thailand': 'Thailand', 'Indonesia': 'Indonesien', 'Egypt': 'Ägypten',
  },

  cv: {
    title: 'Lebenslauf',
    profile: 'Über vier Jahre Erfahrung mit Webanwendungen, im Frontend und im Backend. Zuletzt habe ich DivePilot konzipiert und umgesetzt, von der Datenbank bis zum Deployment.',
    download: 'CV herunterladen',
    /* how the pages in the other languages call this CV */
    thisOne: 'CV auf Deutsch',
    lanes: { work: 'Arbeit', study: 'Ausbildung', away: 'Militär und Reisen' },
    groups: { experience: 'Erfahrung', education: 'Ausbildung' },
    skills: 'Kenntnisse',
    languages: 'Sprachen',
    levels: { expert: 'Sehr gut', advanced: 'Gut', native: 'Muttersprache', fluent: 'Fliessend', good: 'Gut' },
    hobbies: 'Neben dem Bildschirm: Tauchen, Fussball, Tennis und Reisen.',
    months,
    now: 'heute',
    period: (from: string, to: string) => `${from} bis ${to}`,
    /* one entry per id in src/data/profile.ts; org only where it is not a name */
    entries: {
      itprint: { title: 'Full-Stack-Entwickler', points: ['DivePilot, eine Plattform für Tauchcenter, mit NestJS, PostgreSQL und React', 'Online-Buchung, Gästeregistrierung und Stripe-Zahlungen, Deployment mit Docker und Nginx'] },
      worldtrip: { title: 'Weltreise', org: '17 Länder, von Guatemala bis Ägypten', points: ['Spanisch gelernt, heute fliessend', 'DivePilot unterwegs gestartet'] },
      developer: { title: 'Web- und Applikationsentwickler', points: ['Webanwendungen mit PHP (Laminas und Symfony), MySQL und Angular', 'Betreuung von Apache-Webservern unter Linux', 'Mitbetreuung von Lernenden'] },
      asia: { title: 'Reise durch Südostasien', org: 'Thailand, Philippinen, Malaysia, Indonesien', points: [] },
      army: { title: 'Sanitätssoldat', org: 'Schweizer Armee', points: ['Ersthelfer im Notfall', 'Ruhiges Arbeiten unter Stress'] },
      junior: { title: 'Web- und Applikationsentwickler', points: ['Webanwendungen mit PHP (Laminas), MySQL, HTML und CSS', 'First-Level-Support'] },
      apprenticeship: { title: 'Lehre als Informatiker EFZ, Applikationsentwicklung', points: ['Vier Jahre Praxis an echten Anwendungen'] },
      bachelor: { title: 'BSc in Informatik', points: ['Software Engineering, Algorithmen und Datenstrukturen'] },
      divemaster: { title: 'PADI Divemaster', points: ['Gruppen geführt und bei der Tauchausbildung mitgeholfen'] },
      berufsmatura: { title: 'Technische Berufsmaturität', points: ['Mathematik, Physik und Programmierung, neben der Lehre'] },
    },
  },

  /* the CV as a PDF: more formal than the page. Dates, employers, skills and languages come from src/data/profile.ts, role and levels from above. */
  pdf: {
    now: 'heute',
    nationality: ['Nationalität', 'Schweiz / Italien'],
    profile: 'Organisierter und zuverlässiger Softwareentwickler mit über vier Jahren Erfahrung in der Entwicklung responsiver und benutzerfreundlicher Webanwendungen. Erfahren in Front- und Backend-Entwicklung, zuletzt mit Konzeption und Umsetzung von DivePilot, einer Full-Stack-SaaS-Plattform für Tauchcenter, von der Datenbank bis zum Deployment. Zudem ausgeprägte Führungs- und Aufsichtskompetenz aus der Tätigkeit als Divemaster.',
    sections: { experience: 'Berufserfahrung', education: 'Ausbildung', skills: 'IT-Kenntnisse', languages: 'Sprachen', hobbies: 'Hobbys', references: 'Referenzen' },
    /* only the titles that differ from the page */
    titles: {
      developer: 'Web- / Applikationsentwickler',
      junior: 'Web- / Applikationsentwickler',
      apprenticeship: 'Lehre als Informatiker EFZ Applikationsentwicklung',
      bachelor: 'Bachelor of Science in Informatik',
      berufsmatura: 'Technische Berufsmaturität',
    },
    points: {
      itprint: [
        'Entwicklung von DivePilot, einer mandantenfähigen SaaS-Plattform für Tauchcenter, mit NestJS, PostgreSQL und React',
        'Umsetzung von Online-Buchung, Gästeregistrierung und Stripe-Zahlungen; Deployment mit Docker und Nginx',
      ],
      worldtrip: [
        'Spanisch gelernt, heute fliessend',
        'DivePilot unterwegs gestartet, im Januar 2026 in Japan',
      ],
      developer: [
        'Entwicklung von Webanwendungen mit PHP (Laminas & Symfony Framework), MySQL und Angular',
        'Betreuung von Apache-Webservern in einer Linux-Umgebung',
        'Mitbetreuung von Lernenden',
      ],
      army: [
        'Arbeiten unter Stress',
        'Aufgaben als Ersthelfer im Notfall',
      ],
      junior: [
        'Entwicklung von Webanwendungen mit PHP (Laminas Framework), MySQL, HTML und CSS',
        'Bearbeitung einfacher First-Level-Support-Anfragen',
      ],
      apprenticeship: [
        'Entwicklung von Applikationen und Aufbau von Fachwissen in Methoden der Softwareentwicklung',
        'Vertiefung der Programmierkenntnisse durch praktisches Programmieren und Debugging',
      ],
      bachelor: [
        'Grundlagen in Software Engineering, Algorithmen und Datenstrukturen',
        'Anwendung theoretischen Wissens auf praxisnahe Programmieraufgaben und Optimierung von Algorithmen',
      ],
      divemaster: [
        'Leitung von Tauchausflügen mit Verantwortung für Sicherheit und Erlebnis unterschiedlicher Gruppen',
        'Unterstützung bei der Ausbildung neuer Taucherinnen und Taucher',
      ],
      berufsmatura: [
        'Schwerpunkt Technik mit praktischem Bezug zur Informatik',
        'Breite Grundlagen in Mathematik, Physik und Programmierung',
      ],
    },
    languages: { Deutsch: 'Deutsch', Español: 'Spanisch', English: 'Englisch', Italiano: 'Italienisch' },
    hobbies: 'Tauchen, Fussball, Tennis, Reisen',
    references: 'Referenzen auf Anfrage.',
  },
  /* the shortened CV in the typst-swiss chapter: it has to fit on one page */
  sheet: {
    profile: ['Über vier Jahre Erfahrung mit Webanwendungen,', 'im Frontend und im Backend.'],
    apprenticeship: 'Informatiker EFZ Applikationsentwicklung',
    points: { itprint: ['DivePilot mit NestJS, PostgreSQL und React', 'Online-Buchung, Registrierung, Stripe-Zahlungen'], developer: ['PHP, Laminas, Symfony, MySQL und Angular'] },
    speaks: ['Spricht', 'Deutsch, Spanisch, Englisch und Italienisch'],
  },

  contact: {
    title: 'Freut mich',
    text: 'Ich bin Schweizer und Italiener. Nachrichten gerne auf Deutsch, Spanisch, Englisch oder Italienisch.',
    button: ['Nachricht schreiben', 'https://divepilot.app/de/kontakt'],
  },

  /* inside the animations; most are descriptions for screen readers */
  scenes: {
    booking: {
      wall: 'Viele Ansichten von DivePilot: Kalender, Buchungen, Kurse, Ausrüstung, Team, Formulare und Rechnungen',
      list: 'DivePilot, die Liste der Buchungen',
      detail: 'Die Buchung des Demo-Gasts Anna Bianchi mit einer Checkliste für die Ankunft',
      trip: 'Eine Bootsfahrt mit Gruppen und Plätzen',
      board: 'Die Abfahrtstafel mit allen, die eingecheckt haben',
      phone: 'Die Buchungsseite auf dem Handy',
      seats: 'Der Platzplan des Boots',
      bill: 'Die Rechnung eines Gasts mit Tauchgängen, Flasche und Mietcomputer',
      log: 'Das Logbuch auf dem Handy des Gasts',
    },
    typeset: {
      cv: 'Der Lebenslauf von Lucio Orlando, gesetzt mit typst-swiss',
      letter: 'Ein Brief, erstellt mit typst-swiss',
      report: 'Ein Bericht, erstellt mit typst-swiss',
      poster: 'Ein Poster, erstellt mit typst-swiss',
    },
    split: {
      transport: 'Verkehr', subscriptions: 'Abos', shopping: 'Einkaufen', restaurants: 'Restaurants', leisure: 'Freizeit',
      owe: 'Du schuldest Marco',
      goal: 'Unser Ziel für nächsten Monat',
      cook: 'Sonntags für Montag kochen',
      month: 'Rappenspalter, was dem Haushalt im November geblieben ist',
    },
    week: {
      days: 'Tellerwoche, eine Woche von Montag bis Sonntag, jeder Tag in seiner Farbe',
      portions: 'Ein Abendessen auf dem Handy, aufgeteilt auf Anna, Beat und Mia',
      shopping: 'Die Einkaufsliste auf dem Handy, mit den Tagen in ihren Farben',
      cooking: 'Kochen mit dem Handy, Schritt 4 von 5 in grosser Schrift',
    },
  },
};
