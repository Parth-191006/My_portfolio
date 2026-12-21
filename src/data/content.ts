// All site content lives here. Change these values to swap the information
// across every page without touching the layout.

export const profile = {
  name: "Parth Patil",
  firstName: "PARTH",
  lastName: "PATIL",
  shortName: "Parth Patil",
  handle: "parth",
  role: "Developer | Gamer",
  roleShort: "Developer | Gamer",
  tagline: "developer | gamer",
  location: "Nagpur, India",
  email: "parthp1928@gmail.com",
  phone: "+91 8482931081",
  phoneHref: "tel:+918482931081",
  siteUrl: "https://parthpatil.dev",
  availability: "Available for new projects",
  metaDescription:
    "Parth Patil is a developer and gamer from Nagpur, India. He builds full-stack web and mobile apps with TypeScript, React, Node.js and Express, and plays piano, cooks and sketches in his free time.",
};

export const navItems = [
  { index: "01", label: "About", href: "/about" },
  { index: "02", label: "Projects", href: "/projects" },
  { index: "03", label: "Gaming", href: "/gaming" },
  { index: "04", label: "My hobbies", href: "/hobbies" },
  { index: "05", label: "Guestbook", href: "/guestbook" },
  { index: "06", label: "Blogs", href: "/blog" },
  { index: "07", label: "Contact", href: "/contact" },
  { index: "08", label: "Resume", href: "/resume" },
];

export const homeLinks = [
  { index: "01", label: "ABOUT ME", href: "/about" },
  { index: "02", label: "PROJECTS", href: "/projects" },
  { index: "03", label: "GAMING", href: "/gaming" },
  { index: "05", label: "CONTACT ME", href: "/contact" },
  { index: "06", label: "RESUME", href: "/resume" },
];

export const socials = [
  {
    label: "Github",
    display: "Parth-191006",
    href: "https://github.com/Parth-191006",
    note: "See my projects and code",
    icon: "github",
  },
  {
    label: "Linkedin",
    display: "parth-patil-988147321",
    href: "https://www.linkedin.com/in/parth-patil-988147321",
    note: "Connect professionally",
    icon: "linkedin",
  },
  {
    label: "Email",
    display: "parthp1928@gmail.com",
    href: "mailto:parthp1928@gmail.com",
    note: "Fastest response",
    icon: "mail",
  },
  {
    label: "Phone",
    display: "+91 84829 31081",
    href: "tel:+918482931081",
    note: "Call or message",
    icon: "phone",
  },
];

export const homeHud = {
  version: "v3.0.7",
  level: 42,
  allies: 18,
  games: 57,
  skills: [
    { name: "TYPESCRIPT", value: 85 },
    { name: "REACT", value: 80 },
    { name: "NODE.JS", value: 70 },
  ],
  expW2: "4H",
  mostPlayed: "GOD OF WAR",
  topGames: [
    { name: "GOD OF WAR", hours: 82, max: 82 },
    { name: "THE LAST OF US", hours: 46, max: 82 },
    { name: "ELDEN RING", hours: 60, max: 82 },
  ],
  playing: "A PLAGUE TALE: REQUIEM",
  guild: "INDIE_STUDIO",
};

export const homeTyped = [
  { text: "Trying to connect...", result: "Connected", delay: "0s", dur: "0.8s" },
  { text: "Finding user...", result: "Found 1", delay: "0.8s", dur: "0.8s" },
  { text: "IDENTIFYING USER:", result: "", delay: "1.6s", dur: "0.5s" },
];

export const bootLines = {
  title: "INITIALIZING SPATIAL MODELS",
  assets: 1,
  footerLeft: "SYS.RDY",
};

export const about = {
  title: "About Me",
  intro: [
    "I am Parth Patil, and I love to create — whether it is an application, a website, a new dish, or a sketch.",
    "My hobbies are playing the piano, cooking and sketching.",
    "I am a developer and gamer from Nagpur, India, and I am available for new projects.",
  ],
  quote: "“If you stare long enough into the abyss, the abyss stares back at you.” — Friedrich Nietzsche",
  heroParagraph:
    "Welcome to my corner of the web. I'm Parth Patil, a developer and gamer from Nagpur, India. I build full-stack web and mobile apps with TypeScript, React, Node.js and Express.",
};

