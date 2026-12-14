# Dede Fernanda — Interactive macOS Portfolio (`DedeOS`)

An interactive macOS-inspired desktop portfolio for **Dede Fernanda (`ddfrnnd`)** — UI/UX Designer & Flutter Developer based in Brebes, Indonesia. Built with Next.js 16, React 19, Tailwind CSS v4, and Framer Motion.

## Highlights

- **Interactive Desktop Environment** — Draggable project thumbnails and app shortcuts symmetrically framed around a studio-blurred portrait backdrop, with adaptive **Light & Dark** appearance modes.
- **macOS Window Manager** — Multi-window draggable sheets with z-index focus stacking, traffic-light controls (close, minimize, maximize), `Esc` shortcut, inset rounded frames, and macOS pill tab bars.
- **Magnification Dock & Menu Bar** — Cursor-reactive macOS Dock with glossy vector app icons, hover tooltips, running-app indicators, inline Light/Dark appearance switch, and a top menu bar with live clock and desktop cleanup actions.
- **8 Interactive Apps**:
  1. **Projects** — Tabbed case studies (*Heal*, *Rembugan*, *Dya Collection*, *Maze Escape*, *Alysa*) with project info, narrative breakdown, key features, enlarged lightbox preview, and live links.
  2. **About Me** — Profile bio, availability badge, services, experience, and education.
  3. **My Terminal** — Interactive CLI shell (`help`, `whoami`, `projects`, `stack`, `open <target>`, `neofetch`, `theme`, `cat`, `clear`) plus *Product Design*, *Flutter & AI Dev*, and *Workflow* tabs.
  4. **Resume** — Tabbed CV covering overview, experience, education, full tech stack, and one-click summary copy.
  5. **Design Explore** — Filterable visual showcase (*Beyond The Canvas*) with lightbox inspection.
  6. **Studio Radio** — Built-in ambient lo-fi chord player powered by the Web Audio API.
  7. **Mail Me** — Interactive project inquiry composer and verified direct social channels.
  8. **Bin of Ideas** — Playful Finder Trash window featuring scrapped design drafts and experiments.
- **Playful Companion & Mobile iOS Mode** — Toggleable desktop pixel cat (`You like cats?`) and a dedicated iOS-style mobile home screen & full-screen app sheets on screens under `768px`.
- **Built-in Backoffice CMS (`/admin`)** — Password-protected macOS System Settings–styled admin dashboard powered by **Supabase PostgreSQL + Storage** for live editing of profile, portrait, projects, case studies, services, career, tech stack, social links, 16:9 desktop icon layout, and Bin of Ideas without touching code.

## Featured Projects

| Project | Category | Live Preview |
| --- | --- | --- |
| **Heal — Your Personal Health Companion** | Web Design | [heal.biz.id](https://heal.biz.id/) |
| **Rembugan — Collaborative Platform** | Mobile Design | Case Study |
| **Dya Collection — Modern Fashion E-Commerce** | Web Design | [dya-collection.vercel.app](https://dya-collection.vercel.app/) |
| **Maze Escape — Puzzle Adventure Game** | 2D Game | [mazegame2d.netlify.app](https://mazegame2d.netlify.app/) |
| **Alysa — IELTS Prep Mobile App** | Mobile Design | Case Study |

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript 5
- **Database & Media CMS:** Supabase (`@supabase/supabase-js` PostgreSQL JSONB + Storage bucket `portfolio-media`) with automatic static seed fallback
- **Styling & Motion:** Tailwind CSS v4, Framer Motion 12
- **Typography:** Apple system stack (`SF Pro Text` / `SF Pro Display` / `SF Mono`) with self-hosted `Inter` and `JetBrains Mono` fallbacks
- **Icons & Brand Logos:** Custom macOS SVG icons, Lucide React, local SVGs (`public/svgs` via `svgls`), with optional Brandfetch Logo API fallback

## Project Structure

```text
├── public/
│   ├── img/                 # Portrait & project preview images
│   └── svgs/                # Local brand/tool SVG icons
├── supabase/
│   └── schema.sql           # Ready-to-run SQL for table, RLS & storage bucket
└── src/
    ├── app/
    │   ├── admin/           # Backoffice CMS route (/admin)
    │   ├── api/admin/       # Auth, content CRUD, image upload & seed APIs
    │   ├── fonts/           # Self-hosted Inter & JetBrains Mono woff2
    │   ├── globals.css      # Theme tokens, glass dock, scrollbars & masks
    │   ├── layout.tsx       # Root metadata & font configuration
    │   └── page.tsx         # Dynamic entry route loading CMS content into <DesktopOS />
    ├── components/
    │   ├── admin/           # macOS System Settings backoffice editors
    │   ├── apps/            # Projects, About, Terminal, Resume, Gallery, Music, Contact, Trash
    │   ├── os/              # DesktopOS, MenuBar, MacDock, MacIcons, OSWindow, WindowUI, StudioPortraitWallpaper, MobileOS, PixelCat
    │   └── ui/              # BrandLogo & BrandLogoMarquee
    ├── context/             # PortfolioProvider & usePortfolio() React context
    ├── data/portfolio.ts    # Default seed profile, projects, stack & desktop layout data
    ├── lib/
    │   ├── admin-auth.ts    # HMAC-SHA256 signed HTTP-only cookie auth
    │   ├── supabase.ts      # Supabase repository & content normalizer
    │   └── svgls.ts         # Brand icon registry & optional Brandfetch fallback helper
    └── types/os.ts          # Shared TypeScript interfaces
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Backoffice CMS & Environment Variables

Copy `.env.example` to `.env.local` (or configure the same variables in Vercel Project Settings -> Environment Variables):

```env
# Supabase (Dashboard -> Project Settings -> API)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Admin login password for /admin
ADMIN_PASSWORD=your-strong-password
ADMIN_SESSION_SECRET=optional-random-32-char-secret

# Optional Brandfetch Client ID fallback for icons not in public/svgs/
NEXT_PUBLIC_BRANDFETCH_CLIENT_ID=your_brandfetch_client_id
```

Then run [`supabase/schema.sql`](supabase/schema.sql) once inside **Supabase Dashboard -> SQL Editor**, open `/admin`, log in, and edit any portfolio content or upload images directly. Without Supabase configured, the site automatically renders the default seed data from `src/data/portfolio.ts`.

### Scripts

```bash
npm run dev    # Start local development server
npm run build  # Build production bundle
npm run start  # Serve production build
npm run lint   # Run ESLint checks
```

## Customization

- **Live via Backoffice:** Open `/admin` to edit profile info, upload portrait/project thumbnails, manage case studies, reorder tech stack, adjust desktop icon coordinates, or export/import JSON backups.
- **Default Seed Data:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to customize the built-in fallback data.

## Connect

- **LinkedIn:** [linkedin.com/in/ddfrnnd](https://www.linkedin.com/in/ddfrnnd)
- **Dribbble:** [dribbble.com/ddfrnnd](https://dribbble.com/ddfrnnd)
- **Instagram:** [@ddfrnnd_](https://www.instagram.com/ddfrnnd_/)
- **Framer Portfolio:** [ddfrnnda.framer.website](https://ddfrnnda.framer.website/)
