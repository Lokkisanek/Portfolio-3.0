import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'matoslav6@gmail.com',
    emailSubject: "Let's talk about a project",
    emailBody: 'Hi Matyas, I am reaching out to you because...',
    siteUrl: 'https://odehnal.matyas.online',
    githubProfile: 'https://github.com/Lokkisanek',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/Lokkisanek' },
    {
        name: 'linkedin',
        url: 'https://www.linkedin.com/in/matyáš-odehnal-97784739b',
    },
    { name: 'instagram', url: 'https://www.instagram.com/matyas.ode/' },
];

export const MY_STACK = {
    frontend: [
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'TypeScript', icon: '/logo/ts.png' },
        { name: 'React', icon: '/logo/react.png' },
        { name: 'Next.js', icon: '/logo/next.png' },
        { name: 'Vue', icon: '/logo/react.png' },
        { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
    ],
    backend: [
        { name: 'Node.js', icon: '/logo/node.png' },
        { name: 'PHP', icon: '/logo/express.png' },
    ],
    tools: [
        { name: 'Git', icon: '/logo/git.png' },
        { name: 'Docker', icon: '/logo/docker.svg' },
        { name: 'GSAP', icon: '/logo/gsap.png' },
    ],
    'smart home & hw': [
        { name: 'Home Assistant', icon: '/logo/aws.png' },
        { name: 'Zigbee', icon: '/logo/docker.svg' },
        { name: 'PC & iPhone repair', icon: '/logo/github.png' },
        { name: 'Professional drone video', icon: '/logo/node.png' },
    ],
};

export const PLACEHOLDER_THUMB = '/projects/thumbnail/devLinks.jpg';
const PLACEHOLDER_LONG = '/projects/long/devLinks.jpg';
const PLACEHOLDER_IMAGES = [
    '/projects/images/devLinks-1.png',
    '/projects/images/devLinks-2.png',
    '/projects/images/devLinks-3.png',
];