export const technologies = [
  { name: "TypeScript", role: "Language", icon: "typescript" },
  { name: "React", role: "Frontend", icon: "react" },
  { name: "Node.js", role: "Runtime", icon: "nodejs" },
  { name: "Express", role: "Backend", icon: "express" },
  { name: "PostgreSQL", role: "Database", icon: "postgres" },
  { name: "Git", role: "Version Control", icon: "git" },
];

export const toolkit = [
  "JWT",
  "Role-Based Access",
  "Input Validation",
  "GitHub Actions",
  "Railway",
  "Vercel",
  "Firebase",
  "Expo",
  "Flutter",
  "Dart",
  "Python",
  "Streamlit",
  "Gemini API",
];

export const favoriteGames = [
  "God of War",
  "The Last of Us",
  "Elden Ring",
  "Minecraft",
  "Red Dead Redemption 2",
  "Ghost of Tsushima",
];

export type Project = {
  slug: string;
  title: string;
  cardTitle: string;
  tagline: string;
  description: string;
  overview: string;
  date: string;
  dateLabel: string;
  role: string;
  tags: string[];
  views: number;
  image?: string;
  cover?: "driftlight";
  featured?: boolean;
  demo: string;
  source: string;
  highlights: { title: string; text: string }[];
};

export const projects: Project[] = [
  {
    slug: "taskflow",
    title: "TaskFlow",
    cardTitle: "TaskFlow — Mobile Productivity App",
    tagline:
      "An offline-first Android to-do app with natural-language capture, a Pomodoro focus timer, habit streaks and insights.",
    description:
      "TaskFlow is a mobile task manager built with React Native (Expo). You can type a task in one line — like 'pay bills tomorrow at 6pm' — and the app turns it into a task with a date and time. It has Today, Focus, Habits, Inbox and Insights tabs, and every release APK is built by GitHub Actions without manual steps.",
    overview:
      "I wanted one place to manage tasks, routines and focus time. Everything runs on the device from a local SQLite database, so the app works without a network connection and needs no account. Each push to main builds a new Android APK automatically.",
    date: "2026-10-18T00:00:00.000Z",
    dateLabel: "Oct 2026",
    role: "Developer",
    tags: ["React Native", "Expo", "TypeScript", "SQLite", "GitHub Actions"],
    views: 0,
    image: "/images/projects/taskflow-banner.png",
    featured: true,
    demo: "https://github.com/Parth-191006/To-do/releases/latest",
    source: "https://github.com/Parth-191006/To-do",
    highlights: [
      {
        title: "Natural-language capture",
        text: "One line of text becomes a task with a date, time, priority and tags, parsed on the device.",
      },
      {
        title: "Focus timer and habits",
        text: "A built-in Pomodoro timer with a countdown ring, habit streaks and a five-week heatmap.",
      },
      {
        title: "Automatic Android builds",
        text: "GitHub Actions builds and publishes a ready-to-install APK on every push to main.",
      },
    ],
  },
  {
    slug: "recipe-pilot",
    title: "Recipe Pilot",
    cardTitle: "Recipe Pilot — Offline Recipe App",
    tagline:
      "Plan it. Shop it. Cook it. An offline-first recipe library that turns any recipe into a tidy, aisle-by-aisle grocery list in one tap.",
    description:
      "Recipe Pilot is a Flutter app for Android that keeps all your recipes on your phone. Pick a recipe, and the app turns it into a shopping list sorted by store aisle. It works fully offline and keeps your data private — no account and no upload.",
    overview:
      "I built Recipe Pilot with Dart and Flutter. A landing page shows real screenshots and links to the latest APK. Every push to main builds the APK through GitHub Actions and attaches it to a release, so there is no manual build step.",
    date: "2026-12-06T00:00:00.000Z",
    dateLabel: "Dec 2026",
    role: "Developer",
    tags: ["Flutter", "Dart", "Android", "Offline-first", "GitHub Actions"],
    views: 0,
    image: "/images/projects/recipe-pilot.png",
    featured: true,
    demo: "https://parth-191006.github.io/Recipe-pilot/",
    source: "https://github.com/Parth-191006/Recipe-pilot",
    highlights: [
      {
        title: "Recipe to shopping list",
        text: "Turn any recipe into an organized grocery list sorted by aisle, in one tap.",
      },
      {
        title: "Works fully offline",
        text: "Recipes and lists stay on the device, so the app works in the kitchen with no signal.",
      },
      {
        title: "Automated releases",
        text: "GitHub Actions builds a new APK on every push and attaches it to a permanent release.",
      },
    ],
  },
  {
    slug: "safepath",
    title: "SafePath",
    cardTitle: "SafePath — Safety-Ranked Routes",
    tagline:
      "Navigation for women travelling alone. For any trip it shows three routes — Safest, Balanced and Fastest — each with a safety score and a simple reason.",
    description:
      "SafePath is a safety-ranked navigation app. Enter a start and a destination, and it returns three routes. Each route gets a 0–100 safety score, the extra minutes compared to the fastest route, and a plain-language reason such as '+6 min, 100% of the road is lit, 14 open shops nearby'. It also has an SOS button that keeps trying until an alert is delivered.",
    overview:
      "I built SafePath as a TypeScript monorepo with a map app, an API and a database. The pilot city is Nashik, Maharashtra. Safety scores are estimates built from public map data and user reports, not a guarantee of safety. It includes a first-run walkthrough, one-time-code sign in, trusted contacts and an Android build.",
    date: "2026-11-29T00:00:00.000Z",
    dateLabel: "Nov 2026",
    role: "Developer",
    tags: ["TypeScript", "React Native", "Expo", "Node.js", "Maps"],
    views: 0,
    image: "/images/projects/safepath.png",
    featured: true,
    demo: "https://github.com/Parth-191006/safepath",
    source: "https://github.com/Parth-191006/safepath",
    highlights: [
      {
        title: "Three routes, one score",
        text: "Every trip compares Safest, Balanced and Fastest, with a score out of 100 and the reason behind it.",
      },
      {
        title: "SOS that fails loudly",
        text: "An emergency alert keeps retrying and shows clearly when it has not reached a trusted contact.",
      },
      {
        title: "Trusted contacts",
        text: "Sign in with a one-time code, add contacts, and see SOS alerts from people who added you.",
      },
    ],
  },
  {
    slug: "vesper-archive",
    title: "The Vesper Archive",
    cardTitle: "The Vesper Archive — Museum Ticket Booking",
    tagline:
      "A ticket booking website for a small gothic museum: exhibitions, timed-entry tickets, events, membership and an audio guide.",
    description:
      "The Vesper Archive is a complete website for a gothic museum of vampire lore, castle relics and curiosities. It has six exhibitions, seventeen objects, a floor plan, a timed-entry booking flow, event reservations, membership tiers and an audio guide.",
    overview:
      "I built the whole site in TypeScript. The booking flow has three steps: pick an exhibition, choose a date and a 30-minute time slot, then choose ticket types and check out. The price is recalculated on the server at submit time. The calendar closes on Mondays and holidays and shows a rolling 28-day window.",
    date: "2026-12-06T00:00:00.000Z",
    dateLabel: "Dec 2026",
    role: "Developer",
    tags: ["TypeScript", "Full-stack", "Booking", "SVG", "Web"],
    views: 0,
    image: "/images/projects/vesper-home.png",
    demo: "https://the-vesper-archive-bdyaya.freebuff.site",
    source: "https://github.com/Parth-191006/Booking",
    highlights: [
      {
        title: "Timed-entry booking",
        text: "Three steps from exhibition to entry code, with live slot counts and server-side price checks.",
      },
      {
        title: "Interactive floor plan",
        text: "Two floors drawn in SVG, with rooms you can select by mouse or keyboard.",
      },
      {
        title: "Collection and events",
        text: "Search, filter and save objects, and reserve seats at events with sold-out states.",
      },
    ],
  },
  {
    slug: "fixit-campus",
    title: "FixIt Campus",
    cardTitle: "FixIt Campus — Campus Issue Reporting",
    tagline:
      "Snap a photo of anything broken on campus. Gemini works out what it is and how urgent it is, then sends a ticket to the right maintenance team.",
    description:
      "FixIt Campus is a tool where students photograph a campus maintenance problem and submit it as a ticket. Gemini reads the photo and returns the category, severity, safety risk and a short description. Duplicate reports at the same place are merged, and the maintenance queue sorts by safety risk, severity, report count and age.",
    overview:
      "I built FixIt Campus with Python and Streamlit. The model output is checked against a Pydantic schema before the app trusts it, and any safety risk is never ranked below High. Photos are shrunk to small thumbnails before storage. The app runs on Streamlit Community Cloud and stores data in a JSON file or Firestore.",
    date: "2026-10-13T00:00:00.000Z",
    dateLabel: "Oct 2026",
    role: "Developer",
    tags: ["Python", "Streamlit", "Gemini", "Pydantic", "Firestore"],
    views: 0,
    demo: "https://fix-it-campus.streamlit.app",
    source: "https://github.com/Parth-191006/Fix-It-Campus",
    highlights: [
      {
        title: "Photo to ticket",
        text: "One photo gives the category, severity, safety risk and a ready-to-act description.",
      },
      {
        title: "Smart queue and SLA",
        text: "Tickets sort by risk and age, with a timer that flags tickets close to their SLA.",
      },
      {
        title: "No duplicate tickets",
        text: "A new report at the same place and category is merged into the open ticket.",
      },
    ],
  },
  {
    slug: "event-planning-assistant",
    title: "Event Planning Assistant",
    cardTitle: "Event Planning Assistant — Multi-Agent AI",
    tagline:
      "An AI system that plans a college event from start to finish: venue research, theme, invitations, script and budget in one report.",
    description:
      "Event Planning Assistant uses five AI agents that work in a row. The Research agent finds real venues with live web search. The Design agent makes colour palettes and themes. The Copy agent writes invitations, MC scripts and social posts. The Packaging agent builds a report with a budget breakdown. The Judge agent reviews the output quality.",
    overview:
      "I built it with Python and Streamlit, using Google Gemini and the Tavily Search API. It is deployed on Railway with a dark-themed interface and architecture diagrams in the README. It reached the top 5 among 1,500 teams at the VNIT AXIS AI Ideathon 2026.",
    date: "2026-10-03T00:00:00.000Z",
    dateLabel: "Oct 2026",
    role: "Developer",
    tags: ["Python", "Streamlit", "Gemini", "Tavily", "Railway"],
    views: 0,
    demo: "https://event-planning-assistant-production.up.railway.app/",
    source: "https://github.com/Parth-191006/event-planning-assistant",
    highlights: [
      {
        title: "Five agents, one pipeline",
        text: "Research, Design, Copy, Packaging and Judge agents each do one job in order.",
      },
      {
        title: "Live venue search",
        text: "The Research agent uses the Tavily Search API to find real venues and prices.",
      },
      {
        title: "Quality review",
        text: "A Judge agent scores the output and checks it before the final report is built.",
      },
    ],
  },
  {
    slug: "titan-strength-gym",
    title: "Titan Strength Gym",
    cardTitle: "Titan Strength Gym — Gym Website",
    tagline: "A modern, responsive gym website built with HTML, CSS and JavaScript.",
    description:
      "Titan Strength Gym is a responsive website for a gym. It presents classes, trainers and membership plans, and it adapts to phone, tablet and desktop screens.",
    overview:
      "This is a static web project made with HTML, CSS and plain JavaScript. It gave me practice in layout, responsive design and clean page structure without a framework.",
    date: "2026-03-02T00:00:00.000Z",
    dateLabel: "Mar 2026",
    role: "Developer",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    views: 0,
    demo: "https://github.com/Parth-191006/titan-strength-gym",
    source: "https://github.com/Parth-191006/titan-strength-gym",
    highlights: [
      {
        title: "Responsive layout",
        text: "The page works on phones, tablets and large screens.",
      },
      {
        title: "Clean static build",
        text: "Plain HTML, CSS and JavaScript with no framework or build step.",
      },
    ],
  },
  {
    slug: "ember-iron-fitness-studio",
    title: "Ember Iron Fitness Studio",
    cardTitle: "Ember Iron Fitness Studio — Studio Website",
    tagline: "A single-page website for a fitness studio, built with HTML, CSS and JavaScript.",
    description:
      "Ember Iron Fitness Studio is a website for a fitness studio. It shows the studio's programmes, schedule and contact details in a bold, modern layout.",
    overview:
      "This is a static web project made with HTML, CSS and plain JavaScript. I built it to practise visual design and responsive page structure.",
    date: "2026-03-07T00:00:00.000Z",
    dateLabel: "Mar 2026",
    role: "Developer",
    tags: ["HTML", "CSS", "JavaScript", "Web Design"],
    views: 0,
    demo: "https://github.com/Parth-191006/Ember-iron-fitness-studio",
    source: "https://github.com/Parth-191006/Ember-iron-fitness-studio",
    highlights: [
      {
        title: "Single-page site",
        text: "All sections live on one page with clear anchors and a strong visual style.",
      },
      {
        title: "Built without a framework",
        text: "Plain HTML, CSS and JavaScript keep the page light and fast.",
      },
    ],
  },
  {
    slug: "noir-grounds-cafe",
    title: "Noir Grounds Cafe",
    cardTitle: "Noir Grounds Cafe — Café Website",
    tagline: "A website for a café with a dark, moody look, built with HTML, CSS and JavaScript.",
    description:
      "Noir Grounds Cafe is a website for a café. It shows the menu, the space and opening hours in a dark, moody design.",
    overview:
      "This is a static web project made with HTML, CSS and plain JavaScript. It gave me practice in typography, spacing and responsive design.",
    date: "2026-03-15T00:00:00.000Z",
    dateLabel: "Mar 2026",
    role: "Developer",
    tags: ["HTML", "CSS", "JavaScript", "Web Design"],
    views: 0,
    demo: "https://github.com/Parth-191006/Noir-Grounds-cafe",
    source: "https://github.com/Parth-191006/Noir-Grounds-cafe",
    highlights: [
      {
        title: "Dark visual style",
        text: "A moody colour scheme and clear type give the café its own feel.",
      },
      {
        title: "Simple static site",
        text: "No framework or build step — just HTML, CSS and JavaScript.",
      },
    ],
  },
];

