import type { TrashIdeaItem } from "@/types/os";

export interface BinCategoryMeta {
  id: string;
  label: string;
  heading: string;
  subtitle: string;
  accent: string;
}

export const BIN_CATEGORY_META: BinCategoryMeta[] = [
  {
    "id": "all-in-one",
    "label": "All in One",
    "heading": "ALL IN ONE",
    "subtitle": "All the tools you need in one place",
    "accent": "#18181b"
  },
  {
    "id": "design-system",
    "label": "Design System",
    "heading": "DESIGN SYSTEM",
    "subtitle": "Foundation & UI guidelines",
    "accent": "#007AFF"
  },
  {
    "id": "web-inspiration",
    "label": "Web Inspiration",
    "heading": "WEBSITE INSPIRATION",
    "subtitle": "Most visited web galleries",
    "accent": "#6366F1"
  },
  {
    "id": "design",
    "label": "Design",
    "heading": "DESIGN INSPIRATION",
    "subtitle": "Hero sections, landing pages & UI patterns",
    "accent": "#EC4899"
  },
  {
    "id": "fonts",
    "label": "Fonts",
    "heading": "FONTS",
    "subtitle": "Choose your own typographic style",
    "accent": "#8B5CF6"
  },
  {
    "id": "colors",
    "label": "Colors",
    "heading": "COLORS",
    "subtitle": "Palettes, gradients & color systems",
    "accent": "#F43F5E"
  },
  {
    "id": "photo-assets",
    "label": "Photo Assets",
    "heading": "PHOTO ASSETS",
    "subtitle": "Curated photo & visual stock sites",
    "accent": "#10B981"
  },
  {
    "id": "icons",
    "label": "Icons",
    "heading": "ICONS",
    "subtitle": "SVG, PNG, 3D & UI icon libraries",
    "accent": "#F59E0B"
  },
  {
    "id": "illustration",
    "label": "Illustration",
    "heading": "ILLUSTRATION & PATTERN",
    "subtitle": "Shapes, doodles & vector scenes",
    "accent": "#14B8A6"
  },
  {
    "id": "app-inspiration",
    "label": "App Inspiration",
    "heading": "MOBILE APP INSPIRATION",
    "subtitle": "Your mobile UI & flow research companion",
    "accent": "#0EA5E9"
  },
  {
    "id": "mockup",
    "label": "Mockup",
    "heading": "MOCKUP",
    "subtitle": "Device scenes — edit PSD files free with Photopea",
    "accent": "#64748B"
  },
  {
    "id": "logo-brand",
    "label": "Logo/Brand",
    "heading": "LOGO & BRANDING",
    "subtitle": "Company logos, marks & brand guidelines",
    "accent": "#EF4444"
  },
  {
    "id": "interaction",
    "label": "Interaction",
    "heading": "DESIGN INTERACTION",
    "subtitle": "Motion, micro-interactions & animation",
    "accent": "#7C3AED"
  },
  {
    "id": "ai",
    "label": "AI",
    "heading": "ARTIFICIAL INTELLIGENCE",
    "subtitle": "Smart design & creative AI companions",
    "accent": "#2563EB"
  },
  {
    "id": "extension",
    "label": "Extension",
    "heading": "CHROME EXTENSION",
    "subtitle": "Browser extensions that speed up daily workflow",
    "accent": "#059669"
  }
];

