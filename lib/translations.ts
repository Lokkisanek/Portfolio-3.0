export type Locale = 'en' | 'cs';

export type Dictionary = {
    menuHome: string;
    menuAbout: string;
    menuStack: string;
    menuProjects: string;
    social: string;
    menu: string;
    getInTouch: string;
    heroTitleTop: string;
    heroTitleBottom: string;
    heroIntroBefore: string;
    heroIntroAfter: string;
    letsTalk: string;
    acceptingProjects: string;
    yearsExperience: string;
    completedProjects: string;
    hoursInVsCode: string;
    aboutQuote: string;
    aboutLabel: string;
    aboutHi: string;
    aboutP1: string;
    aboutP2: string;
    myStack: string;
    stackLabels: Record<string, string>;
    selectedProjects: string;
    haveProject: string;
    designBuilt: string;
    forkCredit: string;
    back: string;
    year: string;
    techTechnique: string;
    description: string;
    myRole: string;
    langShort: string;
    langAria: string;
    projects: Record<
        string,
        {
            description: string;
            role: string;
        }
    >;
};

const en: Dictionary = {
    menuHome: 'Home',
    menuAbout: 'About Me',
    menuStack: 'Stack',
    menuProjects: 'Projects',
    social: 'SOCIAL',
    menu: 'MENU',
    getInTouch: 'GET IN TOUCH',
    heroTitleTop: 'FULL STACK',
    heroTitleBottom: 'DEVELOPER',
    heroIntroBefore: "Hi! I'm",
    heroIntroAfter:
        'I build fast, maintainable websites and web apps for clients and my own projects — from idea to production.',
    letsTalk: "Let's Talk",
    acceptingProjects: 'Accepting new projects',
    yearsExperience: 'Years of Experience',
    completedProjects: 'Completed Projects',
    hoursInVsCode: 'Hours in VS Code',
    aboutQuote:
        'I believe good software starts with understanding the problem — then shipping something clear, fast, and easy to maintain.',
    aboutLabel: 'This is me.',
    aboutHi: "Hi, I'm Matyas.",
    aboutP1:
        "I'm a full-stack developer based in Třebíč, Czech Republic. I enjoy interactive UIs, clean code, and modern tooling — from Figma prototypes to production-ready apps.",
    aboutP2:
        'I work on client websites, side projects, and open source. First 20 minutes of consultation are free — reach out anytime.',
    myStack: 'My Stack',
    stackLabels: {
        frontend: 'frontend',
        backend: 'backend',
        tools: 'tools',
        'smart home & hw': 'smart home & hw',
    },
    selectedProjects: 'SELECTED PROJECTS',
    haveProject: 'Have a project in mind?',
    designBuilt: 'Design & built by Matyas Odehnal',
    forkCredit: 'Fork credit:',
    back: 'Back',
    year: 'Year',
    techTechnique: 'Tech & Technique',
    description: 'Description',
    myRole: 'My Role',
    langShort: 'CZ',
    langAria: 'Switch language to Czech',
    projects: {
        dash: {
            description: `
      Open-source iOS-style wall and guest dashboard for Home Assistant, installable as a PWA.
      Includes a HACS custom integration, a sidebar config panel with live phone preview, Control-Center tiles,
      media players, StandBy mode, optional Videotéka (Radarr / Sonarr / TMDB), and guest passes with QR codes
      that unlock only selected rooms — without giving guests a Home Assistant account.
      Hosted demo at dash.matyas.online; also self-hostable with Docker.
    `,
            role: `Solo developer — product, Vue 3 PWA, Home Assistant integration, HACS packaging, docs, and CI.`,
        },
        hamstr: {
            description: `
      Self-hosted backup for your whole home — phones, computers and Home Assistant —
      with AI-powered photo search and a community plugin ecosystem.
      One server for every device (iOS, Android, Windows, macOS, Linux, HA), Docker-ready,
      local AI indexing, and restore as a first-class feature. Early development (v0.1).
    `,
            role: `Solo developer — product vision, Go server, Svelte web UI, desktop agent, and docs.`,
        },
        skyblockhub: {
            description: `
      Modern fan-made web app for Hypixel SkyBlock — bazaar prices and trends, player profile stats,
      community leaderboards, NPC and crafting flips, BIN sniper alerts, dungeon party finder, and a signed-in portfolio.
      Built to replace juggling many external tools with one fast Laravel + Vue interface using the Hypixel public API.
    `,
            role: `Solo developer — product, Laravel backend, Vue / Inertia frontend, and realtime features.`,
        },
        omniseerr: {
            description: `
      Self-hosted media request desk with interactive Radarr release selection and live qBittorrent telemetry.
      Setup wizard stores encrypted API credentials in SQLite; Discover browses TMDB with library badges;
      Interactive Grab uses Prowlarr indexers for manual release picks; Activity dock merges Arr queue and torrent stats
      over Laravel Reverb while clients are connected. Ships as a single Docker image (Nginx + PHP-FPM + Supervisor).
    `,
            role: `Solo developer — Laravel / Vue architecture, realtime telemetry, and Docker packaging.`,
        },
        'erasmus-web': {
            description: `
      Work in progress — Erasmus+ website being built for SPŠT Třebíč (school project).
      Will cover program overview, student mobilities, news, and partner information as a Laravel / Blade app.
    `,
            role: `Web developer — school project for SPŠT; Laravel / Blade frontend and content structure (WIP).`,
        },
        'tda26-guunrs': {
            description: `
      Think different Academy course platform for Tour de App 2026 (team guunrs).
      Public side: home, searchable course list, course detail with materials and interactive quizzes with instant scoring.
      Lecturer dashboard: session auth, CRUD for courses, materials (files / links), quizzes with multiple question types,
      and quiz results overview. SQLite via better-sqlite3, Dockerized, deployable to Tour de Cloud.
    `,
            role: `Project manager & main developer (team guunrs) — architecture, Express API, EJS views, and deployment.`,
        },
        itservistrebic: {
            description: `
      Full website and admin for an IT service shop in Třebíč — iPhone / PC repairs, software, reservations, and stock.
      Public pricing and booking (slots, delivery / map, pay on site); admin for orders, price list, repair content,
      appointments, inventory, and accounting. Stock at zero delays reservations; SEO includes LocalBusiness JSON-LD,
      robots.txt, and a large sitemap of iPhone models and repairs. Express + JSON file store, session auth, helmet, rate limits.
    `,
            role: `Solo developer — Express app, public site, admin panel, reservations, inventory, and SEO.`,
        },
        'zeny-valec': {
            description: `
      Website for Klub žen Valeč (RoNo, z.s.) — a women’s club in Valeč u Hrotovic.
      Presents the association, event calendar, photo gallery, and contact details for the chairwoman.
      Built as a clear, local community site for meetings, trips, theatre visits, and village life.
    `,
            role: `Web developer — design and frontend for the club’s public presentation.`,
        },
    },
};

