/* THE ENGLISH TEXTS. This file sets the pattern: German (de.ts) and Spanish (es.ts) need exactly the same entries.
   When one is missing there, "pnpm build" stops and names it. */

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
const numbers = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

export const en = {
  /* browser tab, search engines and shared links */
  page: {
    title: 'Lucio Orlando, full-stack developer',
    description: 'Lucio Orlando, full-stack developer and founder of DivePilot. Projects with TypeScript, React, NestJS and PostgreSQL, a world trip and a CV to download.',
    shared: 'DivePilot, typst-swiss, Rappenspalter and Tellerwoche: what I build, and my CV.',
  },
  menu: { projects: 'Projects', trip: 'Trip', cv: 'CV', contact: 'Contact', language: 'Language', skip: 'Skip to the content' },
  /* an address that does not exist: title, text, button */
  notFound: ['Page not found', 'Nothing is at this address. The projects, the CV and the contact are all on the start page.', 'Go to the start page'],
  opening: {
    role: 'Full-stack developer and founder of DivePilot',
    /* count is the number of projects */
    intro: (count: number) => 'I build software from the database to the last pixel. ' + (count === 1 ? 'This one is mine.' : `These ${numbers[count] ?? count} are mine.`),
    photo: 'Demo photo by Vitaly Gariev, Unsplash',
    portrait: 'Portrait of Lucio Orlando',
  },

  /* one entry per project in src/data/projects.ts, under the same id. steps are [title, text], links are [text, address]. */
  projects: {
    divepilot: {
      line: 'The whole dive centre in one app',
      about: 'I design and build it, from database to deployment. React, NestJS, PostgreSQL and Stripe, and an iPhone app in Swift.',
      links: [['Visit DivePilot', 'https://divepilot.app']],
      steps: [
        ['A whole dive centre in one app', 'Bookings, boats, gear, courses, staff and bills. It has 19 features and speaks seven languages.'],
        ['It starts with a guest', 'Anna books on her phone. She sees the places that are really left, in the centre’s own colours.'],
        ['The office has it at once', 'Nobody types it in twice, and the app shows what is still missing: Anna has one form to sign.'],
        ['Anna gets her seat', 'Groups, guides and gear are on one page for the boat. Drag her onto the map, or let the app seat everyone.'],
        ['The crew sees it live', 'The board in the centre shows who has checked in and who is still missing.'],
        ['And after the dive', 'Every dive and rental is on the bill already, and guests get their dive log on the phone.'],
      ],
    },
    typst: {
      line: 'Turns plain text into Swiss Style documents',
      about: 'Open source, with a command line tool and an editor in the browser. Built with Typst and Python.',
      links: [['Documentation', 'https://lucio-orlando.github.io/typst-swiss/'], ['GitHub', 'https://github.com/lucio-orlando/typst-swiss']],
      steps: [
        ['You write plain text', 'No boxes to drag around, no styles to repair. This is my CV as I type it.'],
        ['Each line finds its place', 'Twelve columns, one typeface, one accent colour. It’s my real CV, shortened and without private details.'],
        ['Then a letter', 'Same design, other content. Nothing to set up again.'],
        ['Or a report, or a poster', 'Slides, invoices, a whole thesis: there are 14 templates. Type one command, change the text, get the PDF.'],
      ],
    },
    rappen: {
      line: 'Ten minutes a month for the money of two',
      about: 'Runs on your own computer, without a bank connection. TypeScript, React, NestJS, PostgreSQL.',
      links: [['Documentation', 'https://lucio-orlando.github.io/rappenspalter/'], ['GitHub', 'https://github.com/lucio-orlando/rappenspalter']],
      steps: [
        ['What the bank sends you', 'A card bill nobody wants to read. The household shown here is invented.'],
        ['Sorted into a month', 'The app cleans up each line and knows most shops by itself. The rest it asks once per shop.'],
        ['Split between two', 'Half each or by salary. It keeps track of who owes whom.'],
        ['One thing to change', 'Ten minutes a month, then you both pick one goal for the next.'],
      ],
    },
    tellerwoche: {
      line: 'Plans the week’s meals for one household',
      about: 'Runs in Docker on a server at home. TypeScript, Next.js, React, PostgreSQL.',
      links: [['Documentation', 'https://lucio-orlando.github.io/tellerwoche/'], ['GitHub', 'https://github.com/lucio-orlando/tellerwoche']],
      steps: [
        ['A colour for every day', 'What’s for dinner, and who eats it. The app speaks five languages, here German, and the household is invented.'],
        ['One dish, a portion for each', 'Everyone gets a share that fits their calorie goal. The food values come from the Swiss database.'],
        ['The list follows the plan', 'It holds what the meals need and the kitchen doesn’t have. The colours say which day it’s for.'],
        ['One step at a time', 'Large type for cooking, and at the end the app says how much goes on each plate.'],
      ],
    },
  },

  trip: {
    name: 'World trip',
    about: 'August 2025 to August 2026',
    steps: [
      ['17 countries in 13 months', 'It started in Guatemala, and my laptop came along.'],
      ['Now I speak Spanish', 'I learned it on the way and speak it fluently today. In eight of the 17 countries, the orange ones, it’s the everyday language.'],
      ['DivePilot started on the way', 'In January 2026, in Japan. I kept building it through the next eight countries.'],
      ['Home with a language and a product', 'The last stop was Egypt, at the end of August 2026.'],
    ],
  },
  /* the names on the map; the word on the left stays English in every language */
  countries: {
    'Guatemala': 'Guatemala', 'Honduras': 'Honduras', 'El Salvador': 'El Salvador', 'Mexico': 'Mexico', 'Nicaragua': 'Nicaragua', 'Costa Rica': 'Costa Rica',
    'United Kingdom': 'United Kingdom', 'Switzerland': 'Switzerland', 'Italy': 'Italy', 'Sri Lanka': 'Sri Lanka', 'Japan': 'Japan', 'Argentina': 'Argentina',
    'Colombia': 'Colombia', 'Vietnam': 'Vietnam', 'Cambodia': 'Cambodia', 'Thailand': 'Thailand', 'Indonesia': 'Indonesia', 'Egypt': 'Egypt',
  },

  cv: {
    title: 'Curriculum vitae',
    profile: 'Over four years of experience with web applications, front end and back end. Most recently I designed and built DivePilot, from the database to deployment.',
    download: 'Download CV',
    /* how the pages in the other languages call this CV */
    thisOne: 'CV in English',
    lanes: { work: 'Work', study: 'Studies', away: 'Service and travel' },
    groups: { experience: 'Experience', education: 'Education' },
    skills: 'Skills',
    languages: 'Languages',
    levels: { expert: 'Expert', advanced: 'Advanced', native: 'Native', fluent: 'Fluent', good: 'Good' },
    hobbies: 'Away from the screen: scuba diving, football, tennis and travelling.',
    months,
    now: 'now',
    period: (from: string, to: string) => `${from} to ${to}`,
    /* one entry per id in src/data/profile.ts; org only where it is not a name */
    entries: {
      itprint: { title: 'Full-stack developer', points: ['DivePilot, a platform for dive centres, with NestJS, PostgreSQL and React', 'Online booking, guest registration and Stripe payments, deployed with Docker and Nginx'] },
      worldtrip: { title: 'World trip', org: '17 countries, from Guatemala to Egypt', points: ['Learned Spanish, now fluent', 'Started DivePilot on the way'] },
      developer: { title: 'Web and application developer', points: ['Web applications with PHP (Laminas and Symfony), MySQL and Angular', 'Looked after Apache web servers on Linux', 'Helped train the apprentices'] },
      asia: { title: 'Southeast Asia trip', org: 'Thailand, Philippines, Malaysia, Indonesia', points: [] },
      army: { title: 'Specialized sanitary support soldier', org: 'Swiss Military', points: ['First responder in emergencies', 'Working calmly under stress'] },
      junior: { title: 'Web and application developer', points: ['Web applications with PHP (Laminas), MySQL, HTML and CSS', 'First-level support'] },
      apprenticeship: { title: 'Apprenticeship as an application developer', points: ['Four years of learning the trade on real applications'] },
      bachelor: { title: 'BSc in Computer Science', points: ['Software engineering, algorithms and data structures'] },
      divemaster: { title: 'PADI Divemaster', points: ['Led groups and helped train new divers'] },
      berufsmatura: { title: 'Technical Berufsmatura', points: ['Mathematics, physics and programming, next to the apprenticeship'] },
    },
  },

  /* the CV as a PDF: more formal than the page. Dates, employers, skills and languages come from src/data/profile.ts, role and levels from above. */
  pdf: {
    now: 'now',
    nationality: ['Nationality', 'Swiss / Italian'],
    profile: 'An organized and reliable software developer with over 4 years of experience in building responsive and user-friendly web applications. Experienced in both front-end and back-end development, most recently designing and implementing DivePilot, a full-stack SaaS platform for dive centers, from database to deployment. Additionally, possesses strong supervisory and leadership skills acquired as a Divemaster.',
    sections: { experience: 'Work experience', education: 'Education', skills: 'IT skills', languages: 'Languages', hobbies: 'Hobbies', references: 'References' },
    /* only the titles that differ from the page */
    titles: {
      developer: 'Web / application developer',
      junior: 'Web / application developer',
      apprenticeship: 'Apprenticeship as an application developer',
      bachelor: 'Bachelor of Science in Computer Science',
      berufsmatura: 'Technical Berufsmatura',
    },
    points: {
      itprint: [
        'Implemented DivePilot, a multi-tenant SaaS platform for dive centers, using NestJS, PostgreSQL and React',
        'Built online booking, guest registration and Stripe payments; deployed with Docker and Nginx',
      ],
      worldtrip: [
        'Learned Spanish to a fluent level',
        'Started DivePilot on the way, in Japan in January 2026',
      ],
      developer: [
        'Developed web applications using PHP (Laminas & Symfony Framework), MySQL and Angular',
        'Supervised Apache web servers in a Linux environment',
        'Co-trained apprentices',
      ],
      army: [
        'Handled tasks under stress',
        'Performed first emergency responder duties',
      ],
      junior: [
        'Developed web applications using PHP (Laminas Framework), MySQL, HTML and CSS',
        'Handled simple first-level-support requests',
      ],
      apprenticeship: [
        'Developed applications and gained expertise in software development methodologies',
        'Enhanced programming skills through hands-on coding and debugging experience',
      ],
      bachelor: [
        'Developed foundational skills in software engineering, algorithms, and data structures',
        'Applied theoretical knowledge to solve real-world coding challenges and optimize algorithms',
      ],
      divemaster: [
        'Led dive excursions, ensuring safety and enjoyment for diverse groups of divers',
        'Supported training of new divers, fostering skills and confidence in the water',
      ],
      berufsmatura: [
        'Specialized in technical studies, focusing on practical applications in computer science',
        'Achieved a well-rounded foundation in mathematics, physics, and programming basics',
      ],
    },
    languages: { Deutsch: 'German', Español: 'Spanish', English: 'English', Italiano: 'Italian' },
    hobbies: 'Scuba diving, football, tennis, traveling',
    references: 'References are available on request.',
  },
  /* the shortened CV in the typst-swiss chapter: it has to fit on one page */
  sheet: {
    profile: ['Over four years of experience in web applications,', 'front-end and back-end.'],
    apprenticeship: 'Apprenticeship as an application developer',
    points: { itprint: ['DivePilot with NestJS, PostgreSQL and React', 'Online booking, registration, Stripe payments'], developer: ['PHP, Laminas, Symfony, MySQL and Angular'] },
    speaks: ['Speaks', 'German, Spanish, English and Italian'],
  },

  contact: {
    title: 'Nice to meet you',
    text: 'I’m Swiss and Italian. Write to me in German, Spanish, English or Italian.',
    button: ['Write to me', 'https://divepilot.app/contact'],
  },

  /* inside the animations; most are descriptions for screen readers */
  scenes: {
    booking: {
      wall: 'Many screens of DivePilot: calendar, bookings, courses, equipment, staff, forms and bills',
      list: 'DivePilot, the list of bookings',
      detail: 'The booking of the demo guest Anna Bianchi with an arrival checklist',
      trip: 'A boat trip with its groups and seats',
      board: 'The departure board with everyone who has checked in',
      phone: 'The booking page on a phone',
      seats: 'The seat map of the boat',
      bill: 'A guest’s bill with dives, tank and rental computer',
      log: 'The dive log on the guest’s phone',
    },
    typeset: {
      cv: 'The CV of Lucio Orlando, set with typst-swiss',
      letter: 'A letter made with typst-swiss',
      report: 'A report made with typst-swiss',
      poster: 'A poster made with typst-swiss',
    },
    split: {
      transport: 'Transport', subscriptions: 'Subscriptions', shopping: 'Shopping', restaurants: 'Restaurants', leisure: 'Leisure',
      owe: 'You owe Marco',
      goal: 'Our goal for next month',
      cook: 'Cook on Sundays for Monday',
      month: 'Rappenspalter, what the household kept in November',
    },
    week: {
      days: 'Tellerwoche, a week from Monday to Sunday with each day in its own colour',
      portions: 'A dinner on a phone, divided between Anna, Beat and Mia',
      shopping: 'The shopping list on a phone, with the days in their colours',
      cooking: 'Cooking on a phone, step 4 of 5 in large type',
    },
  },
} as const;

/* the pattern itself: the same entries and the same number of steps, with any text */
type Same<T> = T extends string ? string : T extends (...given: infer G) => string ? (...given: G) => string : { readonly [K in keyof T]: Same<T[K]> };
export type Texts = Same<typeof en>;