export const BIN_OF_IDEAS_ITEMS: TrashIdeaItem[] = [
  {
    "name": "Toolfolio",
    "type": "All in One",
    "url": "https://toolfolio.io/",
    "size": "toolfolio.io",
    "deletedAt": "",
    "note": "",
    "brandName": "Toolfolio",
    "accent": "#18181b"
  },
  {
    "name": "Curations Supply",
    "type": "All in One",
    "url": "https://curations.supply/",
    "size": "curations.supply",
    "deletedAt": "",
    "note": "",
    "brandName": "Curations Supply",
    "accent": "#18181b"
  },
  {
    "name": "Toools Design",
    "type": "All in One",
    "url": "https://www.toools.design/",
    "size": "toools.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Toools Design",
    "accent": "#18181b"
  },
  {
    "name": "Brand Guidelines",
    "type": "Design System",
    "url": "https://brandingstyleguides.com/",
    "size": "brandingstyleguides.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Brand Guidelines",
    "accent": "#007AFF"
  },
  {
    "name": "Design Systems for Figma",
    "type": "Design System",
    "url": "https://www.designsystemsforfigma.com/",
    "size": "designsystemsforfigma.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Design Systems for Figma",
    "accent": "#007AFF"
  },
  {
    "name": "DesignSystems.surf",
    "type": "Design System",
    "url": "https://designsystems.surf/",
    "size": "designsystems.surf",
    "deletedAt": "",
    "note": "",
    "brandName": "DesignSystems.surf",
    "accent": "#007AFF"
  },
  {
    "name": "Google",
    "type": "Design System",
    "url": "https://m3.material.io/",
    "size": "m3.material.io",
    "deletedAt": "",
    "note": "",
    "brandName": "Google",
    "accent": "#007AFF"
  },
  {
    "name": "Apple (iOS)",
    "type": "Design System",
    "url": "https://developer.apple.com/design/",
    "size": "developer.apple.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Apple (iOS)",
    "accent": "#007AFF"
  },
  {
    "name": "Wise",
    "type": "Design System",
    "url": "https://wise.design/",
    "size": "wise.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Wise",
    "accent": "#007AFF"
  },
  {
    "name": "eBay",
    "type": "Design System",
    "url": "https://playbook.ebay.com/design-system",
    "size": "playbook.ebay.com",
    "deletedAt": "",
    "note": "",
    "brandName": "eBay",
    "accent": "#007AFF"
  },
  {
    "name": "Polaris Shopify",
    "type": "Design System",
    "url": "https://polaris-react.shopify.com/design",
    "size": "polaris-react.shopify.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Polaris Shopify",
    "accent": "#007AFF"
  },
  {
    "name": "Chakra UI",
    "type": "Design System",
    "url": "https://www.chakra-ui.com/docs/components/concepts/overview",
    "size": "chakra-ui.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Chakra UI",
    "accent": "#007AFF"
  },
  {
    "name": "Tailwind CSS",
    "type": "Design System",
    "url": "https://tailwindcss.com/docs/installation/using-vite",
    "size": "tailwindcss.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Tailwind CSS",
    "accent": "#007AFF"
  },
  {
    "name": "Toolfolio",
    "type": "Design System",
    "url": "https://toolfolio.io/",
    "size": "toolfolio.io",
    "deletedAt": "",
    "note": "",
    "brandName": "Toolfolio",
    "accent": "#007AFF"
  },
  {
    "name": "Brandguidelines.net",
    "type": "Design System",
    "url": "https://www.brandguidelines.net/",
    "size": "brandguidelines.net",
    "deletedAt": "",
    "note": "",
    "brandName": "Brandguidelines.net",
    "accent": "#007AFF"
  },
  {
    "name": "Modulor.design",
    "type": "Design System",
    "url": "https://modulor.design/",
    "size": "modulor.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Modulor.design",
    "accent": "#007AFF"
  },
  {
    "name": "Deck Gallery",
    "type": "Design System",
    "url": "https://www.deck.gallery/",
    "size": "deck.gallery",
    "deletedAt": "",
    "note": "",
    "brandName": "Deck Gallery",
    "accent": "#007AFF"
  },
  {
    "name": "A1 Gallery",
    "type": "Web Inspiration",
    "url": "https://www.a1.gallery/",
    "size": "a1.gallery",
    "deletedAt": "",
    "note": "",
    "brandName": "A1 Gallery",
    "accent": "#6366F1"
  },
  {
    "name": "Adfolio",
    "type": "Web Inspiration",
    "url": "https://www.adfolio.design/landing-pages",
    "size": "adfolio.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Adfolio",
    "accent": "#6366F1"
  },
  {
    "name": "A Fresh Website",
    "type": "Web Inspiration",
    "url": "https://a-fresh.website/",
    "size": "a-fresh.website",
    "deletedAt": "",
    "note": "",
    "brandName": "A Fresh Website",
    "accent": "#6366F1"
  },
  {
    "name": "SaaS Landing Page",
    "type": "Web Inspiration",
    "url": "https://saaslandingpage.com/",
    "size": "saaslandingpage.com",
    "deletedAt": "",
    "note": "",
    "brandName": "SaaS Landing Page",
    "accent": "#6366F1"
  },
  {
    "name": "Saaspo",
    "type": "Web Inspiration",
    "url": "https://saaspo.com/",
    "size": "saaspo.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Saaspo",
    "accent": "#6366F1"
  },
  {
    "name": "Landings",
    "type": "Web Inspiration",
    "url": "https://landings.dev/",
    "size": "landings.dev",
    "deletedAt": "",
    "note": "",
    "brandName": "Landings",
    "accent": "#6366F1"
  },
  {
    "name": "Lapa Ninja",
    "type": "Web Inspiration",
    "url": "https://www.lapa.ninja/",
    "size": "lapa.ninja",
    "deletedAt": "",
    "note": "",
    "brandName": "Lapa Ninja",
    "accent": "#6366F1"
  },
  {
    "name": "Landingfolio",
    "type": "Web Inspiration",
    "url": "https://www.landingfolio.com/inspiration/landing-page",
    "size": "landingfolio.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Landingfolio",
    "accent": "#6366F1"
  },
  {
    "name": "Navbar Gallery",
    "type": "Web Inspiration",
    "url": "https://www.navbar.gallery/",
    "size": "navbar.gallery",
    "deletedAt": "",
    "note": "",
    "brandName": "Navbar Gallery",
    "accent": "#6366F1"
  },
  {
    "name": "H1 Gallery",
    "type": "Web Inspiration",
    "url": "https://h1gallery.com/#index",
    "size": "h1gallery.com",
    "deletedAt": "",
    "note": "",
    "brandName": "H1 Gallery",
    "accent": "#6366F1"
  },
  {
    "name": "404s.design",
    "type": "Web Inspiration",
    "url": "https://www.404s.design/",
    "size": "404s.design",
    "deletedAt": "",
    "note": "",
    "brandName": "404s.design",
    "accent": "#6366F1"
  },
  {
    "name": "SeeSaw",
    "type": "Web Inspiration",
    "url": "https://www.seesaw.website/",
    "size": "seesaw.website",
    "deletedAt": "",
    "note": "",
    "brandName": "SeeSaw",
    "accent": "#6366F1"
  },
  {
    "name": "Craftwork Design",
    "type": "Web Inspiration",
    "url": "https://craftwork.design/curated/websites/",
    "size": "craftwork.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Craftwork Design",
    "accent": "#6366F1"
  },
  {
    "name": "Browsingmode",
    "type": "Web Inspiration",
    "url": "https://browsingmode.com/",
    "size": "browsingmode.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Browsingmode",
    "accent": "#6366F1"
  },
  {
    "name": "Siteinspire",
    "type": "Web Inspiration",
    "url": "https://www.siteinspire.com/",
    "size": "siteinspire.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Siteinspire",
    "accent": "#6366F1"
  },
  {
    "name": "Minimal.gallery",
    "type": "Web Inspiration",
    "url": "https://minimal.gallery/",
    "size": "minimal.gallery",
    "deletedAt": "",
    "note": "",
    "brandName": "Minimal.gallery",
    "accent": "#6366F1"
  },
  {
    "name": "Admire the Web",
    "type": "Web Inspiration",
    "url": "https://admiretheweb.com/",
    "size": "admiretheweb.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Admire the Web",
    "accent": "#6366F1"
  },
  {
    "name": "Httpster.net",
    "type": "Web Inspiration",
    "url": "https://httpster.net/",
    "size": "httpster.net",
    "deletedAt": "",
    "note": "",
    "brandName": "Httpster.net",
    "accent": "#6366F1"
  },
  {
    "name": "MaxiBestOf",
    "type": "Web Inspiration",
    "url": "https://maxibestof.one/",
    "size": "maxibestof.one",
    "deletedAt": "",
    "note": "",
    "brandName": "MaxiBestOf",
    "accent": "#6366F1"
  },
  {
    "name": "Best Website Gallery",
    "type": "Web Inspiration",
    "url": "https://bestwebsite.gallery/sites",
    "size": "bestwebsite.gallery",
    "deletedAt": "",
    "note": "",
    "brandName": "Best Website Gallery",
    "accent": "#6366F1"
  },
  {
    "name": "Land-book",
    "type": "Web Inspiration",
    "url": "https://land-book.com/",
    "size": "land-book.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Land-book",
    "accent": "#6366F1"
  },
  {
    "name": "Supahero",
    "type": "Web Inspiration",
    "url": "https://www.supahero.io/",
    "size": "supahero.io",
    "deletedAt": "",
    "note": "",
    "brandName": "Supahero",
    "accent": "#6366F1"
  },
  {
    "name": "Dark Design",
    "type": "Web Inspiration",
    "url": "https://www.dark.design/",
    "size": "dark.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Dark Design",
    "accent": "#6366F1"
  },
  {
    "name": "Dark Mode Design",
    "type": "Web Inspiration",
    "url": "https://www.darkmodedesign.com/",
    "size": "darkmodedesign.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Dark Mode Design",
    "accent": "#6366F1"
  },
  {
    "name": "Ogfolio",
    "type": "Web Inspiration",
    "url": "https://ogfolio.com/",
    "size": "ogfolio.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Ogfolio",
    "accent": "#6366F1"
  },
  {
    "name": "Showcase Supply",
    "type": "Web Inspiration",
    "url": "https://showcase.supply/",
    "size": "showcase.supply",
    "deletedAt": "",
    "note": "",
    "brandName": "Showcase Supply",
    "accent": "#6366F1"
  },
  {
    "name": "OG Image Gallery",
    "type": "Web Inspiration",
    "url": "https://www.ogimage.gallery/",
    "size": "ogimage.gallery",
    "deletedAt": "",
    "note": "",
    "brandName": "OG Image Gallery",
    "accent": "#6366F1"
  },
  {
    "name": "Footer.design",
    "type": "Web Inspiration",
    "url": "https://www.footer.design/",
    "size": "footer.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Footer.design",
    "accent": "#6366F1"
  },
  {
    "name": "Brutalist Websites",
    "type": "Web Inspiration",
    "url": "https://brutalistwebsites.com/",
    "size": "brutalistwebsites.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Brutalist Websites",
    "accent": "#6366F1"
  },
  {
    "name": "Delights Design",
    "type": "Web Inspiration",
    "url": "https://delights.design/",
    "size": "delights.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Delights Design",
    "accent": "#6366F1"
  },
  {
    "name": "Hoverstat",
    "type": "Web Inspiration",
    "url": "https://www.hoverstat.es/",
    "size": "hoverstat.es",
    "deletedAt": "",
    "note": "",
    "brandName": "Hoverstat",
    "accent": "#6366F1"
  },
  {
    "name": "Awwwards",
    "type": "Web Inspiration",
    "url": "https://www.awwwards.com/",
    "size": "awwwards.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Awwwards",
    "accent": "#6366F1"
  },
  {
    "name": "Dribbble",
    "type": "Design",
    "url": "https://dribbble.com/",
    "size": "dribbble.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Dribbble",
    "accent": "#EC4899"
  },
  {
    "name": "UI.live",
    "type": "Design",
    "url": "https://ui.live/",
    "size": "ui.live",
    "deletedAt": "",
    "note": "",
    "brandName": "UI.live",
    "accent": "#EC4899"
  },
  {
    "name": "UI8",
    "type": "Design",
    "url": "https://ui8.net/category/freebies",
    "size": "ui8.net",
    "deletedAt": "",
    "note": "",
    "brandName": "UI8",
    "accent": "#EC4899"
  },
  {
    "name": "UI Store",
    "type": "Design",
    "url": "https://www.uistore.design/categories/landing-pages/",
    "size": "uistore.design",
    "deletedAt": "",
    "note": "",
    "brandName": "UI Store",
    "accent": "#EC4899"
  },
  {
    "name": "Unsection",
    "type": "Design",
    "url": "https://www.unsection.com/category/hero-section-design",
    "size": "unsection.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Unsection",
    "accent": "#EC4899"
  },
  {
    "name": "Viewport UI",
    "type": "Design",
    "url": "https://viewport-ui.design/",
    "size": "viewport-ui.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Viewport UI",
    "accent": "#EC4899"
  },
  {
    "name": "Behance",
    "type": "Design",
    "url": "https://www.behance.net/",
    "size": "behance.net",
    "deletedAt": "",
    "note": "",
    "brandName": "Behance",
    "accent": "#EC4899"
  },
  {
    "name": "Bento Grids",
    "type": "Design",
    "url": "https://bentogrids.com/",
    "size": "bentogrids.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Bento Grids",
    "accent": "#EC4899"
  },
  {
    "name": "Apple Slides",
    "type": "Design",
    "url": "https://apple-summary-slides.vercel.app/all",
    "size": "apple-summary-slides.vercel.app",
    "deletedAt": "",
    "note": "",
    "brandName": "Apple Slides",
    "accent": "#EC4899"
  },
  {
    "name": "Precise Type",
    "type": "Fonts",
    "url": "https://precise-type.com/",
    "size": "precise-type.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Precise Type",
    "accent": "#8B5CF6"
  },
  {
    "name": "Typescale",
    "type": "Fonts",
    "url": "https://typescale.net/",
    "size": "typescale.net",
    "deletedAt": "",
    "note": "",
    "brandName": "Typescale",
    "accent": "#8B5CF6"
  },
  {
    "name": "Fontshare",
    "type": "Fonts",
    "url": "https://www.fontshare.com/",
    "size": "fontshare.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Fontshare",
    "accent": "#8B5CF6"
  },
  {
    "name": "Uncut.wtf",
    "type": "Fonts",
    "url": "https://uncut.wtf/",
    "size": "uncut.wtf",
    "deletedAt": "",
    "note": "",
    "brandName": "Uncut.wtf",
    "accent": "#8B5CF6"
  },
  {
    "name": "UIFonts",
    "type": "Fonts",
    "url": "https://www.uifonts.app/",
    "size": "uifonts.app",
    "deletedAt": "",
    "note": "",
    "brandName": "UIFonts",
    "accent": "#8B5CF6"
  },
  {
    "name": "Colors & Fonts",
    "type": "Fonts",
    "url": "https://www.colorsandfonts.com/typography-tools/font-pairing/",
    "size": "colorsandfonts.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Colors & Fonts",
    "accent": "#8B5CF6"
  },
  {
    "name": "Font Mojo",
    "type": "Fonts",
    "url": "https://fontmojo.com/",
    "size": "fontmojo.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Font Mojo",
    "accent": "#8B5CF6"
  },
  {
    "name": "Fontjoy",
    "type": "Fonts",
    "url": "https://fontjoy.com/",
    "size": "fontjoy.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Fontjoy",
    "accent": "#8B5CF6"
  },
  {
    "name": "Font Brief",
    "type": "Fonts",
    "url": "https://www.fontbrief.com/fontbrief",
    "size": "fontbrief.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Font Brief",
    "accent": "#8B5CF6"
  },
  {
    "name": "Google Fonts",
    "type": "Fonts",
    "url": "https://fonts.google.com/",
    "size": "fonts.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Google Fonts",
    "accent": "#8B5CF6"
  },
  {
    "name": "Dotcolon",
    "type": "Fonts",
    "url": "https://dotcolon.net/",
    "size": "dotcolon.net",
    "deletedAt": "",
    "note": "",
    "brandName": "Dotcolon",
    "accent": "#8B5CF6"
  },
  {
    "name": "Fontpair.co",
    "type": "Fonts",
    "url": "https://www.fontpair.co/",
    "size": "fontpair.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Fontpair.co",
    "accent": "#8B5CF6"
  },
  {
    "name": "Fonts Ninja",
    "type": "Fonts",
    "url": "https://fonts.ninja/",
    "size": "fonts.ninja",
    "deletedAt": "",
    "note": "",
    "brandName": "Fonts Ninja",
    "accent": "#8B5CF6"
  },
  {
    "name": "Dirtyline Studio",
    "type": "Fonts",
    "url": "https://dirtylinestudio.com/freebies/",
    "size": "dirtylinestudio.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Dirtyline Studio",
    "accent": "#8B5CF6"
  },
  {
    "name": "Dafont",
    "type": "Fonts",
    "url": "https://www.dafont.com/",
    "size": "dafont.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Dafont",
    "accent": "#8B5CF6"
  },
  {
    "name": "Cufon Fonts",
    "type": "Fonts",
    "url": "https://www.cufonfonts.com/",
    "size": "cufonfonts.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Cufon Fonts",
    "accent": "#8B5CF6"
  },
  {
    "name": "Font Squirrel",
    "type": "Fonts",
    "url": "https://www.fontsquirrel.com/",
    "size": "fontsquirrel.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Font Squirrel",
    "accent": "#8B5CF6"
  },
  {
    "name": "Collletttivo",
    "type": "Fonts",
    "url": "https://www.collletttivo.it/typefaces",
    "size": "collletttivo.it",
    "deletedAt": "",
    "note": "",
    "brandName": "Collletttivo",
    "accent": "#8B5CF6"
  },
  {
    "name": "FontSpace",
    "type": "Fonts",
    "url": "https://www.fontspace.com/",
    "size": "fontspace.com",
    "deletedAt": "",
    "note": "",
    "brandName": "FontSpace",
    "accent": "#8B5CF6"
  },
  {
    "name": "UrbanFonts",
    "type": "Fonts",
    "url": "https://www.urbanfonts.com/",
    "size": "urbanfonts.com",
    "deletedAt": "",
    "note": "",
    "brandName": "UrbanFonts",
    "accent": "#8B5CF6"
  },
  {
    "name": "Fonts In Use",
    "type": "Fonts",
    "url": "https://fontsinuse.com/",
    "size": "fontsinuse.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Fonts In Use",
    "accent": "#8B5CF6"
  },
  {
    "name": "Font Bundles",
    "type": "Fonts",
    "url": "https://fontbundles.net/free-fonts",
    "size": "fontbundles.net",
    "deletedAt": "",
    "note": "",
    "brandName": "Font Bundles",
    "accent": "#8B5CF6"
  },
  {
    "name": "Font Mirror",
    "type": "Fonts",
    "url": "https://www.fontmirror.com/",
    "size": "fontmirror.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Font Mirror",
    "accent": "#8B5CF6"
  },
  {
    "name": "Typescale",
    "type": "Fonts",
    "url": "https://typescale.io/#get-started",
    "size": "typescale.io",
    "deletedAt": "",
    "note": "",
    "brandName": "Typescale",
    "accent": "#8B5CF6"
  },
  {
    "name": "Cultural Color",
    "type": "Colors",
    "url": "https://www.empower-yourself-with-color-psychology.com/cultural-color.html",
    "size": "empower-yourself-with-color-psychology.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Cultural Color",
    "accent": "#F43F5E"
  },
  {
    "name": "Adobe Color",
    "type": "Colors",
    "url": "https://color.adobe.com/create/color-wheel",
    "size": "color.adobe.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Adobe Color",
    "accent": "#F43F5E"
  },
  {
    "name": "Kigen Color",
    "type": "Colors",
    "url": "https://kigen.design/color",
    "size": "kigen.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Kigen Color",
    "accent": "#F43F5E"
  },
  {
    "name": "Super Color Palette",
    "type": "Colors",
    "url": "https://supercolorpalette.com/",
    "size": "supercolorpalette.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Super Color Palette",
    "accent": "#F43F5E"
  },
  {
    "name": "Coolors.co",
    "type": "Colors",
    "url": "https://coolors.co/896978-839791-aac0af-ffd4ca-efd5c3",
    "size": "coolors.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Coolors.co",
    "accent": "#F43F5E"
  },
  {
    "name": "Colors.tools",
    "type": "Colors",
    "url": "https://www.colors.tools/",
    "size": "colors.tools",
    "deletedAt": "",
    "note": "",
    "brandName": "Colors.tools",
    "accent": "#F43F5E"
  },
  {
    "name": "UI Colors",
    "type": "Colors",
    "url": "https://uicolors.app/generate/68fff0",
    "size": "uicolors.app",
    "deletedAt": "",
    "note": "",
    "brandName": "UI Colors",
    "accent": "#F43F5E"
  },
  {
    "name": "Realtime Colors",
    "type": "Colors",
    "url": "https://www.realtimecolors.com/?colors=050316-fbfbfe-2f27ce-dddbff-443dff&fonts=Inter-Inter",
    "size": "realtimecolors.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Realtime Colors",
    "accent": "#F43F5E"
  },
  {
    "name": "Happy Hues",
    "type": "Colors",
    "url": "https://www.happyhues.co/palettes/15",
    "size": "happyhues.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Happy Hues",
    "accent": "#F43F5E"
  },
  {
    "name": "CopyPalette",
    "type": "Colors",
    "url": "https://copypalette.app/",
    "size": "copypalette.app",
    "deletedAt": "",
    "note": "",
    "brandName": "CopyPalette",
    "accent": "#F43F5E"
  },
  {
    "name": "ColorBox",
    "type": "Colors",
    "url": "https://colorbox.io/?c0=%26p%24s%24%3D11%26p%24h%24st%24%3D14%26p%24h%24e%24%3D18%26p%24h%24c%24%3Deqo%26p%24sa%24st%24%3D0.07%26p%24sa%24e%24%3D0.76%26p%24sa%24r%24%3D1%26p%24sa%24c%24%3Deqo%26p%24b%24st%24%3D1%26p%24b%24e%24%3D0.07%26p%24b%24c%24%3Dl%26o%24n%24%3DNew+Color%26o%24ro%24%3Dcw%26o%24pi%24%3Dt%26o%24ms%24%3D0",
    "size": "colorbox.io",
    "deletedAt": "",
    "note": "",
    "brandName": "ColorBox",
    "accent": "#F43F5E"
  },
  {
    "name": "Radix UI Colors",
    "type": "Colors",
    "url": "https://www.radix-ui.com/colors/custom",
    "size": "radix-ui.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Radix UI Colors",
    "accent": "#F43F5E"
  },
  {
    "name": "Color Hunt",
    "type": "Colors",
    "url": "https://colorhunt.co/",
    "size": "colorhunt.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Color Hunt",
    "accent": "#F43F5E"
  },
  {
    "name": "Khroma",
    "type": "Colors",
    "url": "https://www.khroma.co/train",
    "size": "khroma.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Khroma",
    "accent": "#F43F5E"
  },
  {
    "name": "Gradient by ShapeFactory",
    "type": "Colors",
    "url": "https://gradient.shapefactory.co/",
    "size": "gradient.shapefactory.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Gradient by ShapeFactory",
    "accent": "#F43F5E"
  },
  {
    "name": "Muzli Colors",
    "type": "Colors",
    "url": "https://colors.muz.li/",
    "size": "colors.muz.li",
    "deletedAt": "",
    "note": "",
    "brandName": "Muzli Colors",
    "accent": "#F43F5E"
  },
  {
    "name": "Pigment by ShapeFactory",
    "type": "Colors",
    "url": "https://pigment.shapefactory.co/",
    "size": "pigment.shapefactory.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Pigment by ShapeFactory",
    "accent": "#F43F5E"
  },
  {
    "name": "Untitled UI Colors",
    "type": "Colors",
    "url": "https://www.colorsandfonts.com/color-systems/untitledui-color-system/",
    "size": "colorsandfonts.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Untitled UI Colors",
    "accent": "#F43F5E"
  },
  {
    "name": "fffuel.co",
    "type": "Colors",
    "url": "https://www.fffuel.co/pppalette/",
    "size": "fffuel.co",
    "deletedAt": "",
    "note": "",
    "brandName": "fffuel.co",
    "accent": "#F43F5E"
  },
  {
    "name": "PhotoGradient",
    "type": "Colors",
    "url": "https://photogradient.com/",
    "size": "photogradient.com",
    "deletedAt": "",
    "note": "",
    "brandName": "PhotoGradient",
    "accent": "#F43F5E"
  },
  {
    "name": "ColorSpace",
    "type": "Colors",
    "url": "https://mycolor.space/",
    "size": "mycolor.space",
    "deletedAt": "",
    "note": "",
    "brandName": "ColorSpace",
    "accent": "#F43F5E"
  },
  {
    "name": "Flat UI Colors",
    "type": "Colors",
    "url": "https://flatuicolors.com/",
    "size": "flatuicolors.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Flat UI Colors",
    "accent": "#F43F5E"
  },
  {
    "name": "Dopely Colors",
    "type": "Colors",
    "url": "https://colors.dopely.top/",
    "size": "colors.dopely.top",
    "deletedAt": "",
    "note": "",
    "brandName": "Dopely Colors",
    "accent": "#F43F5E"
  },
  {
    "name": "Paletton",
    "type": "Colors",
    "url": "https://paletton.com/",
    "size": "paletton.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Paletton",
    "accent": "#F43F5E"
  },
  {
    "name": "ShaderGradient",
    "type": "Colors",
    "url": "https://www.shadergradient.co/",
    "size": "shadergradient.co",
    "deletedAt": "",
    "note": "",
    "brandName": "ShaderGradient",
    "accent": "#F43F5E"
  },
  {
    "name": "Shutterstock Compressor",
    "type": "Photo Assets",
    "url": "https://www.shutterstock.com/image-compressor",
    "size": "shutterstock.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Shutterstock Compressor",
    "accent": "#10B981"
  },
  {
    "name": "Pexels",
    "type": "Photo Assets",
    "url": "https://www.pexels.com/",
    "size": "pexels.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Pexels",
    "accent": "#10B981"
  },
  {
    "name": "Unsplash",
    "type": "Photo Assets",
    "url": "https://unsplash.com/",
    "size": "unsplash.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Unsplash",
    "accent": "#10B981"
  },
  {
    "name": "Cosmos",
    "type": "Photo Assets",
    "url": "https://www.cosmos.so/home",
    "size": "cosmos.so",
    "deletedAt": "",
    "note": "",
    "brandName": "Cosmos",
    "accent": "#10B981"
  },
  {
    "name": "Lummi AI",
    "type": "Photo Assets",
    "url": "https://www.lummi.ai/",
    "size": "lummi.ai",
    "deletedAt": "",
    "note": "",
    "brandName": "Lummi AI",
    "accent": "#10B981"
  },
  {
    "name": "Typographic Posters",
    "type": "Photo Assets",
    "url": "https://www.typographicposters.com/",
    "size": "typographicposters.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Typographic Posters",
    "accent": "#10B981"
  },
  {
    "name": "Pinterest",
    "type": "Photo Assets",
    "url": "https://id.pinterest.com/",
    "size": "id.pinterest.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Pinterest",
    "accent": "#10B981"
  },
  {
    "name": "UI Faces",
    "type": "Photo Assets",
    "url": "https://uifaces.co/",
    "size": "uifaces.co",
    "deletedAt": "",
    "note": "",
    "brandName": "UI Faces",
    "accent": "#10B981"
  },
  {
    "name": "Getty Images",
    "type": "Photo Assets",
    "url": "https://www.gettyimages.com/",
    "size": "gettyimages.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Getty Images",
    "accent": "#10B981"
  },
  {
    "name": "Kaboompics",
    "type": "Photo Assets",
    "url": "https://kaboompics.com/",
    "size": "kaboompics.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Kaboompics",
    "accent": "#10B981"
  },
  {
    "name": "Burst",
    "type": "Photo Assets",
    "url": "https://www.shopify.com/stock-photos/wallpapers",
    "size": "shopify.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Burst",
    "accent": "#10B981"
  },
  {
    "name": "Pixabay",
    "type": "Photo Assets",
    "url": "https://pixabay.com/",
    "size": "pixabay.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Pixabay",
    "accent": "#10B981"
  },
  {
    "name": "Alpha Coders",
    "type": "Photo Assets",
    "url": "https://wall.alphacoders.com/big.php?i=1342304",
    "size": "wall.alphacoders.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Alpha Coders",
    "accent": "#10B981"
  },
  {
    "name": "Freepik",
    "type": "Photo Assets",
    "url": "https://www.freepik.com/photos#from_element=home_verticals",
    "size": "freepik.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Freepik",
    "accent": "#10B981"
  },
  {
    "name": "HD Stock Images",
    "type": "Photo Assets",
    "url": "https://hdstockimages.com/premium-templates/template-category/free-stock-photos/",
    "size": "hdstockimages.com",
    "deletedAt": "",
    "note": "",
    "brandName": "HD Stock Images",
    "accent": "#10B981"
  },
  {
    "name": "Gratisography",
    "type": "Photo Assets",
    "url": "https://gratisography.com/",
    "size": "gratisography.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Gratisography",
    "accent": "#10B981"
  },
  {
    "name": "Eyecandy",
    "type": "Photo Assets",
    "url": "https://eyecannndy.com/technique/silhouette",
    "size": "eyecannndy.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Eyecandy",
    "accent": "#10B981"
  },
  {
    "name": "Stockvault",
    "type": "Photo Assets",
    "url": "https://www.stockvault.net/",
    "size": "stockvault.net",
    "deletedAt": "",
    "note": "",
    "brandName": "Stockvault",
    "accent": "#10B981"
  },
  {
    "name": "PNGEgg",
    "type": "Photo Assets",
    "url": "https://www.pngegg.com/",
    "size": "pngegg.com",
    "deletedAt": "",
    "note": "",
    "brandName": "PNGEgg",
    "accent": "#10B981"
  },
  {
    "name": "KindPNG",
    "type": "Photo Assets",
    "url": "https://www.kindpng.com/",
    "size": "kindpng.com",
    "deletedAt": "",
    "note": "",
    "brandName": "KindPNG",
    "accent": "#10B981"
  },
  {
    "name": "PikPNG",
    "type": "Photo Assets",
    "url": "https://www.pikpng.com/",
    "size": "pikpng.com",
    "deletedAt": "",
    "note": "",
    "brandName": "PikPNG",
    "accent": "#10B981"
  },
  {
    "name": "Pngtree",
    "type": "Photo Assets",
    "url": "https://pngtree.com/",
    "size": "pngtree.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Pngtree",
    "accent": "#10B981"
  },
  {
    "name": "TopPNG",
    "type": "Photo Assets",
    "url": "https://toppng.com/",
    "size": "toppng.com",
    "deletedAt": "",
    "note": "",
    "brandName": "TopPNG",
    "accent": "#10B981"
  },
  {
    "name": "Thiings.co",
    "type": "Icons",
    "url": "https://www.thiings.co/things",
    "size": "thiings.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Thiings.co",
    "accent": "#F59E0B"
  },
  {
    "name": "React Icons",
    "type": "Icons",
    "url": "https://react-icons.github.io/react-icons/",
    "size": "react-icons.github.io",
    "deletedAt": "",
    "note": "",
    "brandName": "React Icons",
    "accent": "#F59E0B"
  },
  {
    "name": "Icoon.co",
    "type": "Icons",
    "url": "https://www.icoon.co/freebies",
    "size": "icoon.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Icoon.co",
    "accent": "#F59E0B"
  },
  {
    "name": "Simple Icons",
    "type": "Icons",
    "url": "https://simpleicons.org/",
    "size": "simpleicons.org",
    "deletedAt": "",
    "note": "",
    "brandName": "Simple Icons",
    "accent": "#F59E0B"
  },
  {
    "name": "Icones.js",
    "type": "Icons",
    "url": "https://icones.js.org/",
    "size": "icones.js.org",
    "deletedAt": "",
    "note": "",
    "brandName": "Icones.js",
    "accent": "#F59E0B"
  },
  {
    "name": "Glow UI",
    "type": "Icons",
    "url": "https://www.glowui.com/icons",
    "size": "glowui.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Glow UI",
    "accent": "#F59E0B"
  },
  {
    "name": "Icons.download",
    "type": "Icons",
    "url": "https://icons.download/",
    "size": "icons.download",
    "deletedAt": "",
    "note": "",
    "brandName": "Icons.download",
    "accent": "#F59E0B"
  },
  {
    "name": "Flowbase",
    "type": "Icons",
    "url": "https://www.flowbase.co/icons",
    "size": "flowbase.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Flowbase",
    "accent": "#F59E0B"
  },
  {
    "name": "Iconic",
    "type": "Icons",
    "url": "https://iconic.app/c/availability/free/",
    "size": "iconic.app",
    "deletedAt": "",
    "note": "",
    "brandName": "Iconic",
    "accent": "#F59E0B"
  },
  {
    "name": "Phosphor Icons",
    "type": "Icons",
    "url": "https://phosphoricons.com/",
    "size": "phosphoricons.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Phosphor Icons",
    "accent": "#F59E0B"
  },
  {
    "name": "Google Material Icons",
    "type": "Icons",
    "url": "https://fonts.google.com/icons?icon.size=24&icon.color=%23e3e3e3",
    "size": "fonts.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Google Material Icons",
    "accent": "#F59E0B"
  },
  {
    "name": "Feather",
    "type": "Icons",
    "url": "https://feathericons.com/",
    "size": "feathericons.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Feather",
    "accent": "#F59E0B"
  },
  {
    "name": "Heroicons",
    "type": "Icons",
    "url": "https://heroicons.com/",
    "size": "heroicons.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Heroicons",
    "accent": "#F59E0B"
  },
  {
    "name": "Iconbuddy",
    "type": "Icons",
    "url": "https://iconbuddy.com/",
    "size": "iconbuddy.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Iconbuddy",
    "accent": "#F59E0B"
  },
  {
    "name": "Iconsax",
    "type": "Icons",
    "url": "https://app.iconsax.io/",
    "size": "app.iconsax.io",
    "deletedAt": "",
    "note": "",
    "brandName": "Iconsax",
    "accent": "#F59E0B"
  },
  {
    "name": "Icons8",
    "type": "Icons",
    "url": "https://icons8.com/icons/ios-glyphs",
    "size": "icons8.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Icons8",
    "accent": "#F59E0B"
  },
  {
    "name": "Flowbite",
    "type": "Icons",
    "url": "https://flowbite.com/icons/",
    "size": "flowbite.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Flowbite",
    "accent": "#F59E0B"
  },
  {
    "name": "Iconly",
    "type": "Icons",
    "url": "https://web.iconly.pro/?keyword=arrow",
    "size": "web.iconly.pro",
    "deletedAt": "",
    "note": "",
    "brandName": "Iconly",
    "accent": "#F59E0B"
  },
  {
    "name": "Circum Icons",
    "type": "Icons",
    "url": "https://circumicons.com/icons",
    "size": "circumicons.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Circum Icons",
    "accent": "#F59E0B"
  },
  {
    "name": "Mingcute",
    "type": "Icons",
    "url": "https://www.mingcute.com/",
    "size": "mingcute.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Mingcute",
    "accent": "#F59E0B"
  },
  {
    "name": "Streamline",
    "type": "Icons",
    "url": "https://www.streamlinehq.com/",
    "size": "streamlinehq.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Streamline",
    "accent": "#F59E0B"
  },
  {
    "name": "Tabler Icons",
    "type": "Icons",
    "url": "https://tablericons.com/",
    "size": "tablericons.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Tabler Icons",
    "accent": "#F59E0B"
  },
  {
    "name": "IconScout",
    "type": "Icons",
    "url": "https://iconscout.com/",
    "size": "iconscout.com",
    "deletedAt": "",
    "note": "",
    "brandName": "IconScout",
    "accent": "#F59E0B"
  },
  {
    "name": "Flaticon",
    "type": "Icons",
    "url": "https://www.flaticon.com/packs?order_by=4",
    "size": "flaticon.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Flaticon",
    "accent": "#F59E0B"
  },
  {
    "name": "Pqoqubbw",
    "type": "Icons",
    "url": "https://icons.pqoqubbw.dev/",
    "size": "icons.pqoqubbw.dev",
    "deletedAt": "",
    "note": "",
    "brandName": "Pqoqubbw",
    "accent": "#F59E0B"
  },
  {
    "name": "Supercons",
    "type": "Icons",
    "url": "https://supercons.vercel.app/",
    "size": "supercons.vercel.app",
    "deletedAt": "",
    "note": "",
    "brandName": "Supercons",
    "accent": "#F59E0B"
  },
  {
    "name": "3D Icons",
    "type": "Icons",
    "url": "https://3dicons.co/",
    "size": "3dicons.co",
    "deletedAt": "",
    "note": "",
    "brandName": "3D Icons",
    "accent": "#F59E0B"
  },
  {
    "name": "iOS Icon Gallery",
    "type": "Icons",
    "url": "https://www.iosicongallery.com/",
    "size": "iosicongallery.com",
    "deletedAt": "",
    "note": "",
    "brandName": "iOS Icon Gallery",
    "accent": "#F59E0B"
  },
  {
    "name": "Apple Emoji",
    "type": "Icons",
    "url": "https://emojipedia.org/apple",
    "size": "emojipedia.org",
    "deletedAt": "",
    "note": "",
    "brandName": "Apple Emoji",
    "accent": "#F59E0B"
  },
  {
    "name": "Spectrum",
    "type": "Illustration",
    "url": "https://spectrums.framer.website/",
    "size": "spectrums.framer.website",
    "deletedAt": "",
    "note": "",
    "brandName": "Spectrum",
    "accent": "#14B8A6"
  },
  {
    "name": "SVG Doodles",
    "type": "Illustration",
    "url": "https://svgdoodles.com/",
    "size": "svgdoodles.com",
    "deletedAt": "",
    "note": "",
    "brandName": "SVG Doodles",
    "accent": "#14B8A6"
  },
  {
    "name": "Acubens Design",
    "type": "Illustration",
    "url": "https://acubensdesign.gumroad.com/",
    "size": "acubensdesign.gumroad.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Acubens Design",
    "accent": "#14B8A6"
  },
  {
    "name": "Undraw",
    "type": "Illustration",
    "url": "https://undraw.co/illustrations",
    "size": "undraw.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Undraw",
    "accent": "#14B8A6"
  },
  {
    "name": "Blush.design",
    "type": "Illustration",
    "url": "https://blush.design/",
    "size": "blush.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Blush.design",
    "accent": "#14B8A6"
  },
  {
    "name": "Opendoodles",
    "type": "Illustration",
    "url": "https://www.opendoodles.com/",
    "size": "opendoodles.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Opendoodles",
    "accent": "#14B8A6"
  },
  {
    "name": "UI Store Illustrations",
    "type": "Illustration",
    "url": "https://www.uistore.design/categories/illustrations/",
    "size": "uistore.design",
    "deletedAt": "",
    "note": "",
    "brandName": "UI Store Illustrations",
    "accent": "#14B8A6"
  },
  {
    "name": "Get Illustra",
    "type": "Illustration",
    "url": "https://getillustra.com/",
    "size": "getillustra.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Get Illustra",
    "accent": "#14B8A6"
  },
  {
    "name": "Shapeoholic",
    "type": "Illustration",
    "url": "https://shapeoholic.live/",
    "size": "shapeoholic.live",
    "deletedAt": "",
    "note": "",
    "brandName": "Shapeoholic",
    "accent": "#14B8A6"
  },
  {
    "name": "Mobbin",
    "type": "App Inspiration",
    "url": "https://mobbin.com/discover/apps/ios/latest",
    "size": "mobbin.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Mobbin",
    "accent": "#0EA5E9"
  },
  {
    "name": "Chamjo",
    "type": "App Inspiration",
    "url": "https://chamjo.design/",
    "size": "chamjo.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Chamjo",
    "accent": "#0EA5E9"
  },
  {
    "name": "Appshots",
    "type": "App Inspiration",
    "url": "https://appshots.design/explore?platform=ios&type=apps",
    "size": "appshots.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Appshots",
    "accent": "#0EA5E9"
  },
  {
    "name": "Scrnshts",
    "type": "App Inspiration",
    "url": "https://scrnshts.club/",
    "size": "scrnshts.club",
    "deletedAt": "",
    "note": "",
    "brandName": "Scrnshts",
    "accent": "#0EA5E9"
  },
  {
    "name": "Shoot Design",
    "type": "App Inspiration",
    "url": "https://www.shoot.design/",
    "size": "shoot.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Shoot Design",
    "accent": "#0EA5E9"
  },
  {
    "name": "The App Fuel",
    "type": "App Inspiration",
    "url": "https://www.theappfuel.com/",
    "size": "theappfuel.com",
    "deletedAt": "",
    "note": "",
    "brandName": "The App Fuel",
    "accent": "#0EA5E9"
  },
  {
    "name": "Pushkeen AI",
    "type": "App Inspiration",
    "url": "https://pushkeen.ai/",
    "size": "pushkeen.ai",
    "deletedAt": "",
    "note": "",
    "brandName": "Pushkeen AI",
    "accent": "#0EA5E9"
  },
  {
    "name": "Really Good Emails",
    "type": "App Inspiration",
    "url": "https://reallygoodemails.com/",
    "size": "reallygoodemails.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Really Good Emails",
    "accent": "#0EA5E9"
  },
  {
    "name": "Steep",
    "type": "App Inspiration",
    "url": "https://www.steep.design/",
    "size": "steep.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Steep",
    "accent": "#0EA5E9"
  },
  {
    "name": "Photopea Tools",
    "type": "Mockup",
    "url": "https://www.photopea.com/",
    "size": "photopea.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Photopea Tools",
    "accent": "#64748B"
  },
  {
    "name": "Wannathis",
    "type": "Mockup",
    "url": "https://wannathis.one/freebies",
    "size": "wannathis.one",
    "deletedAt": "",
    "note": "",
    "brandName": "Wannathis",
    "accent": "#64748B"
  },
  {
    "name": "LS Graphics",
    "type": "Mockup",
    "url": "https://www.ls.graphics/free-mockups",
    "size": "ls.graphics",
    "deletedAt": "",
    "note": "",
    "brandName": "LS Graphics",
    "accent": "#64748B"
  },
  {
    "name": "Bendito",
    "type": "Mockup",
    "url": "https://benditomockup.com/shop/?yith_wcan=1&product_cat=freebies",
    "size": "benditomockup.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Bendito",
    "accent": "#64748B"
  },
  {
    "name": "Pixelbuddha",
    "type": "Mockup",
    "url": "https://pixelbuddha.net/",
    "size": "pixelbuddha.net",
    "deletedAt": "",
    "note": "",
    "brandName": "Pixelbuddha",
    "accent": "#64748B"
  },
  {
    "name": "Creatoom",
    "type": "Mockup",
    "url": "https://creatoom.com/product-category/items/?products_group&max_price=0",
    "size": "creatoom.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Creatoom",
    "accent": "#64748B"
  },
  {
    "name": "Mockups Digital",
    "type": "Mockup",
    "url": "https://mockups.digital/",
    "size": "mockups.digital",
    "deletedAt": "",
    "note": "",
    "brandName": "Mockups Digital",
    "accent": "#64748B"
  },
  {
    "name": "Yellow Images",
    "type": "Mockup",
    "url": "https://yellowimages.com/mockups/category/free-mockups",
    "size": "yellowimages.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Yellow Images",
    "accent": "#64748B"
  },
  {
    "name": "Unblast.com",
    "type": "Mockup",
    "url": "https://unblast.com/",
    "size": "unblast.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Unblast.com",
    "accent": "#64748B"
  },
  {
    "name": "Craftwork",
    "type": "Mockup",
    "url": "https://craftwork.design/catalog/mockups?filterByPrice=paid_free&sort=recent",
    "size": "craftwork.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Craftwork",
    "accent": "#64748B"
  },
  {
    "name": "Flyerwrk",
    "type": "Mockup",
    "url": "https://www.flyerwrk.com/id-id/collections/freebies",
    "size": "flyerwrk.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Flyerwrk",
    "accent": "#64748B"
  },
  {
    "name": "Paliotta",
    "type": "Mockup",
    "url": "https://paliotta.gumroad.com/",
    "size": "paliotta.gumroad.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Paliotta",
    "accent": "#64748B"
  },
  {
    "name": "Sarteaga",
    "type": "Mockup",
    "url": "https://saarteaga.gumroad.com/",
    "size": "saarteaga.gumroad.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Sarteaga",
    "accent": "#64748B"
  },
  {
    "name": "Minimal Mockups",
    "type": "Mockup",
    "url": "https://www.minimalmockups.com/smartphone/",
    "size": "minimalmockups.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Minimal Mockups",
    "accent": "#64748B"
  },
  {
    "name": "Pixeden",
    "type": "Mockup",
    "url": "https://www.pixeden.com/free",
    "size": "pixeden.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Pixeden",
    "accent": "#64748B"
  },
  {
    "name": "Mr.Mockup",
    "type": "Mockup",
    "url": "https://mrmockup.com/free-mockups/",
    "size": "mrmockup.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Mr.Mockup",
    "accent": "#64748B"
  },
  {
    "name": "Mockupnest",
    "type": "Mockup",
    "url": "https://mockupnest.com/",
    "size": "mockupnest.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Mockupnest",
    "accent": "#64748B"
  },
  {
    "name": "Resource Boy",
    "type": "Mockup",
    "url": "https://resourceboy.com/",
    "size": "resourceboy.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Resource Boy",
    "accent": "#64748B"
  },
  {
    "name": "Good Mockups",
    "type": "Mockup",
    "url": "https://goodmockups.com/",
    "size": "goodmockups.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Good Mockups",
    "accent": "#64748B"
  },
  {
    "name": "Mockups-Design",
    "type": "Mockup",
    "url": "https://mockups-design.com/",
    "size": "mockups-design.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Mockups-Design",
    "accent": "#64748B"
  },
  {
    "name": "Pixel Surplus",
    "type": "Mockup",
    "url": "https://pixelsurplus.com/collections/free-mockups",
    "size": "pixelsurplus.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Pixel Surplus",
    "accent": "#64748B"
  },
  {
    "name": "PSD Repo",
    "type": "Mockup",
    "url": "https://psdrepo.com/",
    "size": "psdrepo.com",
    "deletedAt": "",
    "note": "",
    "brandName": "PSD Repo",
    "accent": "#64748B"
  },
  {
    "name": "DesignBolts",
    "type": "Mockup",
    "url": "https://www.designbolts.com/category/mockup-psd/",
    "size": "designbolts.com",
    "deletedAt": "",
    "note": "",
    "brandName": "DesignBolts",
    "accent": "#64748B"
  },
  {
    "name": "GraphicBurger",
    "type": "Mockup",
    "url": "https://graphicburger.com/",
    "size": "graphicburger.com",
    "deletedAt": "",
    "note": "",
    "brandName": "GraphicBurger",
    "accent": "#64748B"
  },
  {
    "name": "Brandfetch",
    "type": "Logo/Brand",
    "url": "https://brandfetch.com/",
    "size": "brandfetch.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Brandfetch",
    "accent": "#EF4444"
  },
  {
    "name": "Logo System",
    "type": "Logo/Brand",
    "url": "https://logosystem.co/",
    "size": "logosystem.co",
    "deletedAt": "",
    "note": "",
    "brandName": "Logo System",
    "accent": "#EF4444"
  },
  {
    "name": "Logggos",
    "type": "Logo/Brand",
    "url": "https://www.logggos.club/browse",
    "size": "logggos.club",
    "deletedAt": "",
    "note": "",
    "brandName": "Logggos",
    "accent": "#EF4444"
  },
  {
    "name": "SVGL",
    "type": "Logo/Brand",
    "url": "https://svgl.app/",
    "size": "svgl.app",
    "deletedAt": "",
    "note": "",
    "brandName": "SVGL",
    "accent": "#EF4444"
  },
  {
    "name": "Branding Website",
    "type": "Logo/Brand",
    "url": "https://www.brandingwebsite.com/",
    "size": "brandingwebsite.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Branding Website",
    "accent": "#EF4444"
  },
  {
    "name": "Billion Dollar Pitch Decks",
    "type": "Logo/Brand",
    "url": "https://www.billiondollarpitchdecks.com/deck/yuga-labs",
    "size": "billiondollarpitchdecks.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Billion Dollar Pitch Decks",
    "accent": "#EF4444"
  },
  {
    "name": "Logoipsum",
    "type": "Logo/Brand",
    "url": "https://logoipsum.com/",
    "size": "logoipsum.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Logoipsum",
    "accent": "#EF4444"
  },
  {
    "name": "Logobook",
    "type": "Logo/Brand",
    "url": "https://logobook.com/",
    "size": "logobook.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Logobook",
    "accent": "#EF4444"
  },
  {
    "name": "Visual Journal",
    "type": "Logo/Brand",
    "url": "https://visualjournal.it/",
    "size": "visualjournal.it",
    "deletedAt": "",
    "note": "",
    "brandName": "Visual Journal",
    "accent": "#EF4444"
  },
  {
    "name": "Godly",
    "type": "Interaction",
    "url": "https://godly.website/",
    "size": "godly.website",
    "deletedAt": "",
    "note": "",
    "brandName": "Godly",
    "accent": "#7C3AED"
  },
  {
    "name": "60fps Design",
    "type": "Interaction",
    "url": "https://60fps.design/",
    "size": "60fps.design",
    "deletedAt": "",
    "note": "",
    "brandName": "60fps Design",
    "accent": "#7C3AED"
  },
  {
    "name": "Design Spells",
    "type": "Interaction",
    "url": "https://www.designspells.com/",
    "size": "designspells.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Design Spells",
    "accent": "#7C3AED"
  },
  {
    "name": "Brands in Motion",
    "type": "Interaction",
    "url": "https://www.brandsinmotion.xyz/",
    "size": "brandsinmotion.xyz",
    "deletedAt": "",
    "note": "",
    "brandName": "Brands in Motion",
    "accent": "#7C3AED"
  },
  {
    "name": "Landing.love",
    "type": "Interaction",
    "url": "https://www.landing.love/",
    "size": "landing.love",
    "deletedAt": "",
    "note": "",
    "brandName": "Landing.love",
    "accent": "#7C3AED"
  },
  {
    "name": "Web Interactions",
    "type": "Interaction",
    "url": "https://www.webinteractions.gallery/",
    "size": "webinteractions.gallery",
    "deletedAt": "",
    "note": "",
    "brandName": "Web Interactions",
    "accent": "#7C3AED"
  },
  {
    "name": "UI Bits",
    "type": "Interaction",
    "url": "https://uibits.co/",
    "size": "uibits.co",
    "deletedAt": "",
    "note": "",
    "brandName": "UI Bits",
    "accent": "#7C3AED"
  },
  {
    "name": "App Motion Design",
    "type": "Interaction",
    "url": "https://appmotion.design/",
    "size": "appmotion.design",
    "deletedAt": "",
    "note": "",
    "brandName": "App Motion Design",
    "accent": "#7C3AED"
  },
  {
    "name": "Recent Design",
    "type": "Interaction",
    "url": "https://recent.design/",
    "size": "recent.design",
    "deletedAt": "",
    "note": "",
    "brandName": "Recent Design",
    "accent": "#7C3AED"
  },
  {
    "name": "Relume",
    "type": "AI",
    "url": "https://www.relume.io/",
    "size": "relume.io",
    "deletedAt": "",
    "note": "",
    "brandName": "Relume",
    "accent": "#2563EB"
  },
  {
    "name": "GitMind",
    "type": "AI",
    "url": "https://gitmind.com/app/recents",
    "size": "gitmind.com",
    "deletedAt": "",
    "note": "",
    "brandName": "GitMind",
    "accent": "#2563EB"
  },
  {
    "name": "Google Stitch",
    "type": "AI",
    "url": "https://stitch.withgoogle.com/",
    "size": "stitch.withgoogle.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Google Stitch",
    "accent": "#2563EB"
  },
  {
    "name": "Kittl",
    "type": "AI",
    "url": "https://www.kittl.com/",
    "size": "kittl.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Kittl",
    "accent": "#2563EB"
  },
  {
    "name": "UX Pilot",
    "type": "AI",
    "url": "https://uxpilot.ai/a",
    "size": "uxpilot.ai",
    "deletedAt": "",
    "note": "",
    "brandName": "UX Pilot",
    "accent": "#2563EB"
  },
  {
    "name": "Ideogram",
    "type": "AI",
    "url": "https://ideogram.ai/t/explore",
    "size": "ideogram.ai",
    "deletedAt": "",
    "note": "",
    "brandName": "Ideogram",
    "accent": "#2563EB"
  },
  {
    "name": "Midjourney",
    "type": "AI",
    "url": "https://www.midjourney.com/explore?tab=top_month",
    "size": "midjourney.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Midjourney",
    "accent": "#2563EB"
  },
  {
    "name": "VanceAI",
    "type": "AI",
    "url": "https://vanceai.com/",
    "size": "vanceai.com",
    "deletedAt": "",
    "note": "",
    "brandName": "VanceAI",
    "accent": "#2563EB"
  },
  {
    "name": "Let's Enhance",
    "type": "AI",
    "url": "https://letsenhance.io/id",
    "size": "letsenhance.io",
    "deletedAt": "",
    "note": "",
    "brandName": "Let's Enhance",
    "accent": "#2563EB"
  },
  {
    "name": "Image Downloader",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/agionbommeaifngbhincahgmoflcikhm",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Image Downloader",
    "accent": "#059669"
  },
  {
    "name": "Save Image as Type",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/gabfmnliflodkdafenbcpjdlppllnemd",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Save Image as Type",
    "accent": "#059669"
  },
  {
    "name": "Get Color Palette",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/idhdojnaebbnjblpgcaneodoihmjpdmo",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Get Color Palette",
    "accent": "#059669"
  },
  {
    "name": "GoFullPage",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/fdpohaocaechififmbbbbbknoalclacl",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "GoFullPage",
    "accent": "#059669"
  },
  {
    "name": "Font Tester",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/deachoodakeofjlfikfkohihnpcgiaim",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Font Tester",
    "accent": "#059669"
  },
  {
    "name": "WhatFont",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/jabopobgcpjmedljpbcaablpmlmfcogm",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "WhatFont",
    "accent": "#059669"
  },
  {
    "name": "WhatTheFont",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/abefllafeffhoiadldggcalfgbofohfa",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "WhatTheFont",
    "accent": "#059669"
  },
  {
    "name": "SVG Gobbler",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/mpbmflcodadhgafbbakjeahpandgcbch",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "SVG Gobbler",
    "accent": "#059669"
  },
  {
    "name": "Lighthouse",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/blipmdconlkpinefehnmjammfjpmpbjk",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Lighthouse",
    "accent": "#059669"
  },
  {
    "name": "Wappalyzer",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/gppongmhjkpfnbhagpmjfkannfbllamg",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Wappalyzer",
    "accent": "#059669"
  },
  {
    "name": "Mobile Simulator",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/ckejmhbmlajgoklhgbapkiccekfoccmk",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Mobile Simulator",
    "accent": "#059669"
  },
  {
    "name": "CSS Peeper",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/mbnbehikldjhnfehhnaidhjhoofhpehk",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "CSS Peeper",
    "accent": "#059669"
  },
  {
    "name": "CSS Viewer",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/plnialnlnbaodbmoedcppffmgfmmghbj",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "CSS Viewer",
    "accent": "#059669"
  },
  {
    "name": "Page Ruler",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/jcbmcnpepaddcedmjdcmhbekjhbfnlff",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Page Ruler",
    "accent": "#059669"
  },
  {
    "name": "Dark Reader",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/eimadpbcbfnmbkopoojfekhnkhdbieeh",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Dark Reader",
    "accent": "#059669"
  },
  {
    "name": "Muzli Inspiration",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/glcipcfhmopcgidicgdociohdoicpdfc",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Muzli Inspiration",
    "accent": "#059669"
  },
  {
    "name": "Blackbox AI",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/mcgbeeipkmelnpldkobichboakdfaeon",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "Blackbox AI",
    "accent": "#059669"
  },
  {
    "name": "AI Detector",
    "type": "Extension",
    "url": "https://chromewebstore.google.com/detail/ejlhmbdnjjlifeeelpnlkkechnmojnhg",
    "size": "chromewebstore.google.com",
    "deletedAt": "",
    "note": "",
    "brandName": "AI Detector",
    "accent": "#059669"
  }
];
