/* THE SPANISH TEXTS, in Latin American Spanish. Same entries as in en.ts. */
import type { Texts } from './en';

const months = ['ene.', 'feb.', 'mar.', 'abr.', 'mayo', 'jun.', 'jul.', 'ago.', 'sept.', 'oct.', 'nov.', 'dic.'] as const;
const numbers = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];

export const es: Texts = {
  /* browser tab, search engines and shared links */
  page: {
    title: 'Lucio Orlando, desarrollador full-stack',
    description: 'Lucio Orlando, desarrollador full-stack y fundador de DivePilot. Proyectos con TypeScript, React, NestJS y PostgreSQL, una vuelta al mundo y un CV para descargar.',
    shared: 'DivePilot, typst-swiss, Rappenspalter y Tellerwoche: lo que desarrollo, y mi CV.',
  },
  menu: { projects: 'Proyectos', trip: 'Viaje', cv: 'CV', contact: 'Contacto', language: 'Idioma', skip: 'Ir al contenido' },
  /* an address that does not exist: title, text, button */
  notFound: ['Página no encontrada', 'No hay nada en esta dirección. Los proyectos, el CV y el contacto están en la página de inicio.', 'Ir a la página de inicio'],
  opening: {
    role: 'Desarrollador full-stack y fundador de DivePilot',
    /* count is the number of projects */
    intro: (count: number) => 'Desarrollo software, desde la base de datos hasta el último píxel. ' + (count === 1 ? 'Este es mío.' : `Estos ${numbers[count] ?? count} son míos.`),
    photo: 'Foto de muestra de Vitaly Gariev, Unsplash',
    portrait: 'Retrato de Lucio Orlando',
  },

  /* one entry per project in src/data/projects.ts, under the same id. steps are [title, text], links are [text, address]. */
  projects: {
    divepilot: {
      line: 'Todo el centro de buceo en una app',
      about: 'La diseño y desarrollo yo, desde la base de datos hasta el despliegue. React, NestJS, PostgreSQL y Stripe, y una app para iPhone en Swift.',
      links: [['Ver DivePilot', 'https://divepilot.app/es/']],
      steps: [
        ['Todo un centro de buceo en una app', 'Reservas, barcos, equipos, cursos, personal y facturas. Tiene 19 funciones y habla siete idiomas.'],
        ['Empieza con una clienta', 'Anna reserva desde el celular. Ve los lugares que quedan de verdad, con los colores del centro.'],
        ['La oficina lo tiene al instante', 'Nadie lo escribe dos veces, y la app muestra lo que falta: Anna tiene que firmar un formulario.'],
        ['Anna ya tiene su asiento', 'Grupos, guías y equipos están en una sola página. Se arrastra a Anna al plano, o la app sienta a todos.'],
        ['El equipo lo ve en vivo', 'La pantalla del centro muestra quién ha llegado y quién falta todavía.'],
        ['Y después de la inmersión', 'Cada inmersión y cada alquiler ya están en la factura, y el registro de buceo llega al celular.'],
      ],
    },
    typst: {
      line: 'Convierte texto simple en documentos de estilo suizo',
      about: 'Código abierto, con herramienta de línea de comandos y editor en el navegador. Hecho con Typst y Python.',
      links: [['Documentación', 'https://lucio-orlando.github.io/typst-swiss/'], ['GitHub', 'https://github.com/lucio-orlando/typst-swiss']],
      steps: [
        ['Al principio solo hay texto', 'Sin cajas que mover ni estilos que arreglar. Así escribo mi currículum.'],
        ['Cada línea encuentra su lugar', 'Doce columnas, una tipografía, un color de acento. Es mi currículum real, resumido y sin datos privados.'],
        ['Luego, una carta', 'El mismo diseño, otro contenido. No hay que configurar nada de nuevo.'],
        ['O un informe, o un póster', 'Presentaciones, facturas, una tesis entera: hay 14 plantillas. Un comando, el texto propio y el PDF está listo.'],
      ],
    },
    rappen: {
      line: 'Diez minutos al mes para el dinero de dos',
      about: 'Funciona en la propia computadora, sin conexión con el banco. TypeScript, React, NestJS, PostgreSQL.',
      links: [['Documentación', 'https://lucio-orlando.github.io/rappenspalter/'], ['GitHub', 'https://github.com/lucio-orlando/rappenspalter']],
      steps: [
        ['Lo que manda el banco', 'Un estado de cuenta que nadie quiere leer. El hogar que se muestra es inventado.'],
        ['Ordenado por categorías', 'La app limpia cada línea y ya conoce casi todas las tiendas. Por las demás pregunta una sola vez.'],
        ['Repartido entre dos', 'A medias o según el sueldo. La app sabe quién le debe a quién.'],
        ['Una cosa que cambiar', 'Diez minutos al mes, y luego se elige entre los dos una meta para el siguiente.'],
      ],
    },
    tellerwoche: {
      line: 'Planifica las comidas de la semana para un hogar',
      about: 'Funciona con Docker en un servidor en casa. TypeScript, Next.js, React, PostgreSQL.',
      links: [['Documentación', 'https://lucio-orlando.github.io/tellerwoche/'], ['GitHub', 'https://github.com/lucio-orlando/tellerwoche']],
      steps: [
        ['Cada día tiene su color', 'Qué se come y quién come. La app habla cinco idiomas, aquí alemán, y el hogar que se muestra es inventado.'],
        ['Un plato, una porción para cada quien', 'Cada persona recibe lo que corresponde a su meta de calorías. Los valores vienen de la base de datos suiza.'],
        ['La lista sigue al plan', 'Tiene lo que piden las comidas y falta en casa. Los colores dicen para qué día es.'],
        ['Cocinar paso a paso', 'En letra grande, y al final la app dice cuánto va en cada plato.'],
      ],
    },
  },

  trip: {
    name: 'Viaje por el mundo',
    about: 'De agosto de 2025 a agosto de 2026',
    steps: [
      ['17 países en 13 meses', 'Empezó en Guatemala, y la laptop vino conmigo.'],
      ['Ahora hablo español', 'Lo aprendí por el camino y hoy lo hablo con fluidez. En ocho de los 17 países, los de color naranja, es el idioma de todos los días.'],
      ['DivePilot nació por el camino', 'En enero de 2026, en Japón. Seguí desarrollándolo en los ocho países siguientes.'],
      ['De vuelta con un idioma y un producto', 'La última parada fue Egipto, a finales de agosto de 2026.'],
    ],
  },
  /* the names on the map; the word on the left stays English in every language */
  countries: {
    'Guatemala': 'Guatemala', 'Honduras': 'Honduras', 'El Salvador': 'El Salvador', 'Mexico': 'México', 'Nicaragua': 'Nicaragua', 'Costa Rica': 'Costa Rica',
    'United Kingdom': 'Reino Unido', 'Switzerland': 'Suiza', 'Italy': 'Italia', 'Sri Lanka': 'Sri Lanka', 'Japan': 'Japón', 'Argentina': 'Argentina',
    'Colombia': 'Colombia', 'Vietnam': 'Vietnam', 'Cambodia': 'Camboya', 'Thailand': 'Tailandia', 'Indonesia': 'Indonesia', 'Egypt': 'Egipto',
  },

  cv: {
    title: 'Currículum',
    profile: 'Más de cuatro años de experiencia con aplicaciones web, front-end y back-end. Lo más reciente: diseñé y desarrollé DivePilot, desde la base de datos hasta el despliegue.',
    download: 'Descargar CV',
    /* how the pages in the other languages call this CV */
    thisOne: 'CV en español',
    lanes: { work: 'Trabajo', study: 'Formación', away: 'Ejército y viajes' },
    groups: { experience: 'Experiencia', education: 'Formación' },
    skills: 'Conocimientos',
    languages: 'Idiomas',
    levels: { expert: 'Experto', advanced: 'Avanzado', native: 'Lengua materna', fluent: 'Fluido', good: 'Bueno' },
    hobbies: 'Lejos de la pantalla: buceo, fútbol, tenis y viajes.',
    months,
    now: 'hoy',
    period: (from: string, to: string) => `${from} a ${to}`,
    /* one entry per id in src/data/profile.ts; org only where it is not a name */
    entries: {
      itprint: { title: 'Desarrollador full-stack', points: ['DivePilot, una plataforma para centros de buceo, con NestJS, PostgreSQL y React', 'Reservas en línea, registro de clientes y pagos con Stripe, desplegado con Docker y Nginx'] },
      worldtrip: { title: 'Viaje por el mundo', org: '17 países, de Guatemala a Egipto', points: ['Español aprendido, hoy con fluidez', 'Inicio de DivePilot durante el viaje'] },
      developer: { title: 'Desarrollador web y de aplicaciones', points: ['Aplicaciones web con PHP (Laminas y Symfony), MySQL y Angular', 'Mantenimiento de servidores web Apache en Linux', 'Apoyo en la formación de aprendices'] },
      asia: { title: 'Viaje por el Sudeste Asiático', org: 'Tailandia, Filipinas, Malasia, Indonesia', points: [] },
      army: { title: 'Soldado sanitario', org: 'Ejército Suizo', points: ['Primeros auxilios en emergencias', 'Trabajo sereno bajo presión'] },
      junior: { title: 'Desarrollador web y de aplicaciones', points: ['Aplicaciones web con PHP (Laminas), MySQL, HTML y CSS', 'Soporte de primer nivel'] },
      apprenticeship: { title: 'Formación profesional en desarrollo de aplicaciones', points: ['Cuatro años aprendiendo el oficio con aplicaciones reales'] },
      bachelor: { title: 'BSc en Informática', points: ['Ingeniería de software, algoritmos y estructuras de datos'] },
      divemaster: { title: 'PADI Divemaster', points: ['Guía de grupos y apoyo en la formación de nuevos buceadores'] },
      berufsmatura: { title: 'Berufsmatura técnica', points: ['Bachillerato profesional suizo: matemáticas, física y programación, junto a la formación'] },
    },
  },

  /* the CV as a PDF: more formal than the page. Dates, employers, skills and languages come from src/data/profile.ts, role and levels from above. */
  pdf: {
    now: 'actualidad',
    nationality: ['Nacionalidad', 'suiza / italiana'],
    profile: 'Desarrollador de software organizado y confiable, con más de cuatro años de experiencia en el desarrollo de aplicaciones web adaptables y fáciles de usar. Experiencia tanto en front-end como en back-end; recientemente he diseñado e implementado DivePilot, una plataforma SaaS full-stack para centros de buceo, desde la base de datos hasta el despliegue. Además, sólidas capacidades de supervisión y liderazgo adquiridas como Divemaster.',
    sections: { experience: 'Experiencia laboral', education: 'Formación', skills: 'Conocimientos informáticos', languages: 'Idiomas', hobbies: 'Pasatiempos', references: 'Referencias' },
    /* only the titles that differ from the page */
    titles: {
      developer: 'Desarrollador web y de aplicaciones',
      junior: 'Desarrollador web y de aplicaciones',
      apprenticeship: 'Formación profesional como desarrollador de aplicaciones (Informatiker EFZ)',
      bachelor: 'Bachelor of Science en Informática',
      berufsmatura: 'Bachillerato profesional técnico (Berufsmaturität)',
    },
    points: {
      itprint: [
        'Desarrollo de DivePilot, una plataforma SaaS multiinquilino para centros de buceo, con NestJS, PostgreSQL y React',
        'Implementación de reservas en línea, registro de clientes y pagos con Stripe; despliegue con Docker y Nginx',
      ],
      worldtrip: [
        'Español aprendido hasta hablarlo con fluidez',
        'Inicio de DivePilot durante el viaje, en Japón en enero de 2026',
      ],
      developer: [
        'Desarrollo de aplicaciones web con PHP (Laminas y Symfony Framework), MySQL y Angular',
        'Administración de servidores web Apache en un entorno Linux',
        'Participación en la formación de aprendices',
      ],
      army: [
        'Trabajo bajo presión',
        'Primeros auxilios en situaciones de emergencia',
      ],
      junior: [
        'Desarrollo de aplicaciones web con PHP (Laminas Framework), MySQL, HTML y CSS',
        'Atención de solicitudes sencillas de soporte de primer nivel',
      ],
      apprenticeship: [
        'Desarrollo de aplicaciones y conocimientos en metodologías de desarrollo de software',
        'Mejora de las habilidades de programación mediante la práctica y la depuración de código',
      ],
      bachelor: [
        'Bases en ingeniería de software, algoritmos y estructuras de datos',
        'Aplicación de conocimientos teóricos a problemas reales de programación y optimización de algoritmos',
      ],
      divemaster: [
        'Dirección de inmersiones, con responsabilidad por la seguridad y la experiencia de grupos diversos',
        'Apoyo en la formación de nuevos buceadores',
      ],
      berufsmatura: [
        'Especialización técnica con aplicación práctica en la informática',
        'Base sólida en matemáticas, física y fundamentos de programación',
      ],
    },
    languages: { Deutsch: 'Alemán', Español: 'Español', English: 'Inglés', Italiano: 'Italiano' },
    hobbies: 'Buceo, fútbol, tenis, viajar',
    references: 'Referencias disponibles a petición.',
  },
  /* the shortened CV in the typst-swiss chapter: it has to fit on one page */
  sheet: {
    profile: ['Más de cuatro años de experiencia en', 'aplicaciones web, front-end y back-end.'],
    apprenticeship: 'Formación en desarrollo de aplicaciones',
    points: { itprint: ['DivePilot con NestJS, PostgreSQL y React', 'Reservas en línea, registro, pagos con Stripe'], developer: ['PHP, Laminas, Symfony, MySQL y Angular'] },
    speaks: ['Habla', 'Alemán, español, inglés e italiano'],
  },

  contact: {
    title: 'Mucho gusto',
    text: 'Soy suizo e italiano. Respondo en alemán, español, inglés o italiano.',
    button: ['Enviar un mensaje', 'https://divepilot.app/es/contacto'],
  },

  /* inside the animations; most are descriptions for screen readers */
  scenes: {
    booking: {
      wall: 'Muchas pantallas de DivePilot: calendario, reservas, cursos, equipos, personal, formularios y facturas',
      list: 'DivePilot, la lista de reservas',
      detail: 'La reserva de la clienta de muestra Anna Bianchi con una lista para la llegada',
      trip: 'Una salida en barco con sus grupos y asientos',
      board: 'La pantalla de salidas con todas las personas que han llegado',
      phone: 'La página de reservas en el celular',
      seats: 'El plano de asientos del barco',
      bill: 'La factura de una clienta con inmersiones, tanque y computadora de buceo alquilada',
      log: 'El registro de buceo en el celular',
    },
    typeset: {
      cv: 'El currículum de Lucio Orlando, compuesto con typst-swiss',
      letter: 'Una carta hecha con typst-swiss',
      report: 'Un informe hecho con typst-swiss',
      poster: 'Un póster hecho con typst-swiss',
    },
    split: {
      transport: 'Transporte', subscriptions: 'Suscripciones', shopping: 'Compras', restaurants: 'Restaurantes', leisure: 'Tiempo libre',
      owe: 'Le debes a Marco',
      goal: 'Nuestra meta para el próximo mes',
      cook: 'Cocinar el domingo para el lunes',
      month: 'Rappenspalter, lo que le quedó al hogar en noviembre',
    },
    week: {
      days: 'Tellerwoche, una semana de lunes a domingo, cada día con su color',
      portions: 'Una cena en el celular, repartida entre Anna, Beat y Mia',
      shopping: 'La lista de compras en el celular, con los días en sus colores',
      cooking: 'Cocinar con el celular, paso 4 de 5 en letra grande',
    },
  },
};
