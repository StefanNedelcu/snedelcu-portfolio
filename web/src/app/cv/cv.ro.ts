import type { Cv } from './cv';

/** The Romanian page, at `/ro/`. Ștefan approves every change to this text before it ships. */
export const cvRo: Cv = {
  dates: { locale: 'ro', month: 'long', now: 'prezent' },
  name: 'Ștefan Nedelcu',
  description: 'Ștefan Nedelcu, Software Engineer la Microsoft, în echipa Azure Storage API.',
  role: 'Software Engineer la Microsoft, în echipa Azure Storage API.',
  story:
    'Munca mea a coborât treptat în stack: de la aplicații web, la servicii bancare, până la codul care interpretează, autorizează, limitează și facturează fiecare request către Azure Storage. Predau și Cloud Computing cu Azure la Universitatea din București.',
  portraitAlt: 'Ștefan zâmbind, cu ochelari cu rame închise și un pulover de culoare deschisă.',
  links: {
    linkedIn: 'https://www.linkedin.com/in/stefan-m-nedelcu/',
    gitHub: 'https://github.com/StefanNedelcu',
  },
  built: {
    note: 'Construit cu GitHub Copilot, găzduit pe Azure.',
    linkLabel: 'Cum este construit acest site',
    linkHref: 'https://github.com/StefanNedelcu/snedelcu-portfolio',
  },
  themeButton: { toDark: 'Activează modul întunecat', toLight: 'Activează modul luminos' },
  otherLanguage: { code: 'EN', name: 'English', lang: 'en', path: '/' },
  crossSectionCaption:
    'Fiecare strat este o etapă din cariera mea. Cu cât e mai gros, cu atât a durat mai mult.',
  gaugeLabel: 'Straturi',
  tabs: {
    label: 'Parcurs profesional',
    work: 'Experiență',
    education: 'Studii',
    teaching: 'Predare și voluntariat',
  },
  layers: [
    {
      id: 'browser',
      name: 'Browser',
      place: 'București',
      thesis: 'Primul cod în producție: funcționalități pe care oamenii le vedeau și le foloseau.',
      entries: [
        {
          title: 'Intern, apoi Junior Software Engineer, Equilobe Software',
          period: { from: '2020-07', to: '2022-07' },
          body: 'Dezvoltare full-stack pentru o platformă americană de social media și de recrutare pentru consilii de administrație. Am răspuns de funcționalități pe tot ciclul de dezvoltare, am condus ședințele Scrum și am stabilit cerințele direct cu principalii stakeholderi.',
          tools:
            '.NET, HTML, CSS, JavaScript, knockout.js, MySQL, Elasticsearch, AWS, TeamCity, Cypress',
        },
      ],
    },
    {
      id: 'full-stack',
      name: 'Full stack',
      place: 'Alkmaar, Olanda',
      thesis: 'Front-end și back-end pentru un produs de Compliance Recording.',
      entries: [
        {
          title: 'Software Engineer, NICE Systems',
          period: { from: '2022-08', to: '2023-08' },
          body: 'O platformă de înregistrare a comunicațiilor pentru conformitate, folosită de unele dintre cele mai mari instituții financiare din lume. Cod scalabil și bine testat, cu accent pe performanță și securitate, coordonat între mai multe echipe Scrum.',
          tools: '.NET 6, Angular, Jira, Bitbucket, Bamboo, Confluence',
        },
      ],
    },
    {
      id: 'services',
      name: 'Servicii',
      place: 'București',
      thesis: 'În spatele ecranelor: modernizarea unui sistem de core banking.',
      entries: [
        {
          title: 'Software Engineer, Equilobe Software',
          period: { from: '2023-09', to: '2025-03' },
          body: 'Am întreținut un sistem de core banking și am ajutat la modernizarea lui cu microservicii și Web API-uri noi, lucrând la cerințe direct cu principalii stakeholderi.',
          tools: '.NET, Python, PL/SQL, WPF',
        },
      ],
    },
    {
      id: 'platform',
      name: 'Platformă',
      place: 'București',
      thesis: 'Poarta de intrare în Azure Storage.',
      entries: [
        {
          title: 'Software Engineer, Microsoft',
          period: { from: '2025-03' },
          body: 'În echipa din spatele Azure Storage API, cu accent pe interpretarea protocolului, autentificare și autorizare, rate-limiting și facturare. Fac parte din rotația on-call și investighez incidente.',
        },
      ],
    },
  ],
  education: {
    thesis:
      'Informatică încă din liceu, apoi inginerie software și management IT la POLITEHNICA București.',
    entries: [
      {
        title: 'Bacalaureat, media 9,73',
        place: 'Colegiul Național de Informatică „Tudor Vianu”',
        period: { from: '2014-09', to: '2018-06' },
      },
      {
        title: 'Licență, Calculatoare și Tehnologia Informației',
        place: 'Universitatea POLITEHNICA din București',
        period: { from: '2018-10', to: '2022-07' },
        body: 'Facultatea de Automatică și Calculatoare, specializarea Tehnologia Informației.',
      },
      {
        title: 'Master, Management în Tehnologia Informației',
        place: 'Universitatea POLITEHNICA din București',
        period: { from: '2023-10', to: '2025-09' },
      },
    ],
  },
  teaching: {
    thesis:
      'Am predat mereu pe lângă jobul de zi cu zi: de la programare cu blocuri pentru copii, până la Cloud Computing la universitate.',
    entries: [
      {
        title: 'Meditator',
        period: { from: '2016-09', to: '2024-06' },
        body: 'Matematică pentru elevi din clasele primare și de gimnaziu. Matematică și informatică pentru liceeni care se pregăteau de bacalaureat.',
      },
      {
        title: 'Trainer TIC, Logiscool',
        period: { from: '2019-06', to: '2020-02' },
        body: 'Am predat programare cu blocuri copiilor între 7 și 14 ani, într-un mediu asemănător cu Scratch.',
      },
      {
        title: 'Voluntar, UEFA EURO 2020',
        period: { from: '2021-05', to: '2021-07' },
        body: 'Am întâmpinat și îndrumat spectatorii la cele patru meciuri jucate pe Arena Națională din București.',
      },
      {
        title: 'Asistent universitar, Cloud Computing cu Azure, Universitatea din București',
        period: { from: '2025-10' },
        body: 'Laboratoare despre construirea aplicațiilor cloud pe Azure: App Service, Functions, containere, stocare, identitate, mesagerie și monitorizare.',
      },
    ],
  },
  footer: {
    heading: 'La baza stack-ului',
    thesis: 'Aici lucrez astăzi. Mulțumesc că ai ajuns până aici.',
    colophon: {
      version: 'Versiunea',
      privacy:
        'Vizitele sunt numărate anonim: fiecare pagină trimite doar adresa ei și site-ul de unde ai venit, fără cookie-uri și fără să salveze ceva în browserul tău. Azure folosește adresa ta IP doar ca să afle țara și orașul, apoi o șterge. Nu se trimite nimic dacă browserul tău cere Global Privacy Control.',
    },
  },
};