export const aboutFeaturedSlugs = ["taskflow", "recipe-pilot", "safepath"];

export type SkillNode = {
  id: string;
  name: string;
  icon: string;
  level: number;
  position: { x: number; y: number };
  mobilePosition: { x: number; y: number };
  connections: string[];
  description: string;
  parent?: string;
  isBranchRoot?: boolean;
};

export const gaming = {
  titleWords: ["GAMING", "&", "GROWTH"],
  heroLines: [
    "More than entertainment, games are a sandbox for the mind. They ask us to solve problems, adapt to chaos, and keep going after failure. These are the lessons I carry from the virtual world into the real one.",
    "It starts with the basics. Like a character build in an RPG, my abilities branch out from a few core traits. Every new skill unlocks another possibility.",
  ],
  coreLabel: "ME",
  coreDescription: "The central core from which all skills grow.",
  skillNodes: [
    { id: "me", name: "ME", icon: "brain", level: 10, position: { x: 50, y: 50 }, mobilePosition: { x: 40, y: 15 }, connections: ["thinking-root", "people-root", "resilience-root", "focus-root"], description: "The central core from which all skills grow." },
    { id: "thinking-root", name: "Thinking", icon: "brain", level: 7, position: { x: 50, y: 25 }, mobilePosition: { x: 40, y: 30 }, connections: ["curiosity", "pattern-recognition", "systems-thinking"], description: "Your ability to think, analyze, and plan.", isBranchRoot: true },
    { id: "curiosity", name: "Curiosity", icon: "compass", level: 9, position: { x: 50, y: 5 }, mobilePosition: { x: 40, y: 65 }, connections: ["design-sense", "adaptability"], description: "Ask one more question before reaching for the answer.", parent: "thinking-root" },
    { id: "pattern-recognition", name: "Pattern Recognition", icon: "scan", level: 7, position: { x: 40, y: 18 }, mobilePosition: { x: 15, y: 35 }, connections: [], description: "Spot repeatable shapes in code and in play.", parent: "thinking-root" },
    { id: "systems-thinking", name: "Systems Thinking", icon: "box", level: 8, position: { x: 60, y: 18 }, mobilePosition: { x: 65, y: 35 }, connections: [], description: "See how small parts connect into a whole.", parent: "thinking-root" },
    { id: "design-sense", name: "Design Sense", icon: "palette", level: 8, position: { x: 30, y: 5 }, mobilePosition: { x: 15, y: 72 }, connections: ["debugging"], description: "Notice spacing, weight and rhythm in everything.", parent: "curiosity" },
    { id: "adaptability", name: "Adaptability", icon: "zap", level: 8, position: { x: 70, y: 5 }, mobilePosition: { x: 65, y: 72 }, connections: ["playtesting"], description: "Change the plan when the map turns out wrong.", parent: "curiosity" },
    { id: "debugging", name: "Debugging", icon: "bug", level: 8, position: { x: 20, y: 0 }, mobilePosition: { x: 5, y: 85 }, connections: [], description: "Stay calm, narrow the search, and test the cause.", parent: "design-sense" },
    { id: "playtesting", name: "Playtesting", icon: "gamepad", level: 7, position: { x: 80, y: 0 }, mobilePosition: { x: 75, y: 85 }, connections: [], description: "Watch real players and listen without defending.", parent: "adaptability" },
    { id: "people-root", name: "People", icon: "users", level: 6, position: { x: 30, y: 50 }, mobilePosition: { x: 15, y: 50 }, connections: ["communication", "empathy", "mentoring"], description: "Interact and cooperate with others.", isBranchRoot: true },
    { id: "communication", name: "Communication", icon: "users", level: 8, position: { x: 15, y: 30 }, mobilePosition: { x: 0, y: 66 }, connections: [], description: "Explain the idea so anyone can join in.", parent: "people-root" },
    { id: "empathy", name: "Empathy", icon: "heart", level: 8, position: { x: 15, y: 50 }, mobilePosition: { x: 15, y: 80 }, connections: [], description: "Design for the person on the other side of the screen.", parent: "people-root" },
    { id: "mentoring", name: "Mentoring", icon: "sprout", level: 7, position: { x: 15, y: 70 }, mobilePosition: { x: 30, y: 66 }, connections: [], description: "Help others level up and grow with them.", parent: "people-root" },
    { id: "resilience-root", name: "Resilience", icon: "shield", level: 9, position: { x: 70, y: 50 }, mobilePosition: { x: 65, y: 50 }, connections: ["resilience", "composure", "discipline", "grit"], description: "Mental toughness and personal growth.", isBranchRoot: true },
    { id: "resilience", name: "Resilience", icon: "shield", level: 9, position: { x: 85, y: 20 }, mobilePosition: { x: 85, y: 65 }, connections: [], description: "Treat a setback as information, not a verdict.", parent: "resilience-root" },
    { id: "composure", name: "Composure", icon: "wind", level: 8, position: { x: 85, y: 40 }, mobilePosition: { x: 80, y: 82 }, connections: [], description: "Breathe first, then make the next small move.", parent: "resilience-root" },
    { id: "discipline", name: "Discipline", icon: "target", level: 7, position: { x: 85, y: 65 }, mobilePosition: { x: 55, y: 82 }, connections: [], description: "Keep a steady practice, even on dull days.", parent: "resilience-root" },
    { id: "grit", name: "Grit", icon: "mountain", level: 8, position: { x: 85, y: 85 }, mobilePosition: { x: 50, y: 65 }, connections: [], description: "Stick with the hard thing a little longer.", parent: "resilience-root" },
    { id: "focus-root", name: "Focus & Execution", icon: "timer", level: 7, position: { x: 50, y: 75 }, mobilePosition: { x: 40, y: 95 }, connections: ["concentration", "time-boxing"], description: "Attention control and task handling.", isBranchRoot: true },
    { id: "concentration", name: "Concentration", icon: "eye", level: 8, position: { x: 40, y: 90 }, mobilePosition: { x: 15, y: 110 }, connections: [], description: "Return to the task each time your mind wanders.", parent: "focus-root" },
    { id: "time-boxing", name: "Time Boxing", icon: "clock", level: 7, position: { x: 60, y: 90 }, mobilePosition: { x: 65, y: 110 }, connections: [], description: "Give each task a clear edge and a stopping point.", parent: "focus-root" },
  ] as SkillNode[],
  sourceMaterialIntro:
    "Every tough boss, every hard choice and every long journey left a mark. These six games shaped how I think about anger, love, failure, creativity, loyalty and honour.",
  gameCards: [
    {
      title: "GOD OF WAR",
      icon: "shield",
      logo: "/images/games/god-of-war.png",
      logoOnLight: false,
      tint: "rose",
      lessons: [
        "Controlling anger: Kratos learns that rage is easy to feel but hard to carry. I try to pause before I react, in a game and in a bug.",
        "Taking responsibility: Owning a mistake is harder than hiding it, and it is the only way to move forward.",
        "Breaking the cycle: A child does not have to repeat a parent's mistakes. We can choose a new path.",
      ],
    },
    {
      title: "THE LAST OF US",
      icon: "heart",
      logo: "/images/games/the-last-of-us.png",
      logoOnLight: false,
      tint: "emerald",
      lessons: [
        "Love: Caring for someone changes what you notice and what you are willing to do.",
        "Loss: Grief is part of the story. It teaches me to value the people who are still here.",
        "Morality: Right and wrong are rarely clean choices. I try to understand why people choose what they choose.",
      ],
    },
    {
      title: "ELDEN RING",
      icon: "target",
      logo: "/images/games/elden-ring.png",
      logoOnLight: false,
      tint: "amber",
      lessons: [
        "Perseverance: A boss that beats you ten times is not the end. You go back and try a new idea.",
        "Patience: Watching the pattern first is faster than rushing in without a plan.",
        "Learning from failure: Every death shows one thing that did not work. That is useful data.",
      ],
    },
    {
      title: "MINECRAFT",
      icon: "pickaxe",
      logo: "/images/games/minecraft.png",
      logoOnLight: false,
      tint: "sky",
      lessons: [
        "Creativity: A block is simple, but a stack of them can become anything you can imagine.",
        "Resource management: Good planning with plain tools beats rushing with no plan.",
        "Building from nothing: Big, meaningful things start with one small step and a lot of patience.",
      ],
    },
    {
      title: "RED DEAD REDEMPTION 2",
      icon: "book",
      logo: "/images/games/red-dead-redemption-2.png",
      logoOnLight: false,
      tint: "teal",
      lessons: [
        "Redemption: It is never too late to change and become a better person.",
        "Loyalty: Standing by your people matters, even when it costs you something.",
        "Choices: Our decisions, big and small, shape who we become. So I choose with care.",
      ],
    },
    {
      title: "GHOST OF TSUSHIMA",
      icon: "sword",
      logo: "/images/games/ghost-of-tsushima.png",
      logoOnLight: true,
      tint: "violet",
      lessons: [
        "Honour: Rules and traditions matter, but so does doing the right thing when it counts.",
        "Sacrifice: Giving something up for people you care about is a strength, not a loss.",
        "Tradition vs change: Respect the old ways, and still be brave enough to try what is right.",
      ],
    },
  ],
  inventory: [
    { name: "God of War", icon: "shield", logo: "/images/games/god-of-war.png", logoOnLight: false, tags: ["Controlling Anger", "Responsibility", "Breaking the Cycle"] },
    { name: "The Last of Us", icon: "heart", logo: "/images/games/the-last-of-us.png", logoOnLight: false, tags: ["Love", "Loss", "Morality"] },
    { name: "Elden Ring", icon: "target", logo: "/images/games/elden-ring.png", logoOnLight: false, tags: ["Perseverance", "Patience", "Learning from Failure"] },
    { name: "Minecraft", icon: "pickaxe", logo: "/images/games/minecraft.png", logoOnLight: false, tags: ["Creativity", "Resource Management", "Building from Nothing"] },
    { name: "Red Dead Redemption 2", icon: "book", logo: "/images/games/red-dead-redemption-2.png", logoOnLight: false, tags: ["Redemption", "Loyalty", "Choices"] },
    { name: "Ghost of Tsushima", icon: "sword", logo: "/images/games/ghost-of-tsushima.png", logoOnLight: true, tags: ["Honour", "Sacrifice", "Tradition vs Change"] },
  ],
  inventoryIntro: "A small collection of the games I keep coming back to, and what each one taught me.",
  reflections: {
    command: "cat summary.txt",
    path: "parth@portfolio:~/gaming/reflections",
    quote:
      "This page celebrates the games that have shaped how I face challenges, build things with care, and play well with others.",
    secret: "↑ ↑ ↓ ↓ ← → ← → B A",
  },
  whyMatter: {
    badge: "SYSTEM_LOG_FINAL_ENTRY",
    titleA: "Why These Lessons",
    titleB: "Matter",
    subtitle: "How hours of play turn into better work.",
    cards: [
      {
        color: "blue",
        code: "SYSTEM.SKILL_TRANSFER",
        title: "Transferable Skills",
        text: "Games trained me to break down problems, stay calm under pressure, and work as part of a team. I use those habits in every code review and every release.",
      },
      {
        color: "emerald",
        code: "SYSTEM.MINDSET_GROWTH",
        title: "Growth Mindset",
        text: "Losing a run or missing a jump teaches you to look at what went wrong and try a new path. That comfort with failure makes me a steadier builder.",
      },
    ],
  },
};

