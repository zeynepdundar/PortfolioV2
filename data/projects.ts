export type Layout = "scattered" | "overlap" | "fan" | "single" | "circle";

export type ProjectCategory = "Product & Systems" | "Experiments";

export const projectCategories: ProjectCategory[] = [
  "Product & Systems",
  "Experiments",
];

export type ProjectMediaItem = {
  type: "video" | "image";
  src: string;
  alt: string;
};

export type ProjectLinkIcon = "appStore" | "googlePlay" | "github" | "website";

export type ProjectLink = {
  label: string;
  href: string;
  /** Optional icon. On the home card, icon links render as compact icon buttons. */
  icon?: ProjectLinkIcon;
  /** Where the link appears. Omit to show it on both the home card and the detail page. */
  placement?: "card" | "detail";
};

export type ProjectFeatureIcon =
  | "document"
  | "users"
  | "refresh"
  | "layers"
  | "scan"
  | "chat"
  | "chart"
  | "languages"
  | "component"
  | "globe";

/** Short, icon-led capability line shown on the home card. */
export type ProjectFeature = {
  icon: ProjectFeatureIcon;
  text: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type Project = {
  slug?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  /** Short role / contribution line, e.g. "Full-Stack Engineer". */
  role?: string;
  /** How the featured card presents media. "brand" shows a logo/wordmark
   *  panel instead of a product screenshot — for confidential / NDA work.
   *  "stack" layers the first three `media` images as overlapping app windows.
   *  "showcase" tilts one or two `media` screens behind a large app-icon tile
   *  carrying the company mark (brand.mark), so the data stays unreadable. */
  display?: "window" | "brand" | "stack" | "showcase";
  brand?: {
    logo?: string;
    mark?: string;
    wordmark?: string;
    accent?: string;
  };
  layout: Layout;
  media: ProjectMediaItem[];
  /** Card image aspect ratio as "width / height" (e.g. "1032 / 776"). Defaults to 16 / 10;
   *  set it to the image's own ratio to show the whole screenshot instead of cropping it. */
  mediaAspect?: string;
  summary: string[];
  metrics?: ProjectMetric[];
  tech?: string[];
  /** Short line shown under the summary on the home card. Falls back to nothing. */
  tags?: string[];
  /** Two short capability lines with icons, shown on the home card. */
  features?: ProjectFeature[];
  screens?: { src: string; caption: string }[];
  /** Landscape web-app screenshots shown on the details page after the phone walkthrough. */
  webScreens?: { src: string; caption: string }[];
  /** Link preview image for the project's details page (Open Graph / Twitter), 1200×627. */
  ogImage?: string;
  demoVideo?: string;
  statusNote?: string;
  links: ProjectLink[];
  details?: {
    headline?: string;
    overview?: string[];
    highlights?: string[];
    scope?: string[];
    /** One engineering decision told in depth: problem, options, decision, result. */
    deepDive?: {
      title: string;
      problem: string[];
      options: { name: string; verdict: string }[];
      decision: string[];
      results: ProjectMetric[];
      resultsNote?: string;
    };
  };
};

export const projects: Project[] = [
  {
    eyebrow: "ORAXAI",
    title: "Quality Management System",
    category: "Product & Systems",
    role: "Full-Stack Software Engineer · Sole Developer",
    display: "showcase",
    brand: { mark: "orax" },
    layout: "single",
    media: [
      { type: "image", src: "/images/qms/document-overview.webp", alt: "ORAXAI QMS — Document Management overview" },
      { type: "image", src: "/images/qms/annual-training-plan.webp", alt: "ORAXAI QMS — Annual Training Plan" },
      { type: "image", src: "/images/qms/capa-list.webp", alt: "ORAXAI QMS — CAPA records" },
    ],
    summary: [
      "A quality management platform for regulated workflows, covering documents, deviations, CAPAs, and training.",
      "As the sole engineer, I took it from requirements analysis with QA to the domain model, API, and UI, including a three-level permission model.",
    ],
    metrics: [
      { value: "Full-stack", label: "QMS Application" },
      { value: "Portal", label: "Customer Experience" },
      { value: "Enterprise", label: "Operations Platform" },
    ],
    tech: ["Angular", "Nx", "TypeScript", "Node.js", "PostgreSQL", "Playwright"],
    tags: ["Angular", "Nx", "TypeScript", "Node.js", "PostgreSQL", "Playwright"],
    statusNote:
      "Engineered full-stack features for QMS workflows and customer portal capabilities used in real warehouse operations.",
    links: [{ label: "Visit our landing page", href: "https://oraxai.com" }],
  },
  {
    eyebrow: "INDEPENDENT PRODUCT",
    slug: "myshelfie",
    title: "MyShelfie",
    category: "Product & Systems",
    role: "Solo Engineer · Design to App Store",
    layout: "fan",
    media: [
      { type: "image", src: "/images/myshelfie/cover-tall.webp", alt: "MyShelfie on iPhone: statistics, library and treasures screens" },
      { type: "image", src: "/images/myshelfie/hero.webp", alt: "MyShelfie web landing page" },
      { type: "image", src: "/images/myshelfie/library-shelf.webp", alt: "MyShelfie web library" },
    ],
    summary: [
      "A bilingual reading journal, live on the App Store and the web: keep your shelf, set a yearly reading goal, save the lines you loved, and share your year in books.",
      "I designed, built, and shipped it on my own: a TypeScript monorepo with a Next.js web app, an Expo iOS app, and an Express + PostgreSQL API, searching a self-hosted catalog of 750k books.",
    ],
    metrics: [
      { value: "Web + iOS", label: "Live on the App Store" },
      { value: "750k", label: "Self-hosted book catalog" },
      { value: "EN / TR", label: "Fully localized" },
    ],
    tech: ["Next.js", "React Native", "Expo", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Firebase Auth", "TanStack Query", "Tailwind CSS", "pnpm workspaces"],
    tags: ["Next.js", "Expo", "TypeScript", "Express", "PostgreSQL"],
    ogImage: "/images/myshelfie/og.png",
    screens: [
      { src: "/images/myshelfie/ios/library.webp", caption: "Library — reading, read and want to read at a glance" },
      { src: "/images/myshelfie/ios/book.webp", caption: "Book detail — status, dates, rating and quotes" },
      { src: "/images/myshelfie/ios/goal.webp", caption: "Yearly goal with pace, plus weekly reading days" },
      { src: "/images/myshelfie/ios/stats.webp", caption: "Statistics — books and pages, month by month" },
      { src: "/images/myshelfie/ios/recap.webp", caption: "Year in books — story cards rendered on the device" },
      { src: "/images/myshelfie/ios/treasures.webp", caption: "Treasures — favorite books and handwritten quote pages" },
      { src: "/images/myshelfie/ios/add-quote.webp", caption: "Add a quote with its page and a note" },
    ],
    webScreens: [
      { src: "/images/myshelfie/hero.webp", caption: "Landing — start a bookshelf, no sign-up needed" },
      { src: "/images/myshelfie/library-shelf.webp", caption: "Web library with the Want to Read shelf" },
      { src: "/images/myshelfie/treasures.webp", caption: "Treasures on the web" },
      { src: "/images/myshelfie/features.webp", caption: "Your year in reading, and the lines you loved" },
    ],
    links: [
      { label: "Read the case study", href: "/projects/myshelfie", placement: "card" },
      { label: "Web app", href: "https://myshelfie.space", icon: "website" },
      {
        label: "App Store",
        href: "https://apps.apple.com/app/id6819281264",
        icon: "appStore",
      },
      { label: "Source code", href: "https://github.com/zeynepdundar/MyShelfie", icon: "github" },
    ],
    details: {
      headline:
        "A calm reading journal for iOS and the web, built and shipped solo: one TypeScript codebase, one API, and a self-hosted book catalog behind search.",
      overview: [
        "MyShelfie keeps your books, your reading goal, and the lines you loved in one place, in English and Turkish. You can start as a guest in seconds and link an account later without losing anything.",
        "I own all of it: product and visual design, the Next.js web app, the Expo iOS app, the Express API and its PostgreSQL databases, hosting, and the App Store release. Web and mobile share one API and a shared types package, so features ship on both surfaces from the same logic.",
      ],
      highlights: [
        "One CSV importer shared by web and iOS — reads Goodreads, StoryGraph and 1000Kitap exports and de-duplicates against your library",
        "Guest-first auth: anonymous Firebase accounts link to email or Google on the same uid, so no data migration is ever needed",
        "Shareable year-in-books cards rendered on the device (1080×1920), with nothing uploaded to the server",
        "Safe account deletion: re-authenticates before removing data, so an expired session can't leave a half-deleted account",
      ],
      scope: [
        "Product, UX and visual design, including the App Store assets (generated by a script)",
        "pnpm monorepo: Next.js 15 web, Expo iOS app, Express 5 API, shared TypeScript types",
        "PostgreSQL + Prisma on Neon, API on Render, web on Vercel, Firebase Auth",
        "Server state with TanStack Query, optimistic updates with rollback",
        "Full EN / TR localization, CI type checks on every push, App Store release",
      ],
      deepDive: {
        title: "Deep dive: making book search reliable",
        problem: [
          "Search is how readers add books to their shelves. MyShelfie originally relied on the Google Books API for every search. Even with an API key, rate limits and intermittent failures could prevent readers from adding a book. The same failure could block a core flow during App Store review.",
          "Search also needed to work the way Turkish readers type. A query like \u201csuc ve ceza\u201d should match Suç ve Ceza and surface Turkish editions first. The original search did neither reliably.",
        ],
        options: [
          {
            name: "Stay on Google Books, add retries and caching",
            verdict: "Cheapest, but the core risk stays: a third-party outage still breaks the main flow.",
          },
          {
            name: "Reuse BookSwap's editions table",
            verdict: "The data was already there, but it's another product's production database. Coupling a second app to it puts both at risk.",
          },
          {
            name: "Build my own catalog from Open Library dumps",
            verdict: "More work up front, but I own uptime, ranking and Turkish matching. The data is CC0 and the hosting stays free.",
          },
        ],
        decision: [
          "I went with my own catalog. A build script streams the 13 GB Open Library dumps and keeps English and Turkish editions with an ISBN, a title and a cover: 750k rows, about 350 MB. That didn't fit next to app data under Neon's 1 GB free-tier limit, so the catalog has its own database.",
          "A refresh loads into a new table, builds its indexes, then swaps it in with a rename inside one transaction, so search never goes down. Queries use pg_trgm word similarity over text folded on both sides (case, diacritics, Turkish dotted and dotless i), ranked by similarity and then popularity. ISBN-shaped queries skip all that and hit an index. Google Books stays only as a fallback.",
        ],
        results: [
          { value: "131 ms", label: "Median search time" },
          { value: "349 ms", label: "95th percentile" },
          { value: "0 / 52", label: "Failed searches" },
          { value: "20 / 20", label: "Turkish titles in the top 3, typed without diacritics" },
        ],
        resultsNote:
          "Measured in December 2026 from a laptop in Istanbul: 26 Turkish and English titles, two rounds each, calling the catalog search function directly against the production catalog database (network round trip and SQL query included; the Render API hop and the Google Books fallback are not); “failed” counts searches that returned an error.",
      },
    },
  },
  {
    eyebrow: "LINGA · 2023–2026",
    title: "LINGA BackOffice",
    category: "Product & Systems",
    role: "Frontend Engineer",
    layout: "single",
    media: [
      { type: "image", src: "/images/linga.png", alt: "Linga platform" },
    ],
    summary: [
      "The back office of an enterprise restaurant platform, used for daily restaurant operations and administration.",
      "As part of the migration team, I moved core modules from AngularJS to modern Angular with predictable RxJS/NgRx state, improving performance and making high-traffic screens easier to extend with lower regression risk.",
    ],
    metrics: [
      { value: "Legacy → Modern", label: "Migration" },
      { value: "RxJS / NgRx", label: "State management" },
      { value: "Enterprise", label: "Restaurant platform" },
    ],
    tech: ["Angular", "TypeScript", "RxJS", "NgRx", "SCSS"],
    tags: ["Angular", "TypeScript", "RxJS", "NgRx"],
    statusNote:
      "Improved performance and maintainability across core back-office modules, supporting high-frequency POS and administrative workflows.",
    links: [{ label: "Company website", href: "https://www.lingapos.com/" }],
  },
  {
    eyebrow: "INDEPENDENT PRODUCT · CO-FOUNDER · MOBILE LEAD",
    slug: "bookswap",
    title: "BookSwap",
    category: "Product & Systems",
    role: "Co-Founder & Lead Engineer",
    layout: "overlap",
    // The cover is 16:9; the default 16:10 frame cropped its sides and cut the right phone.
    mediaAspect: "16 / 9",
    media: [
      { type: "image", src: "/images/book-swap-cover.png", alt: "BookSwap home, book detail and offer sent screens" },
      { type: "video", src: "/videos/book-swap.mp4", alt: "Book swap demo" },
      { type: "image", src: "/images/book-swap-cover.png", alt: "BookSwap home, book detail and offer sent screens" },
    ],
    summary: [
      "A peer-to-peer book exchange app, live on the App Store and Google Play.",
      "Co-founded and launched with a backend engineer. I own the mobile architecture, development, releases, and production monitoring, including ISBN scanning against a 28M+ title catalog and swap workflows with integrated real-time chat.",
    ],
    metrics: [
      { value: "28M+", label: "Book catalog" },
      { value: "iOS & Android", label: "Mobile release" },
      { value: "Real-time", label: "In-app chat" },
    ],
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Firebase", "PostgreSQL", "Next.js"],
    tags: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Firebase"],
    demoVideo: "/videos/book-swap.mp4",
    ogImage: "/images/bookswap/og.png",
    screens: [
      { src: "/images/bookswap/onboarding.png", caption: "Onboarding — build your infinite library" },
      { src: "/images/bookswap/home.png", caption: "Home — books near you & most wanted" },
      { src: "/images/bookswap/book-detail.png", caption: "Book detail — people nearby you can swap with" },
      { src: "/images/bookswap/owner-profile.png", caption: "Owner profile — library, wishlist & swaps" },
      { src: "/images/bookswap/discover.png", caption: "Discover — search 28M+ titles" },
      { src: "/images/bookswap/scanner.png", caption: "Barcode scan — add a book by ISBN" },
      { src: "/images/bookswap/add-book.png", caption: "Add to your library or wishlist" },
      { src: "/images/bookswap/swap-proposal.png", caption: "Swap proposal — offer a trade" },
      { src: "/images/bookswap/offer-sent.png", caption: "Offer sent — a chat opens once it's accepted" },
      { src: "/images/bookswap/swaps-received.png", caption: "Incoming swaps — accept or decline" },
      { src: "/images/bookswap/chat.png", caption: "Chat tied to each swap" },
      { src: "/images/bookswap/profile.png", caption: "Profile — library, wishlist & settings" },
    ],
    links: [
      { label: "Read the case study", href: "/projects/bookswap", placement: "card" },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/alexandria-book-swap/id6476162048",
        icon: "appStore",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.harmony.bookswap.android&hl=en",
        icon: "googlePlay",
      },
      {
        label: "Website",
        href: "https://www.bookswapapp.com/",
        icon: "website",
      },
      // TODO: add the GitHub repo URL
      // { label: "GitHub", href: "https://github.com/<owner>/<repo>", icon: "github", placement: "detail" },
    ],
    details: {
      headline:
        "A mobile-first marketplace app for physical book exchange — featuring ISBN scanning, state-driven swap workflows, and real-time messaging.",
      overview: [
        "BookSwap turns read books into new discoveries. Users scan barcodes to build digital shelves, browse a 28M+ title database, and initiate local trade proposals seamlessly.",
        "I led the product development end-to-end: designing the UX, engineering the React Native cross-platform architecture, integrating dynamic state machines for swap flows, and launching on the App Store.",
      ],
      highlights: [
        "High-performance barcode scanning & instant ISBN lookup (28M+ database)",
        "Stateful swap engine supporting multi-step exchange negotiation",
        "Real-time messaging architecture tied directly to swap contexts",
        "Dedicated Next.js marketing web app optimized for SEO and conversion",
      ],
      scope: [
        "Product vision, UX design, and component hierarchy",
        "React Native & Expo cross-platform mobile architecture",
        "Global state design (Redux Toolkit) & backend integration",
        "App Store deployment, marketing landing page, and analytics tracking",
      ],
    },
  },
  {
    eyebrow: "INDEPENDENT PRODUCT · IN PROGRESS",
    slug: "fortunately",
    title: "Fortunately",
    category: "Product & Systems",
    role: "Solo Engineer · Open Source",
    layout: "single",
    media: [
      { type: "image", src: "/images/fortunately/cover.webp", alt: "Fortunately: result page showing 3 of 6 must-haves met, with the CV lines that prove each one" },
      { type: "video", src: "/videos/fortunately-demo.mp4", alt: "Fortunately: a job posting is analysed, its requirements stream in and are matched to a CV with cited lines" },
      { type: "image", src: "/images/fortunately/extracting.webp", alt: "Fortunately: requirements streaming in while a posting is analysed" },
      { type: "image", src: "/images/fortunately/result.webp", alt: "Fortunately: result page with 3 of 6 must-haves met and the CV lines that prove each one" },
    ],
    summary: [
      "An open-source AI job-fit copilot. Paste a job posting and it extracts the requirements, matches each one to your CV with the exact line that proves it, and shows which skills you miss most across postings.",
      "I'm building it on my own as an MVP: a Next.js app on the Vercel AI SDK that runs with your own Anthropic or OpenAI key, or free on a local model through Ollama, with an eval suite that measures every prompt change.",
    ],
    metrics: [
      { value: "95%", label: "Extraction F1 on 25 eval cases" },
      { value: "Cited", label: "Every match proven by a CV line" },
      { value: "MIT", label: "Open source, self-hostable" },
    ],
    tech: ["Next.js", "TypeScript", "Vercel AI SDK", "Ollama", "zod", "TanStack Query", "Zustand", "PostgreSQL", "Drizzle", "Vitest", "Playwright"],
    tags: ["Next.js", "TypeScript", "Vercel AI SDK", "PostgreSQL", "Evals"],
    ogImage: "/images/fortunately/og.png",
    links: [
      { label: "Read the case study", href: "/projects/fortunately", placement: "card" },
      { label: "Web app", href: "https://fortunately.vercel.app", icon: "website" },
      { label: "Source code", href: "https://github.com/zeynepdundar/fortunately", icon: "github" },
    ],
    details: {
      headline:
        "An open-source AI job-fit copilot that matches every requirement in a job posting to your CV, with the line that proves it, and measures its own prompts with evals.",
      overview: [
        "Job descriptions mix must-haves, nice-to-haves and noise, and it's hard to see across many postings which gaps actually cost you interviews. Fortunately reads a posting, streams out its requirements as they are extracted, and matches each one to your CV as Met, Partial or Missing.",
        "Postings are ranked by the must-haves you meet, with one setting for how many missing must-haves you still apply with. The ranking rules are plain code, not a model. Insights show the must-haves you miss most, where the jobs are and how many offer relocation, and everything exports to Excel.",
        "It's an MVP in progress. It runs with your own API key, which stays in your browser session, or for free on your machine with Ollama. The repo holds only fictional CVs and synthetic postings.",
      ],
      highlights: [
        "Evidence-backed matching: the model only cites CV line numbers and the quotes are printed from the stored CV, so it can't invent a quote",
        "A cited line that doesn't exist, or never names the required technology, downgrades the verdict automatically",
        "Requirements stream in with structured output validated by zod",
        "Self-hostable: Docker Compose with Postgres, or a one-click Vercel deploy",
      ],
      scope: [
        "Product idea, UX and the wink-and-checkmark brand",
        "Next.js App Router, Vercel AI SDK with Anthropic, OpenAI and Ollama providers",
        "Prompt design and an eval suite: 25 labelled synthetic postings, run with one command",
        "Postgres with Drizzle migrations, Vitest unit tests, Playwright end-to-end tests, GitHub Actions",
      ],
      deepDive: {
        title: "Deep dive: measuring the extraction prompt",
        problem: [
          "Everything downstream depends on extraction: if a requirement isn't extracted, it can't be matched or counted. So I built an eval first: hand-labelled synthetic postings, scored for precision, recall and F1 against gold requirements.",
          "The first run found a bug I hadn't noticed: the app never extracted nice-to-have requirements, 0 of 13 across the first five cases.",
        ],
        options: [
          {
            name: "v6 — tell the model to read to the end",
            verdict: "List every Nice to have, Bonus or Preferred line as \u201cnice\u201d. F1 rose from 81% to 92% on the first five cases.",
          },
          {
            name: "v7 — temperature 0",
            verdict: "The same posting now always gives the same list, so a score change means a prompt change. F1 stayed at 92%.",
          },
          {
            name: "v8 — let code find the sections",
            verdict: "Code detects nice-to-have sections and their line counts and adds one hint sentence to the prompt, so the model no longer has to discover the structure on its own.",
          },
        ],
        decision: [
          "I kept v8: code handles what code is good at (finding headings), and the model handles what it's good at (reading requirements). Then I grew the eval from 5 to 25 cases across frontend, full-stack, mobile, backend and AI roles, junior to staff, in 18 countries, with varied heading styles and a prose-only posting.",
          "Every run writes its results to the repo and regenerates the table in the README, so each prompt change ships with its numbers.",
        ],
        results: [
          { value: "95%", label: "Requirement F1 (up from 81%)" },
          { value: "100%", label: "Precision: nothing invented" },
          { value: "125 / 125", label: "Must-haves found" },
          { value: "21 s", label: "Median latency (down from 43 s)" },
        ],
        resultsNote:
          "Measured in November 2026 with qwen3:8b running locally through Ollama, on 25 synthetic postings; the 81% and 43 s baseline is the first prompt version on the first 5 cases. Known gaps: 6 of 21 nice-to-have sections are still skipped whole, and technologies mentioned only in duties aren't extracted yet.",
      },
    },
  },
  {
    eyebrow: "ACCENTURE · FRONTEND ENGINEER · 2021–2022",
    title: "Mercedes-Benz B2B Connect",
    category: "Product & Systems",
    role: "Frontend Engineer · Accenture",
    brand: { mark: "mercedes", wordmark: "Mercedes-Benz" },
    mediaAspect: "1032 / 776",
    layout: "circle",
    media: [
      {
        type: "image",
        src: "/images/b2bconnect.png",
        alt: "Mercedes-Benz B2B Connect platform",
      },
    ],
    summary: [
      "Mercedes-Benz's global B2B portal for partners, live in 19+ markets.",
      "At Accenture, I built frontend modules and shared design-system components, developing and documenting them in Storybook so others on my team could reuse them to ship consistent, CMS-driven pages on the live platform.",
    ],
    metrics: [
      { value: "19+", label: "Global markets" },
      { value: "10+", label: "Shared UI components" },
      { value: "Storybook", label: "Design system" },
    ],
    tech: ["React", "Next.js", "Redux", "Storybook", "Umbraco CMS"],
    tags: ["React", "Next.js", "Redux", "Storybook", "Umbraco CMS"],
    statusNote:
      "Built resilient, accessible, and highly reusable React UI components integrated into a multi-market global portal.",
    links: [{ label: "Live platform", href: "https://b2bconnect.mercedes-benz.com/de" }],
  },
  {
    eyebrow: "Experiment",
    title: "At The Races",
    category: "Experiments",
    role: "Solo Build",
    layout: "scattered",
    media: [
      { type: "video", src: "/videos/horse-race.mp4", alt: "Horse race gameplay" },
      { type: "image", src: "/images/horse-race-list.png", alt: "Race finish" },
      {
        type: "image",
        src: "/images/horse-race-landing.png",
        alt: "At The Races – Landing screen",
      },
    ],
    summary: [
      "Browser-based horse racing simulation exploring probability-driven gameplay and real-time race dynamics.",
    ],
    tech: ["React", "TypeScript", "Vercel"],
    links: [
      {
        label: "Live Preview",
        href: "https://horse-racing-game-steel.vercel.app/",
      },
    ],
  },
  {
    eyebrow: "Experiment",
    title: "Pokédex",
    category: "Experiments",
    role: "Weekend Build",
    layout: "single",
    media: [{ type: "video", src: "/videos/pokedex.mp4", alt: "Pokédex demo" }],
    summary: [
      "React application exploring API caching, virtualized lists, and component state management.",
    ],
    tech: ["React", "TypeScript", "PokéAPI"],
    links: [
      { label: "View Project", href: "https://github.com/zeynepdundar/pokedex" },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}