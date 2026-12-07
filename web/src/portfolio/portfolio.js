// ---------------------------------------------------------------------------
//  Everything that appears ON the bedroom monitor.
//
//  This file is only words — no drawing, no layout. Replace the [bracketed]
//  bits with your own and the desktop picks them up; nothing else needs
//  touching. Empty strings are fine: a row with no value is simply left out.
//
//  `url` fields are optional. Where one is set the entry becomes clickable
//  and opens in a new tab (the résumé's Download button, the contact rows,
//  the project names, the little icons in the taskbar tray). Where it isn't,
//  the entry still reads normally, it just doesn't do anything when clicked.
//
//  Session 77/78: filled from what Apoorva said and from her résumé PDF.
//  Session 87 (6 Dec 2026): rewritten from her updated résumé
//  (Apoorva's_Resume.pdf, Dec 2026) — summary, experience bullets, the new
//  six skill groups, projects and their live links. STILL OPEN — see the
//  list at the bottom.
// ---------------------------------------------------------------------------

export const PORTFOLIO = {

  // ---- the card on the wallpaper -----------------------------------------
  machine:  'APOORVA-PC',
  first:    'Apoorva',
  last:     'Gramle',
  role:     'Full-stack Engineer',
  facts: [
    { label: 'CURRENTLY',  value: "ASE @ Lowe's India" },
    { label: 'EDUCATION',  value: 'B.E. in ECE, RVCE' },
    { label: 'EXPERIENCE', value: '2+ years, full-stack' },
  ],
  tagline: 'Java, Spring Boot, React & PostgreSQL — APIs to UI.',

  // The pixel face from the finale card (transparent PNG; desktop.js paints
  // the passport-blue backdrop behind it).
  photo: './src/assets/finale/face.png',

  // ---- Resume -------------------------------------------------------------
  resume: {
    // The PDF sits in Desktop\home, one level above web/ (serve.py serves
    // that folder). The apostrophe in the name is %27.
    url: '../Apoorva%27s_Resume.pdf',
    pages: 1,
    size: '172 KB',
    // The actual résumé page, rendered once to a PNG (pdftoppm, 220dpi) so
    // the window shows the real document. `summary` below stays as the
    // fallback if the image is ever unset or fails to load.
    image: './src/assets/resume/resume-page-1.png',
    // The one-page summary drawn in the window itself — condensed from the PDF.
    summary: [
      { head: 'PROFILE',    lines: ["Full-stack Software Engineer with 2+ years at Lowe's building web applications and microservices with Java, Spring Boot, React and PostgreSQL. RESTful and reactive APIs, micro-frontends, REST-to-reactive migration."] },
      { head: 'EXPERIENCE', lines: ["Associate Software Engineer · Lowe's India · Jul 2024 – Present"] },
      { head: 'EDUCATION',  lines: ['B.E. Electronics & Communication, R.V. College of Engineering · 2020 – 2024 · CGPA 7.85'] },
      { head: 'SKILLS',     lines: ['Java, JavaScript, TypeScript, SQL, Python · Spring Boot, WebFlux, React, Node.js, Three.js · PostgreSQL, Elasticsearch · Kafka, Microservices, Micro-frontends'] },
    ],
  },

  // ---- Projects -----------------------------------------------------------
  // The first three are the résumé's projects, in its wording and order.
  // Clicking a project's name opens the live thing.
  projects: {
    intro: "Things I built because I wanted to see whether they'd work. " +
           'Click a name to open the real thing.',
    items: [
      { name: 'Sidepup', tint: 'gold',
        blurb: 'A productivity companion Chrome extension: daily task tracker, Pomodoro timer and deadline reminders. Published on the Chrome Web Store; cross-device sync is next.',
        tags: ['JavaScript', 'Manifest V3', 'Shadow DOM', 'chrome.storage', 'chrome.alarms'],
        url: 'https://chromewebstore.google.com/detail/sidepup/bkeeminmimjicggahfhokghbjmiecedl' },
      { name: 'Interactive 3D Portfolio', tint: 'blue',
        blurb: "You're standing in it. An explorable 3D house: walk through the rooms and interact with objects to unlock the story. Modelled in Blender, brought to the web in Three.js.",
        tags: ['Three.js', 'Blender'],
        url: 'https://apoorvagramle.com/' },
      { name: 'Appy’s Slam Book', tint: 'gold',
        blurb: 'A collaborative scrapbook: create a book, invite friends with expiring private links, collect their pages. No accounts or passwords; the invite link is the credential.',
        tags: ['React', 'Serverless', 'SQLite', 'Object storage'],
        url: 'https://www.appyslambook.com/' },
      { name: 'Overthinking Jugnu', tint: 'green',
        blurb: 'Write the thought you can\u2019t say out loud on a firefly\u2019s back and let it fly off into a 3D night forest. No sign-up, no names \u2014 just a way to let your thoughts out.',
        tags: ['3D web', 'Anonymous', 'No sign-up'],
        url: 'https://overthinking-jugnu.apoorvagramle.com/' },
      { name: 'Poplist', tint: 'green',
        blurb: 'Log what you have watched, then let a 3D popcorn bucket pick what is next.',
        tags: ['Three.js', 'Firebase'],
        url: 'https://poplist.apoorvagramle.com/' },
      { name: 'Appy the Explorer', tint: 'blue',
        blurb: 'A travel app with a 3D globe.',
        tags: ['React Three Fiber'], url: '' },
    ],
  },

  // ---- Skills -------------------------------------------------------------
  // The first six groups are the résumé's own, item for item. The last two
  // are the non-résumé side of the house.
  skills: [
    { head: 'LANGUAGES',              items: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'Python', 'C++', 'HTML/CSS'] },
    { head: 'FRAMEWORKS & LIBRARIES', items: ['Spring Boot', 'Spring WebFlux', 'Spring Cache', 'React', 'Node.js', 'Three.js'] },
    { head: 'ARCHITECTURE & APIS',    items: ['RESTful APIs', 'Reactive APIs', 'Microservices', 'Micro-frontends', 'Apache Kafka', 'Event-Driven Architecture', 'Serverless'] },
    { head: 'DATABASES',              items: ['PostgreSQL', 'MySQL', 'Elasticsearch', 'SQLite', 'NoSQL'] },
    { head: 'TOOLS',                  items: ['Git', 'GitHub', 'Postman', 'Jira', 'JUnit', 'Cypress', 'JMeter', 'Snyk', 'Grafana'] },
    { head: 'CONCEPTS',               items: ['Data Structures & Algorithms', 'OOP', 'System Design', 'Distributed Systems', 'API Design', 'Code Reviews', 'CI/CD', 'Agile/Scrum'] },
    { head: 'DESIGN & 3D',            items: ['UI/UX', 'Figma', 'Blender'] },
    { head: 'CREATIVE',               items: ['Explore'] },
  ],

  // ---- Experience ---------------------------------------------------------
  // `points` are drawn as bullets under the blurb (desktop.js, Session 87).
  experience: {
    sub: '2+ years',
    items: [
      { when: 'Jul 2024 — Present', what: "Associate Software Engineer · Lowe's India", current: true,
        blurb: 'End-to-end features, from backend APIs to UI, for an internal web platform used by business teams — Java, Spring Boot, React and PostgreSQL.',
        points: [
          "Built REST and reactive APIs for the platform's new reactive backend — about 30% of its APIs — and re-architected existing REST endpoints to the reactive model.",
          'Built 5+ reusable React micro-frontend components, including comparison views and trend charts, used by 3 teams.',
          'Owned the frontend of Audit Matches, a second-layer human review tool for AI and human product matches: 1,000+ matches audited a week, with high-rejection batches flagged automatically for a measurable accuracy score.',
          'Contributed frontend features to a JavaScript Chrome extension for manual product matching that feeds recommendations back into the platform.',
          'Fixed Snyk-reported vulnerabilities across several repos, including replacing Quagga with ZXing in the in-store barcode scanning app.',
          'Owned quality from code to production: JUnit for APIs, Cypress end-to-end tests for UI flows, production releases, and Grafana monitoring (including fixing faulty dashboard queries).',
        ] },
    ],
  },

  // ---- Education ----------------------------------------------------------
  education: {
    degree: 'B.E. in Electronics & Communication Engineering',
    where:  'R.V. College of Engineering, Bengaluru · 2020 – 2024 · CGPA 7.85/10',
    columns: [
      { head: 'ALSO', items: ['Design Head, IEEE RVCE'] },
    ],
  },

  // ---- Contact ------------------------------------------------------------
  // Links come from the résumé PDF. (Her phone number is on the résumé; it is
  // deliberately not put on the public site.)
  contact: [
    { label: 'EMAIL',     value: 'gramleapoorva@gmail.com', url: 'mailto:gramleapoorva@gmail.com' },
    { label: 'INSTAGRAM', value: '@artistic_brains_', url: 'https://www.instagram.com/artistic_brains_/' },
    { label: 'LINKEDIN',  value: 'linkedin.com/in/apoorva-gramle-882a32209', url: 'https://www.linkedin.com/in/apoorva-gramle-882a32209/' },
    { label: 'GITHUB',    value: 'github.com/AppsGramle', url: 'https://github.com/AppsGramle' },
    { label: 'LOCATION',  value: 'Bengaluru · open to relocate' },
  ],

  // The buttons at the right-hand end of the taskbar.
  tray: [
    { kind: 'mail',      title: 'Email',     url: 'mailto:gramleapoorva@gmail.com' },
    { kind: 'instagram', title: 'Instagram', url: 'https://www.instagram.com/artistic_brains_/' },
    { kind: 'linkedin',  title: 'LinkedIn',  url: 'https://www.linkedin.com/in/apoorva-gramle-882a32209/' },
    { kind: 'github',    title: 'GitHub',    url: 'https://github.com/AppsGramle' },
  ],

  // ---- Recycle Bin — the joke drawer --------------------------------------
  bin: {
    items: [
      { name: 'portfolio_final_FINAL_v7.psd', size: '12.4 MB' },
      { name: 'ideas_at_2am.txt',             size: '88 KB' },
      { name: 'missing_semicolon.log',        size: '2.1 MB' },
      { name: 'that_one_regex.js',            size: '1 KB' },
    ],
    note: 'Nothing important in here. Probably.',
  },
};

// ---------------------------------------------------------------------------
//  STILL OPEN
//   - Appy the Explorer: no link yet (projects.items[].url) — drop the entry
//     if it shouldn't be shown without one.
// ---------------------------------------------------------------------------