export const PROJECTS: IProject[] = [
    {
        title: 'Dash',
        slug: 'dash',
        liveUrl: 'https://dash.matyas.online/',
        sourceCode: 'https://github.com/Lokkisanek/Dash',
        year: 2026,
        description: `
      Open-source iOS-style wall and guest dashboard for Home Assistant, installable as a PWA.
      Includes a HACS custom integration, a sidebar config panel with live phone preview, Control-Center tiles,
      media players, StandBy mode, optional Videotéka (Radarr / Sonarr / TMDB), and guest passes with QR codes
      that unlock only selected rooms — without giving guests a Home Assistant account.
      Hosted demo at dash.matyas.online; also self-hostable with Docker.
    `,
        role: `Solo developer — product, Vue 3 PWA, Home Assistant integration, HACS packaging, docs, and CI.`,
        techStack: ['Vue 3', 'Home Assistant', 'PWA'],
        thumbnail: '/projects/thumbnail/dash.png',
        longThumbnail: '/projects/long/dash.png',
        images: [
            '/projects/images/dash-3.png',
            '/projects/images/dash-1.png',
            '/projects/images/dash-2.png',
        ],
    },
    {
        title: 'Hamstr',
        slug: 'hamstr',
        liveUrl: 'https://hamstr.matyas.online/',
        sourceCode: 'https://github.com/Lokkisanek/hamstr',
        year: 2026,
        description: `
      Self-hosted backup for your whole home — phones, computers and Home Assistant —
      with AI-powered photo search and a community plugin ecosystem.
      One server for every device (iOS, Android, Windows, macOS, Linux, HA), Docker-ready,
      local AI indexing, and restore as a first-class feature. Early development (v0.1).
    `,
        role: `Solo developer — product vision, Go server, Svelte web UI, desktop agent, and docs.`,
        techStack: ['Go', 'Svelte', 'Docker'],
        thumbnail: '/projects/thumbnail/hamstr.png',
        longThumbnail: '/projects/long/hamstr.png',
        images: [
            '/projects/images/hamstr-1.png',
            '/projects/images/hamstr-2.png',
            '/projects/images/hamstr-3.png',
        ],
    },
    {
        title: 'SkyblockHub',
        slug: 'skyblockhub',
        liveUrl: 'https://skyblockhub.app/',
        sourceCode: 'https://github.com/Lokkisanek/SkyblockHub.app',
        year: 2026,
        description: `
      Modern fan-made web app for Hypixel SkyBlock — bazaar prices and trends, player profile stats,
      community leaderboards, NPC and crafting flips, BIN sniper alerts, dungeon party finder, and a signed-in portfolio.
      Built to replace juggling many external tools with one fast Laravel + Vue interface using the Hypixel public API.
    `,
        role: `Solo developer — product, Laravel backend, Vue / Inertia frontend, and realtime features.`,
        techStack: ['Laravel', 'Vue 3', 'Inertia'],
        thumbnail: '/projects/thumbnail/skyblockhub.jpg',
        longThumbnail: '/projects/long/skyblockhub.jpg',
        images: [
            '/projects/images/skyblockhub-2.jpg',
            '/projects/images/skyblockhub-1.jpg',
        ],
    },
    {
        title: 'Omniseerr',
        slug: 'omniseerr',
        sourceCode: 'https://github.com/Lokkisanek/Omniseerr',
        year: 2026,
        description: `
      Self-hosted media request desk with interactive Radarr release selection and live qBittorrent telemetry.
      Setup wizard stores encrypted API credentials in SQLite; Discover browses TMDB with library badges;
      Interactive Grab uses Prowlarr indexers for manual release picks; Activity dock merges Arr queue and torrent stats
      over Laravel Reverb while clients are connected. Ships as a single Docker image (Nginx + PHP-FPM + Supervisor).
    `,
        role: `Solo developer — Laravel / Vue architecture, realtime telemetry, and Docker packaging.`,
        techStack: ['Laravel', 'Vue 3', 'Docker'],
        thumbnail: '/projects/thumbnail/omniseerr.jpg',
        longThumbnail: '/projects/long/omniseerr.jpg',
        images: [
            '/projects/images/omniseerr-1.jpg',
            '/projects/images/omniseerr-2.jpg',
            '/projects/images/omniseerr-3.jpg',
            '/projects/images/omniseerr-4.png',
        ],
    },
    {
        title: 'Erasmus Web',
        slug: 'erasmus-web',
        liveUrl: 'https://erasmus.spst.cz/',
        sourceCode: 'https://github.com/Lokkisanek/SPST-Erasmus',
        year: 2025,
        description: `
      Work in progress — Erasmus+ website being built for SPŠT Třebíč (school project).
      Will cover program overview, student mobilities, news, and partner information as a Laravel / Blade app.
    `,
        role: `Web developer — school project for SPŠT; Laravel / Blade frontend and content structure (WIP).`,
        techStack: ['Laravel', 'Blade', 'PHP'],
        thumbnail: '/projects/thumbnail/erasmus.spst.cz_.png',
        longThumbnail: '/projects/long/erasmus.spst.cz_.png',
        images: ['/projects/images/erasmus.spst.cz_.png'],
    },
    {
        title: 'TdA26 Guunrs',
        slug: 'tda26-guunrs',
        sourceCode: 'https://github.com/Lokkisanek/TdA26-guunrs',
        year: 2025,
        description: `
      Think different Academy course platform for Tour de App 2026 (team guunrs).
      Public side: home, searchable course list, course detail with materials and interactive quizzes with instant scoring.
      Lecturer dashboard: session auth, CRUD for courses, materials (files / links), quizzes with multiple question types,
      and quiz results overview. SQLite via better-sqlite3, Dockerized, deployable to Tour de Cloud.
    `,
        role: `Project manager & main developer (team guunrs) — architecture, Express API, EJS views, and deployment.`,
        techStack: ['Node.js', 'Express', 'EJS'],
        thumbnail: PLACEHOLDER_THUMB,
        longThumbnail: PLACEHOLDER_LONG,
        images: PLACEHOLDER_IMAGES,
    },
    {
        title: 'IT Servis Třebíč',
        slug: 'itservistrebic',
        sourceCode: 'https://github.com/Lokkisanek/itservistrebic',
        year: 2026,
        description: `
      Full website and admin for an IT service shop in Třebíč — iPhone / PC repairs, software, reservations, and stock.
      Public pricing and booking (slots, delivery / map, pay on site); admin for orders, price list, repair content,
      appointments, inventory, and accounting. Stock at zero delays reservations; SEO includes LocalBusiness JSON-LD,
      robots.txt, and a large sitemap of iPhone models and repairs. Express + JSON file store, session auth, helmet, rate limits.
    `,
        role: `Solo developer — Express app, public site, admin panel, reservations, inventory, and SEO.`,
        techStack: ['Node.js', 'Express', 'JavaScript'],
        thumbnail: PLACEHOLDER_THUMB,
        longThumbnail: PLACEHOLDER_LONG,
        images: PLACEHOLDER_IMAGES,
    },
    {
        title: 'Ženy Valeč',
        slug: 'zeny-valec',
        liveUrl: 'https://test.matyas.online/',
        sourceCode: 'https://github.com/Lokkisanek',
        year: 2025,
        description: `
      Website for Klub žen Valeč (RoNo, z.s.) — a women’s club in Valeč u Hrotovic.
      Presents the association, event calendar, photo gallery, and contact details for the chairwoman.
      Built as a clear, local community site for meetings, trips, theatre visits, and village life.
    `,
        role: `Web developer — design and frontend for the club’s public presentation.`,
        techStack: ['HTML', 'CSS', 'JavaScript'],
        thumbnail: PLACEHOLDER_THUMB,
        longThumbnail: PLACEHOLDER_LONG,
        images: PLACEHOLDER_IMAGES,
    },
];

export const MY_EXPERIENCE: { title: string; company: string; duration: string }[] =
    [];