export const hobbies = {
  titleWords: "off screen",
  rawLabel: "[ off the clock ]",
  piano: {
    index: "01",
    label: "PIANO",
    text: "I play the piano.",
    images: ["/images/hobbies/piano-1.jpg", "/images/hobbies/piano-2.jpg"],
  },
  cooking: {
    index: "02",
    label: "COOKING",
    text: "I cook.",
    images: ["/images/hobbies/cooking-1.jpg", "/images/hobbies/cooking-2.jpg"],
  },
  sketching: {
    index: "03",
    label: "SKETCHING",
    text: "I sketch.",
  },
};

export const guestbookSeed = {
  intro: "Leave a message for Parth. New messages stay in your browser for now.",
  featured: [] as { name: string; role: string; message: string; social: string; href: string }[],
  logs: [] as { name: string; time: string; message: string }[],
};

export type BlogPost = {
  slug: string;
  index: string;
  dateLabel: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  tags: string[];
  kind: "article" | "note";
  body: string[];
};

export const blogPosts: BlogPost[] = [];

export const resume = {
  summary:
    "Third-year undergraduate at Ramdeobaba University building full-stack web and mobile applications with React, Node.js, Firebase, Flutter and Python. Shipped a cross-platform productivity app with automated Android builds and a five-agent AI web app deployed on Railway. Top 5 among 1,500 teams at the VNIT AXIS AI Ideathon; 5+ hackathons; President of the IETE college committee.",
  projects: [
    {
      name: "TaskFlow — Mobile Productivity App",
      stack: "React Native (Expo), GitHub Actions",
      bullets: [
        "Built a mobile-first to-do app with Today, Focus, Habits, Inbox and Insights tabs to manage tasks, routines and focus time in one place.",
        "Automated Android APK builds with GitHub Actions so each release is built without manual steps.",
      ],
      href: "https://github.com/Parth-191006/To-do",
    },
    {
      name: "Event Planning Assistant — Multi-Agent AI Web App",
      stack: "Python, Streamlit, Gemini, Railway",
      bullets: [
        "Designed a five-agent sequential pipeline (Research, Design, Copy, Packaging, Judge) that turns an event brief into a finished plan, using the Tavily Search API and Google Gemini.",
        "Added an LLM-as-Judge agent to review output quality; deployed on Railway with a custom dark-themed UI and documented architecture diagrams.",
      ],
      href: "https://github.com/Parth-191006/event-planning-assistant",
    },
    {
      name: "Fix-It-Campus — Campus Issue Reporting",
      stack: "Python, Streamlit, Gemini",
      bullets: [
        "Built a tool where students photograph a campus maintenance problem and submit it as a ticket for the maintenance team.",
      ],
      href: "https://github.com/Parth-191006/Fix-It-Campus",
    },
    {
      name: "Toxic Gas Sensor Helmet — Academic Project",
      stack: "ESP32, KiCad",
      bullets: [
        "Built a construction-worker safety helmet that detects toxic gases with MQ-2 and MQ-7 sensors and triggers buzzer, vibration and LED alerts, with a manual acknowledge button to clear alarms.",
        "Simulated the logic in Wokwi, then designed and fabricated a single-layer PCB in KiCad.",
      ],
      href: "",
    },
    {
      name: "Recipe Pilot — Recipe Application",
      stack: "Flutter, Dart",
      bullets: [
        "Built an offline-first recipe app that turns any recipe into an organized shopping list.",
      ],
      href: "https://github.com/Parth-191006/Recipe-pilot",
    },
  ],
  leadership: [
    {
      role: "President, IETE College Committee",
      text: "Lead the committee and its members in organising technical activities.",
    },
    {
      role: "Hackathons",
      text: "Participated in 5+ hackathons, including the GeeksforGeeks x Google Cloud Digital Campus Hack Sprint (12-hour).",
    },
  ],
  education: {
    degree: "Bachelor's Degree (Undergraduate) — Third Year",
    school: "Ramdeobaba University",
    period: "",
  },
  awards: ["Top 5 among 1,500 teams — VNIT AXIS AI Ideathon 2026"],
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Dart", "HTML", "CSS"] },
    { group: "Frontend & Mobile", items: ["React", "React Native (Expo)", "Flutter", "Streamlit"] },
    { group: "Backend & Database", items: ["Node.js", "Express", "PostgreSQL", "Firebase"] },
    { group: "Auth & Security", items: ["JWT", "Role-Based Access", "Input Validation"] },
    { group: "Tools & Deployment", items: ["Git", "GitHub", "GitHub Actions", "Railway", "Vercel", "Google Gemini API"] },
  ],
  languages: ["English", "Hindi", "Marathi", "German (learning)", "Japanese (learning)"],
  sidebarStack: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL", "JWT", "Git", "GitHub Actions", "Railway", "Vercel"],
};