const cs: Dictionary = {
    menuHome: 'Domů',
    menuAbout: 'O mně',
    menuStack: 'Stack',
    menuProjects: 'Projekty',
    social: 'SOCIÁLNÍ SÍTĚ',
    menu: 'MENU',
    getInTouch: 'KONTAKT',
    heroTitleTop: 'FULL STACK',
    heroTitleBottom: 'VÝVOJÁŘ',
    heroIntroBefore: 'Ahoj! Jsem',
    heroIntroAfter:
        'stavím rychlé a udržovatelné weby a webové aplikace pro klienty i vlastní projekty — od nápadu po produkci.',
    letsTalk: 'Napište mi',
    acceptingProjects: 'Přijímám nové projekty',
    yearsExperience: 'Let zkušeností',
    completedProjects: 'Dokončených projektů',
    hoursInVsCode: 'Hodin ve VS Code',
    aboutQuote:
        'Věřím, že dobrý software začíná pochopením problému — a pak dodáním něčeho jasného, rychlého a snadno udržovatelného.',
    aboutLabel: 'To jsem já.',
    aboutHi: 'Ahoj, jsem Matyáš.',
    aboutP1:
        'Jsem full-stack vývojář z Třebíče. Baví mě interaktivní UI, čistý kód a moderní nástroje — od prototypů ve Figmě po aplikace připravené do produkce.',
    aboutP2:
        'Dělám klientské weby, side projekty i open source. Prvních 20 minut konzultace je zdarma — ozvěte se kdykoli.',
    myStack: 'Můj stack',
    stackLabels: {
        frontend: 'frontend',
        backend: 'backend',
        tools: 'nástroje',
        'smart home & hw': 'smart home & hw',
    },
    selectedProjects: 'VYBRANÉ PROJEKTY',
    haveProject: 'Máte projekt na mysli?',
    designBuilt: 'Navrhl a vytvořil Matyas Odehnal',
    forkCredit: 'Fork credit:',
    back: 'Zpět',
    year: 'Rok',
    techTechnique: 'Technologie',
    description: 'Popis',
    myRole: 'Moje role',
    langShort: 'EN',
    langAria: 'Přepnout jazyk do angličtiny',
    projects: {
        dash: {
            description: `
      Open-source nástěnný a hostovský dashboard ve stylu iOS pro Home Assistant, instalovatelný jako PWA.
      Obsahuje HACS integraci, konfigurační panel s živým náhledem telefonu, dlaždice ve stylu Control Center,
      přehrávače médií, režim StandBy, volitelnou Videotéku (Radarr / Sonarr / TMDB) a hostovské přístupy s QR kódy,
      které odemknou jen vybrané místnosti — bez Home Assistant účtu pro hosty.
      Hostované demo na dash.matyas.online; lze i self-hostovat přes Docker.
    `,
            role: `Samostatný vývojář — produkt, Vue 3 PWA, Home Assistant integrace, HACS, dokumentace a CI.`,
        },
        hamstr: {
            description: `
      Self-hosted zálohování pro celou domácnost — telefony, počítače a Home Assistant —
      s AI vyhledáváním fotek a ekosystémem komunitních pluginů.
      Jeden server pro všechna zařízení (iOS, Android, Windows, macOS, Linux, HA), Docker,
      lokální AI indexace a restore jako první třída. Raný vývoj (v0.1).
    `,
            role: `Samostatný vývojář — vize produktu, Go server, Svelte web UI, desktop agent a dokumentace.`,
        },
        skyblockhub: {
            description: `
      Moderní fanouškovská webová aplikace pro Hypixel SkyBlock — ceny a trendy bazaaru, statistiky profilů,
      žebříčky komunity, NPC a crafting flip tipy, BIN sniper, dungeon party finder a portfolio po přihlášení.
      Cíl: nahradit spoustu externích nástrojů jedním rychlým rozhraním Laravel + Vue nad Hypixel public API.
    `,
            role: `Samostatný vývojář — produkt, Laravel backend, Vue / Inertia frontend a realtime funkce.`,
        },
        omniseerr: {
            description: `
      Self-hosted request desk pro média s interaktivním výběrem release v Radarru a živou telemetrií qBittorrentu.
      Průvodce nastavením ukládá šifrované API klíče do SQLite; Discover prochází TMDB s odznaky knihovny;
      Interactive Grab používá Prowlarr indexery; Activity dock slučuje Arr frontu a torrent statistiky
      přes Laravel Reverb. Dodává se jako jeden Docker image (Nginx + PHP-FPM + Supervisor).
    `,
            role: `Samostatný vývojář — architektura Laravel / Vue, realtime telemetrie a Docker balení.`,
        },
        'erasmus-web': {
            description: `
      Work in progress — web Erasmus+ připravovaný pro SPŠT Třebíč (školní projekt).
      Bude obsahovat přehled programu, mobility studentů, novinky a informace pro partnery jako Laravel / Blade aplikace.
    `,
            role: `Webový vývojář — školní projekt pro SPŠT; Laravel / Blade frontend a struktura obsahu (WIP).`,
        },
        'tda26-guunrs': {
            description: `
      Platforma kurzů Think different Academy pro Tour de App 2026 (tým guunrs).
      Veřejná část: úvod, vyhledávatelný seznam kurzů, detail kurzu s materiály a interaktivními kvízy s okamžitým vyhodnocením.
      Dashboard lektora: přihlášení, CRUD kurzů, materiálů (soubory / odkazy), kvízů s různými typy otázek
      a přehled výsledků. SQLite přes better-sqlite3, Docker, nasazení na Tour de Cloud.
    `,
            role: `Project manager a hlavní vývojář (tým guunrs) — architektura, Express API, EJS šablony a nasazení.`,
        },
        itservistrebic: {
            description: `
      Kompletní web a admin pro IT servis v Třebíči — opravy iPhonů / PC, software, rezervace a sklad.
      Veřejný ceník a rezervace (termíny, doprava / mapa, platba na místě); admin pro zakázky, ceník, obsah oprav,
      termíny, sklad a účetnictví. Při 0 ks se rezervace posune; SEO včetně LocalBusiness JSON-LD,
      robots.txt a velké sitemap. Express + JSON úložiště, session auth, helmet, rate limit.
    `,
            role: `Samostatný vývojář — Express aplikace, veřejný web, admin, rezervace, sklad a SEO.`,
        },
        'zeny-valec': {
            description: `
      Web Klubu žen Valeč (RoNo, z.s.) — spolek žen ve Valči u Hrotovic.
      Představuje spolek, kalendář událostí, fotogalerii a kontakt na předsedkyni.
      Přehledný komunitní web pro setkání, výlety, divadlo a život v obci.
    `,
            role: `Webový vývojář — design a frontend veřejné prezentace klubu.`,
        },
    },
};

export const dictionaries: Record<Locale, Dictionary> = { en, cs };
