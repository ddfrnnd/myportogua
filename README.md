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
- **Styling & Motion:** Tailwind CSS v4, Framer Motion 12
- **Typography:** Apple system stack (`SF Pro Text` / `SF Pro Display` / `SF Mono`) with self-hosted `Inter` and `JetBrains Mono` fallbacks
- **Icons & Brand Logos:** Custom macOS SVG icons, Lucide React, local SVGs (`public/svgs` via `svgls`), with optional Brandfetch Logo API fallback

## Project Structure

```text
├── public/
│   ├── img/                 # Portrait & project preview images
│   └── svgs/                # Local brand/tool SVG icons
└── src/
    ├── app/
    │   ├── fonts/           # Self-hosted Inter & JetBrains Mono woff2
    │   ├── globals.css      # Theme tokens, glass dock, scrollbars & masks
    │   ├── layout.tsx       # Root metadata & font configuration
    │   └── page.tsx         # Entry route rendering <DesktopOS />
    ├── components/
    │   ├── apps/            # Projects, About, Terminal, Resume, Gallery, Music, Contact, Trash
    │   ├── os/              # DesktopOS, MenuBar, MacDock, MacIcons, OSWindow, GrasioUI, MobileOS, PixelCat
    │   └── ui/              # BrandLogo & BrandLogoMarquee
    ├── data/portfolio.ts    # Centralized profile, projects, stack & desktop layout data
    ├── lib/svgls.ts         # Brand icon registry & optional Brandfetch fallback helper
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

### Optional Environment Variable

Most tool logos load locally from `public/svgs/`. For brands without a local SVG (such as Construct 2), you can optionally provide a Brandfetch Client ID in `.env.local`:

```env
NEXT_PUBLIC_BRANDFETCH_CLIENT_ID=your_brandfetch_client_id
```

### Scripts

```bash
npm run dev    # Start local development server
npm run build  # Build production bundle
npm run start  # Serve production build
npm run lint   # Run ESLint checks
```

## Customization

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update personal info, portrait path, project case studies, tech stack items, and desktop icon coordinates.

## Connect

- **LinkedIn:** [linkedin.com/in/ddfrnnd](https://www.linkedin.com/in/ddfrnnd)
- **Dribbble:** [dribbble.com/ddfrnnd](https://dribbble.com/ddfrnnd)
- **Instagram:** [@ddfrnnd_](https://www.instagram.com/ddfrnnd_/)
- **Framer Portfolio:** [ddfrnnda.framer.website](https://ddfrnnda.framer.website/)
