import type { Cv } from './cv';

export const cvEn: Cv = {
  dates: { locale: 'en-US', month: 'short', now: 'now' },
  name: 'Ștefan Nedelcu',
  description: 'Ștefan Nedelcu, software engineer at Microsoft on the Azure Storage API.',
  role: 'Software engineer at Microsoft, on the Azure Storage API.',
  story:
    'My work has moved steadily down the stack: from web screens, to banking services, to the code that parses, authorizes, throttles and bills every Azure Storage request. I also teach Cloud Computing with Azure at the University of Bucharest.',
  portraitAlt: 'Ștefan smiling, in dark-rimmed glasses and a light sweater.',
  links: {
    linkedIn: 'https://www.linkedin.com/in/stefan-m-nedelcu/',
    gitHub: 'https://github.com/StefanNedelcu',
  },
  built: {
    note: 'Built with GitHub Copilot, hosted on Azure.',
    linkLabel: 'How this site is built',
    linkHref: 'https://github.com/StefanNedelcu/snedelcu-portfolio',
  },
  themeButton: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
  otherLanguage: { code: 'RO', name: 'Română', lang: 'ro', path: '/ro/' },
  crossSectionCaption: 'Each layer is one stretch of my career. Thicker means longer.',
  gaugeLabel: 'Layers',
  tabs: {
    label: 'Career story',
    work: 'Work',
    education: 'Education',
    teaching: 'Teaching and volunteering',
  },
  layers: [
    {
      id: 'browser',
      name: 'Browser',
      place: 'Bucharest',
      thesis: 'First production code: features people could see and click.',
      entries: [
        {
          title: 'Intern, then junior software engineer, Equilobe Software',
          period: { from: '2020-07', to: '2022-07' },
          body: 'Full-stack work on a US-based social media and board-recruitment platform. Owned features across the whole development cycle, ran Scrum, and agreed requirements directly with stakeholders.',
          tools:
            '.NET, HTML, CSS, JavaScript, knockout.js, MySQL, Elasticsearch, AWS, TeamCity, Cypress',
        },
      ],
    },
    {
      id: 'full-stack',
      name: 'Full stack',
      place: 'Alkmaar, Netherlands',
      thesis: 'Both ends of a product that large banks rely on.',
      entries: [
        {
          title: 'Software engineer, NICE Systems',
          period: { from: '2022-08', to: '2023-08' },
          body: 'A compliance recording platform used by some of the world’s largest financial institutions. Scalable, well-tested code with a focus on performance and security, coordinated across several Scrum teams.',
          tools: '.NET 6, Angular, Jira, Bitbucket, Bamboo, Confluence',
        },
      ],
    },
    {
      id: 'services',
      name: 'Services',
      place: 'Bucharest',
      thesis: 'Behind the screens: modernizing a core banking system.',
      entries: [
        {
          title: 'Software engineer, Equilobe Software',
          period: { from: '2023-09', to: '2025-03' },
          body: 'Maintained a core banking system and helped modernize it with new microservices and Web APIs, working directly with key stakeholders on requirements.',
          tools: '.NET, Python, PL/SQL, WPF',
        },
      ],
    },
    {
      id: 'platform',
      name: 'Platform',
      place: 'Bucharest',
      thesis: 'The front door of Azure Storage.',
      entries: [
        {
          title: 'Software engineer, Microsoft',
          period: { from: '2025-03' },
          body: 'On the team behind the Azure Storage API, focused on protocol parsing, authentication and authorization, throttling and billing. Part of the live-site rotation, troubleshooting incidents.',
        },
      ],
    },
  ],
  education: {
    thesis:
      'Computer science from high school on, then software engineering and IT management at POLITEHNICA Bucharest.',
    entries: [
      {
        title: 'Baccalaureate, final grade 9.73',
        place: '“Tudor Vianu” National College of Computer Science',
        period: { from: '2014-09', to: '2018-06' },
      },
      {
        title: 'BSc, Software Engineering',
        place: 'POLITEHNICA University of Bucharest',
        period: { from: '2018-10', to: '2022-07' },
        body: 'Faculty of Automation and Computers, Information Technology specialization.',
      },
      {
        title: 'MSc, Management in Information Technology',
        place: 'POLITEHNICA University of Bucharest',
        period: { from: '2023-10', to: '2025-09' },
      },
    ],
  },
  teaching: {
    thesis:
      'I have always taught alongside the day job: from block coding for kids to Cloud Computing at university.',
    entries: [
      {
        title: 'Private tutor',
        period: { from: '2016-09', to: '2024-06' },
        body: 'Math for primary and secondary school pupils. Math and informatics for high-school students preparing for the Baccalaureate.',
      },
      {
        title: 'ICT trainer, Logiscool',
        period: { from: '2019-06', to: '2020-02' },
        body: 'Taught block-based programming to children aged 7 to 14, in a Scratch-like environment.',
      },
      {
        title: 'Volunteer, UEFA EURO 2020',
        period: { from: '2021-05', to: '2021-07' },
        body: 'Welcomed and guided spectators at the four matches played at Bucharest’s National Arena.',
      },
      {
        title: 'Teaching assistant, Cloud Computing with Azure, University of Bucharest',
        period: { from: '2025-10' },
        body: 'Labs on building cloud applications on Azure: App Service, Functions, containers, storage, identity, messaging, and monitoring.',
      },
    ],
  },
  footer: {
    heading: 'Bottom of the stack',
    thesis: 'This is where I work today. Thanks for scrolling all the way down.',
    colophon: {
      version: 'Version',
      privacy:
        'Visits are counted anonymously: each page sends only its address and the site that linked to it, with no cookies and nothing stored in your browser. Azure uses your IP address only to find your country and city, then discards it. Nothing is sent if your browser asks for Global Privacy Control.',
    },
  },
};
