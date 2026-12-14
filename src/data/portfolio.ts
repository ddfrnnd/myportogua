import {
  DesktopItemConfig,
  PortfolioContent,
  ProfileData,
  ProjectItem,
  SocialChannel,
  StackTool,
  TrashIdeaItem,
} from "@/types/os";

export const PROFILE: ProfileData = {
  name: "Dede Fernanda",
  shortName: "ddfrnnd",
  role: "UI/UX Designer & Flutter Developer",
  tagline:
    "Passionate UI/UX designer and mobile developer crafting intuitive digital experiences that connect people and solve real-world problems.",
  bio: "I specialize in designing and building digital products that are both visually appealing and easy to use. My passion lies in transforming ideas into intuitive interfaces that help people connect, collaborate, and achieve their goals. Through projects ranging from mobile applications and web platforms to interactive games, I've developed a strong appreciation for creating experiences that balance functionality with simplicity.",
  stackSummary:
    "My technical toolkit spans Figma, Framer, Flutter, Dart, HTML, CSS, JavaScript, Unity, Python, and modern design systems—turning high-fidelity concepts into responsive, production-ready web and mobile products.",
  location: "Brebes, Indonesia",
  availability: "Available for work",
  portrait: "/img/foto-nanda-cutout.png",
  email: "ddfrnnda@gmail.com",
  resumeUrl: "",
  spotifyUrl: "",
  spotifyProfileUrl: "",
  githubUsername: "ddfrnnd",
  socials: {
    dribbble: "https://dribbble.com/ddfrnnd",
    instagram: "https://www.instagram.com/ddfrnnd_/",
    linkedin: "https://www.linkedin.com/in/ddfrnnd",
    framer: "https://ddfrnnda.framer.website/",
  },
  disciplines: [
    "Mobile App Design",
    "UI Design",
    "Web Design",
    "Design System",
    "Flutter Developer",
    "Prototyping",
    "Wireframing",
  ],
  education: [
    {
      degree: "Bachelor of Informatics Engineering",
      institution: "Harkat Negeri University",
      period: "Undergraduate",
      focus: "Software Engineering, Human-Computer Interaction, AI & Mobile Systems",
    },
    {
      degree: "Natural Sciences",
      institution: "SMA N 02 Brebes",
      period: "High School",
      focus: "Mathematics, Analytical Thinking & Foundations",
    },
  ],
  experience: [
    {
      role: "Freelance Web Developer & UI/UX Designer",
      org: "Independent Studio",
      period: "2025 – Present",
      summary:
        "Partnering with founders, businesses, and academic teams to design and ship responsive web platforms, Flutter apps, and cohesive design systems.",
    },
    {
      role: "Product & Mobile App Designer",
      org: "Selected Collaborative Projects",
      period: "2023 – Present",
      summary:
        "Led end-to-end UX flows, interactive Figma prototypes, and cross-platform UI builds across healthcare, edtech, e-commerce, and student collaboration products.",
    },
  ],
  services: [
    {
      title: "Web Design & Framer",
      summary: "High-craft responsive websites, interactive portfolios, and modern e-commerce storefronts.",
      tools: ["Framer", "Figma", "HTML/CSS"],
    },
    {
      title: "Mobile App Design & Flutter",
      summary: "End-to-end iOS/Android UI systems and cross-platform Flutter + Dart production apps.",
      tools: ["Flutter", "Dart", "Figma"],
    },
    {
      title: "Design Systems & Prototyping",
      summary: "Scalable component libraries, clean visual hierarchy, and clickable high-fidelity prototypes.",
      tools: ["Figma", "Tokens", "Prototyping"],
    },
    {
      title: "Interactive & AI Experiments",
      summary: "2D/3D game loops in Construct 2 & Unity alongside Python OCR/NLP smart features.",
      tools: ["Unity", "Python", "ChatGPT"],
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "heal",
    shortName: "Heal",
    title: "Heal — Your Personal Health Companion",
    subtitle: "Wearable-synced AI health analytics & wellness web platform",
    category: "Web Design",
    client: "Product Concept / Live Web",
    duration: "3 weeks",
    year: "2025",
    role: "Web Designer & Frontend",
    image: "/img/heal.png",
    accent: "#0ea5e9",
    liveUrl: "https://heal.biz.id/",
    overview:
      "Heal brings biometric wearable telemetry and AI-assisted guidance into a calm, legible web interface. Users can unify signals across their devices, interrogate their trends conversationally, and switch effortlessly between daylight and low-light themes.",
    approach:
      "Health data frequently overwhelms users with dense medical dashboards. Heal organizes daily readiness, recovery, and habits into clear visual narratives with gentle spacing and accessible contrast.",
    vision:
      "Make personal health telemetry feel like a thoughtful daily companion rather than an intimidating clinical spreadsheet.",
    challenges:
      "Presenting heterogeneous metrics from Apple Watch, Garmin, Oura, and Whoop in a unified chart grammar while keeping onboarding friction minimal.",
    solution:
      "Unified wearable cards, Clerk-secured accounts, adaptive light/dark palettes, and an integrated AI chat layer that translates raw charts into actionable insights.",
    features: [
      {
        title: "Wearable Integration",
        detail: "Sync health telemetry seamlessly from Apple Watch, Garmin, Oura, and Whoop.",
      },
      {
        title: "AI-Powered Chat",
        detail: "Ask natural questions about your health trends and receive personalized guidance.",
      },
      {
        title: "Data Visualization",
        detail: "Interactive charts and graphs revealing sleep, activity, and wellness patterns.",
      },
      {
        title: "Secure Authentication",
        detail: "Fast, reliable user accounts and session security powered by Clerk.",
      },
      {
        title: "Light & Dark Mode",
        detail: "Switch seamlessly between crisp light mode and restful dark appearance.",
      },
    ],
    tags: ["Web Design", "HealthTech", "AI Chat", "Data Viz", "Dark Mode"],
    techStack: [
      { name: "Figma", icon: "figma", role: "UI/UX Design", accent: "#a855f7" },
      { name: "Next.js", icon: "nextjs", role: "Web Framework", accent: "#18181b" },
      { name: "Tailwind CSS", icon: "tailwindcss", role: "Styling & Dark Mode", accent: "#38bdf8" },
      { name: "Clerk", icon: "clerk", role: "Authentication", accent: "#6c47ff" },
    ],
  },
  {
    id: "rembugan",
    shortName: "Rembugan",
    title: "Rembugan — Collaborative Platform",
    subtitle: "Social-first mobile hub for student teams, competitions & workspaces",
    category: "Mobile Design",
    client: "University",
    duration: "3 months",
    year: "2025",
    role: "UI/UX & Mobile Designer",
    image: "/img/rembugan.jpg",
    accent: "#6366f1",
    overview:
      "Rembugan is a modern collaboration platform designed to help students discover projects, join competitions, and connect with like-minded teammates. Built with a social-first approach, it unifies networking, opportunity discovery, and team workspaces.",
    approach:
      "Instead of fragmenting project discovery, messaging, and task tracking across disconnected apps, Rembugan integrates the full student collaboration lifecycle inside one familiar, approachable mobile experience.",
    vision:
      "Become the digital community hub where campus ideas turn into shipped collaborations—bridging talented students with teammates and competitions matched to their skills.",
    challenges:
      "Students struggle to locate teammates with complementary skills, track competition deadlines, manage post-join chats, and showcase abilities without spending hours hand-building portfolios.",
    solution:
      "A connected ecosystem combining a personalized social feed, filtered Explore hub, AI-assisted profile generation directly from uploaded CVs, integrated team workspaces, and real-time chat.",
    features: [
      {
        title: "Personalized Social Feed & Explore",
        detail: "Browse curated projects, competitions, and collaborators with smart skill filtering.",
      },
      {
        title: "AI Profile Generator",
        detail: "Upload a CV to automatically synthesize a structured skills and experience profile.",
      },
      {
        title: "Collaborative Workspaces",
        detail: "Dedicated team environments to coordinate tasks, updates, and competition milestones.",
      },
      {
        title: "Real-Time Messaging & Activity",
        detail: "Private DMs, team channels, and centralized notifications for project invitations.",
      },
      {
        title: "Guided Onboarding & Auth",
        detail: "Interest-driven setup flow backed by email and social authentication.",
      },
    ],
    tags: ["Mobile Design", "Design System", "Social Hub", "AI CV Parser", "Flutter"],
    techStack: [
      { name: "Figma", icon: "figma", role: "Design System", accent: "#a855f7" },
      { name: "Flutter", icon: "flutter", role: "Mobile Framework", accent: "#38bdf8" },
      { name: "Dart", icon: "dart", role: "App Architecture", accent: "#0284c7" },
      { name: "Python", icon: "python", role: "AI CV Parser", accent: "#eab308" },
      { name: "Notion", icon: "notion", role: "Product Docs", accent: "#71717a" },
    ],
  },
  {
    id: "dya-collection",
    shortName: "Dya Collection",
    title: "Dya Collection — Modern Fashion E-Commerce",
    subtitle: "Clean, conversion-focused storefront for contemporary apparel",
    category: "Web Design",
    client: "Toko Dya",
    duration: "5 weeks",
    year: "2025",
    role: "Web Designer & Developer",
    image: "/img/dya-collection.png",
    accent: "#d97706",
    liveUrl: "https://dya-collection.vercel.app/",
    overview:
      "Dya Collection is a modern e-commerce platform built to streamline online fashion discovery for Toko Dya—letting shoppers browse seasonal lookbooks, inspect garment details, and check out with minimal friction.",
    approach:
      "Rather than cluttering screens with noisy promotional banners, the layout gives product photography room to breathe while keeping category filtering and cart status effortless to reach.",
    vision:
      "Bridge traditional local fashion retail with fast, trustworthy digital commerce that feels equally crisp on desktop and mobile screens.",
    challenges:
      "Organizing diverse apparel SKUs cleanly so shoppers can compare silhouettes, check pricing, and move from discovery to cart without cognitive overload.",
    solution:
      "A minimalist commerce system featuring curated hero banners, structured catalog grids, clear category taxonomy, rich product detail views, and a streamlined shopping cart.",
    features: [
      {
        title: "Curated Home & Lookbook",
        detail: "Editorial hero banners highlighting featured collections and seasonal drops.",
      },
      {
        title: "Structured Product Catalog",
        detail: "Scannable listing grid paired with organized categories for fast discovery.",
      },
      {
        title: "Comprehensive Product Details",
        detail: "Clear imagery, descriptions, pricing, and instant add-to-bag controls.",
      },
      {
        title: "Frictionless Shopping Cart",
        detail: "Clean review drawer allowing shoppers to adjust quantities before checkout.",
      },
      {
        title: "Responsive Storefront",
        detail: "Tailored grids and touch-friendly controls across mobile and desktop.",
      },
    ],
    tags: ["Web Design", "E-Commerce", "Fashion UI", "Responsive"],
    techStack: [
      { name: "Figma", icon: "figma", role: "Storefront UI", accent: "#a855f7" },
      { name: "Next.js", icon: "nextjs", role: "Web Framework", accent: "#18181b" },
      { name: "Tailwind CSS", icon: "tailwindcss", role: "Responsive Styling", accent: "#38bdf8" },
      { name: "Vercel", icon: "vercel", role: "Deployment", accent: "#18181b" },
    ],
  },
  {
    id: "maze-escape",
    shortName: "Maze Escape",
    title: "Maze Escape — Puzzle Adventure Game",
    subtitle: "2D labyrinth exploration, patrol AI & key-door puzzle mechanics",
    category: "2D Game",
    client: "Academic Collaboration",
    duration: "5 weeks",
    year: "2024",
    role: "Game Designer & Developer",
    image: "/img/maze-escape.png",
    accent: "#10b981",
    liveUrl: "https://mazegame2d.netlify.app/",
    overview:
      "Maze Escape is a 2D puzzle-adventure game built with Construct 2 that challenges players through labyrinth exploration, strategic planning, colored key-door puzzles, and roaming patrol enemies.",
    approach:
      "Keep controls immediately learnable while rewarding observation and spatial memory through handcrafted maze progression and responsive HUD feedback.",
    vision:
      "Channel the charm of classic arcade puzzle-adventures with clean modern UI states, smooth follow-camera transitions, and fair checkpoint pacing.",
    challenges:
      "Balancing labyrinth difficulty so exploration stays tense and rewarding without feeling punishing after a mistake.",
    solution:
      "Interconnected game systems uniting color-matched keys and doors, progress checkpoints, deterministic + randomized enemy AI patrols, coin scoring, and crisp pause/game-over loops.",
    features: [
      {
        title: "Handcrafted Maze Exploration",
        detail: "Multi-stage labyrinths filled with hidden corridors, obstacles, and strategic routes.",
      },
      {
        title: "Key & Door Progression",
        detail: "Collect color-coded keys to unlock sealed sectors and reveal exit paths.",
      },
      {
        title: "Roaming Enemy AI",
        detail: "Patrol and dynamic movement patterns requiring timing and route planning.",
      },
      {
        title: "Checkpoints & Respawn Loop",
        detail: "Activate mid-maze checkpoints to preserve progress and maintain momentum.",
      },
      {
        title: "Minimal HUD & Follow Camera",
        detail: "Unobtrusive key/score counters paired with smooth camera tracking and scene transitions.",
      },
    ],
    tags: ["2D Game", "Construct 2", "Level Design", "Game UI", "Live Playable"],
    techStack: [
      { name: "Construct 2", icon: "construct2", role: "2D Game Engine", accent: "#10b981" },
      { name: "Figma", icon: "figma", role: "HUD & UI Assets", accent: "#a855f7" },
      { name: "Netlify", icon: "netlify", role: "Web Hosting", accent: "#00c7b7" },
    ],
  },
  {
    id: "alysa",
    shortName: "Alysa",
    title: "Alysa — IELTS Prep Mobile App",
    subtitle: "Structured daily practice for Speaking, Writing, Reading & Listening",
    category: "Mobile Design",
    client: "Product Design Showcase",
    duration: "2 weeks",
    year: "2025",
    role: "UI Designer",
    image: "/img/alysa.png",
    accent: "#3b82f6",
    overview:
      "Alysa is a mobile IELTS preparation companion designed to turn daily exam prep into calm, bite-sized milestones—tracking 30-minute daily goals alongside modular lessons across all four IELTS pillars.",
    approach:
      "Exam prep apps often feel stressful and dense. Alysa pairs friendly cobalt accents, color-coded skill tiles (Speaking, Writing, Reading, Listening), and an unmistakable 'Ready to Test?' CTA so learners always know their next step.",
    vision:
      "Help ambitious learners build steady confidence for IELTS through clear daily progress rings and distraction-free study sessions.",
    challenges:
      "Organizing four distinct exam competencies, daily goal tracking, and mock test entry points onto a single thumb-friendly mobile home screen.",
    solution:
      "A clear visual hierarchy led by a Daily Goal progress card, pastel-coded four-skill lesson tiles, high-contrast test readiness banner, and a clean bottom navigation dock.",
    features: [
      {
        title: "Daily Study Goal Tracker",
        detail: "Visual progress indicator tracking daily 30-minute IELTS milestones.",
      },
      {
        title: "Four-Pillar Lesson Modules",
        detail: "Dedicated pathways for Speaking, Writing, Reading, and Listening practice.",
      },
      {
        title: "Instant Readiness Tests",
        detail: "One-tap timed challenge cards to benchmark band-score progress.",
      },
      {
        title: "Warm Personal Onboarding",
        detail: "Goal-aligned onboarding flow connecting study plans with career and academic targets.",
      },
    ],
    tags: ["Mobile Design", "EdTech", "iOS UI", "IELTS"],
    techStack: [
      { name: "Figma", icon: "figma", role: "Mobile UI Kit", accent: "#a855f7" },
      { name: "Flutter", icon: "flutter", role: "Cross-Platform Spec", accent: "#38bdf8" },
      { name: "Notion", icon: "notion", role: "UX Flow & Specs", accent: "#71717a" },
    ],
  },
];

export const STACK_TOOLS: StackTool[] = [
  {
    name: "Figma",
    role: "UI/UX Design",
    category: "design",
    description:
      "Primary design tool for crafting user interfaces, wireframes, component systems, and interactive prototypes.",
    accent: "#a855f7",
    icon: "figma",
  },
  {
    name: "Framer",
    role: "Portfolio & Web Design",
    category: "design",
    description:
      "Builds responsive websites and interactive portfolios with expressive motion and CMS workflows.",
    accent: "#0ea5e9",
    icon: "framer",
  },
  {
    name: "Canva",
    role: "Visual Content Design",
    category: "design",
    description:
      "Fast iteration for pitch decks, presentation visuals, and supporting portfolio graphics.",
    accent: "#06b6d4",
    icon: "canva",
  },
  {
    name: "HTML 5",
    role: "Frontend Development",
    category: "design",
    description:
      "Semantic markup foundation for accessible, structured, and maintainable web interfaces.",
    accent: "#E34F26",
    icon: "html5",
  },
  {
    name: "CSS 3",
    role: "User Interface Styling",
    category: "design",
    description:
      "Modern Flexbox, Grid, and adaptive styling systems turning visual layouts into responsive UI.",
    accent: "#264DE4",
    icon: "css3",
  },
  {
    name: "Notion",
    role: "Project Management",
    category: "design",
    description:
      "Organizes product specs, research notes, task boards, and end-to-end delivery documentation.",
    accent: "#71717a",
    icon: "notion",
  },
  {
    name: "Flutter",
    role: "Mobile Development",
    category: "engineering",
    description:
      "Go-to framework for shipping smooth, scalable cross-platform mobile apps from a single codebase.",
    accent: "#38bdf8",
    icon: "flutter",
  },
  {
    name: "Dart",
    role: "Cross-Platform Development",
    category: "engineering",
    description:
      "Core language powering clean, strongly typed, and maintainable Flutter app architecture.",
    accent: "#0284c7",
    icon: "dart",
  },
  {
    name: "Git & GitHub",
    role: "Version Control",
    category: "engineering",
    description:
      "Branching, collaborative pull requests, and clean commit history across web and mobile repositories.",
    accent: "#f43f5e",
    icon: "github",
    secondaryIcon: "git",
  },
  {
    name: "Unity",
    role: "3D Game Development",
    category: "engineering",
    description:
      "Builds immersive 3D experiences using C#—gameplay systems, enemy AI, animations, and environments.",
    accent: "#64748b",
    icon: "unity",
  },
  {
    name: "Python",
    role: "Artificial Intelligence",
    category: "engineering",
    description:
      "Powers AI and ML experiments including data processing, OCR pipelines, and natural language features.",
    accent: "#eab308",
    icon: "python",
  },
  {
    name: "ChatGPT",
    role: "Content & AI Workflow",
    category: "engineering",
    description:
      "Accelerates ideation, UX copywriting exploration, and rapid technical problem-solving.",
    accent: "#10b981",
    icon: "openai",
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/ddfrnnd",
    href: PROFILE.socials.linkedin,
    icon: "linkedin",
    accent: "#0A66C2",
  },
  {
    id: "dribbble",
    label: "Dribbble",
    handle: "dribbble.com/ddfrnnd",
    href: PROFILE.socials.dribbble,
    icon: "dribbble",
    accent: "#EA4C89",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@ddfrnnd_",
    href: PROFILE.socials.instagram,
    icon: "instagram",
    accent: "#E1306C",
  },
  {
    id: "framer",
    label: "Framer",
    handle: "ddfrnnda.framer.website",
    href: PROFILE.socials.framer,
    icon: "framer",
    accent: "#0055FF",
  },
];

export const DESKTOP_ITEMS: DesktopItemConfig[] = [
  // Crown above portrait — Miniature ATS/CV Resume Sheet
  {
    id: "desk-resume",
    label: "Resume.pdf",
    kind: "app",
    appId: "resume",
    iconKey: "resume",
    xPct: 46,
    yPct: 9,
  },

  // Left Wing framing portrait
  {
    id: "desk-about",
    label: "About Me",
    kind: "app",
    appId: "about",
    iconKey: "about",
    xPct: 10,
    yPct: 24,
  },
  {
    id: "desk-heal",
    label: "Heal — Health App",
    kind: "project",
    appId: "projects",
    projectId: "heal",
    thumbnail: "/img/heal.png",
    xPct: 22,
    yPct: 29,
  },
  {
    id: "desk-terminal",
    label: "Tech Stack",
    kind: "app",
    appId: "terminal",
    iconKey: "terminal",
    xPct: 11,
    yPct: 55,
  },
  {
    id: "desk-maze",
    label: "Maze Escape",
    kind: "project",
    appId: "projects",
    projectId: "maze-escape",
    thumbnail: "/img/maze-escape.png",
    xPct: 24,
    yPct: 58,
  },

  // Right Wing framing portrait
  {
    id: "desk-rembugan",
    label: "Rembugan",
    kind: "project",
    appId: "projects",
    projectId: "rembugan",
    thumbnail: "/img/rembugan.jpg",
    xPct: 65,
    yPct: 29,
  },
  {
    id: "desk-dya",
    label: "Dya Collection",
    kind: "project",
    appId: "projects",
    projectId: "dya-collection",
    thumbnail: "/img/dya-collection.png",
    xPct: 79,
    yPct: 24,
  },
  {
    id: "desk-alysa",
    label: "Alysa — IELTS",
    kind: "project",
    appId: "projects",
    projectId: "alysa",
    thumbnail: "/img/alysa.png",
    xPct: 63,
    yPct: 58,
  },
  {
    id: "desk-gallery",
    label: "Design Gallery",
    kind: "app",
    appId: "gallery",
    iconKey: "gallery",
    xPct: 79,
    yPct: 55,
  },

  // Lower center below collar
  {
    id: "desk-music",
    label: "Spotify",
    kind: "app",
    appId: "music",
    iconKey: "music",
    xPct: 47,
    yPct: 65,
  },
];

export const TRASH_IDEAS: TrashIdeaItem[] = [
  {
    name: "Mobbin",
    type: "UI & Web",
    url: "https://mobbin.com",
    size: "mobbin.com",
    deletedAt: "Mobile Flows",
    note: "Go-to library of real iOS, Android, and web user flows — essential when designing mobile screens and onboarding.",
    brandName: "Mobbin",
    icon: "figma",
    accent: "#111827",
  },
  {
    name: "Godly",
    type: "UI & Web",
    url: "https://godly.website",
    size: "godly.website",
    deletedAt: "Web Inspiration",
    note: "Curated gallery of bold editorial web design, interactive portfolios, and high-craft layouts.",
    brandName: "Godly",
    icon: "framer",
    accent: "#0055FF",
  },
  {
    name: "Cosmos",
    type: "UI & Web",
    url: "https://www.cosmos.so",
    size: "cosmos.so",
    deletedAt: "Moodboard",
    note: "Minimal visual bookmarking & creative archive for collecting art direction, typography, and color studies.",
    brandName: "Cosmos",
    icon: "notion",
    accent: "#334155",
  },
  {
    name: "Refero",
    type: "UI & Web",
    url: "https://refero.design",
    size: "refero.design",
    deletedAt: "Product UI",
    note: "Clean SaaS & web app pattern library with granular filtering by component, page type, and UX state.",
    brandName: "Refero",
    icon: "dribbble",
    accent: "#EA4C89",
  },
  {
    name: "React Bits",
    type: "Motion",
    url: "https://reactbits.dev",
    size: "reactbits.dev",
    deletedAt: "Micro-Interactions",
    note: "Open-source animated React components, shaders, and interactive surfaces for expressive web interfaces.",
    brandName: "React Bits",
    icon: "nextjs",
    accent: "#6366F1",
  },
  {
    name: "User Interface Wiki",
    type: "Motion",
    url: "https://userinterface.wiki",
    size: "userinterface.wiki",
    deletedAt: "UI Craft",
    note: "Practical craft rules for spring physics, concentric radii, timing curves, and tactile micro-interactions.",
    brandName: "UI Wiki",
    icon: "tailwindcss",
    accent: "#0EA5E9",
  },
  {
    name: "SVGL",
    type: "Tools & Icons",
    url: "https://svgl.app",
    size: "svgl.app",
    deletedAt: "Brand SVGs",
    note: "Official, crisp brand SVG library with light and dark variants — my daily resource for clean product icons.",
    brandName: "SVGL",
    icon: "github",
    accent: "#10B981",
  },
  {
    name: "Lucide Icons",
    type: "Tools & Icons",
    url: "https://lucide.dev",
    size: "lucide.dev",
    deletedAt: "Icon System",
    note: "Consistent open-source icon set with refined stroke geometry that pairs cleanly with desktop-inspired UI.",
    brandName: "Lucide",
    icon: "canva",
    accent: "#F97316",
  },
  {
    name: "Fontshare",
    type: "Typography",
    url: "https://www.fontshare.com",
    size: "fontshare.com",
    deletedAt: "Typefaces",
    note: "Free commercial-grade typefaces from Indian Type Foundry — great pairings beyond SF Pro and Inter.",
    brandName: "Fontshare",
    icon: "figma",
    accent: "#8B5CF6",
  },
  {
    name: "Flutter Gems",
    type: "Flutter & Dev",
    url: "https://fluttergems.dev",
    size: "fluttergems.dev",
    deletedAt: "Packages",
    note: "Visual, categorized catalog of curated Flutter & Dart packages for animations, state, and native APIs.",
    brandName: "Flutter",
    icon: "flutter",
    accent: "#0284C7",
  },
];

export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContent = {
  profile: PROFILE,
  projects: PROJECTS,
  stackTools: STACK_TOOLS,
  socialChannels: SOCIAL_CHANNELS,
  desktopItems: DESKTOP_ITEMS,
  trashIdeas: TRASH_IDEAS,
};
