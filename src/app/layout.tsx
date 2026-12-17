import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  weight: "400 800",
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  weight: "400 600",
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ddfrnnd.cv"),
  alternates: {
    canonical: "/",
  },
  applicationName: "Dede Fernanda",
  title: {
    default: "Dede Fernanda — UI/UX Designer, Web & Android Developer",
    template: "%s | Dede Fernanda",
  },
  description:
    "Official portfolio of Dede Fernanda (ddfrnnd) — UI/UX Designer, Web & Android Developer in Indonesia crafting intuitive web products, mobile apps, and design systems.",
  keywords: [
    "Dede Fernanda",
    "ddfrnnd",
    "Dede Fernanda Portfolio",
    "Dede Fernanda UI/UX Designer",
    "Dede Fernanda Developer",
    "UI/UX Designer Indonesia",
    "Web & Android Developer",
    "Product Designer Indonesia",
  ],
  authors: [{ name: "Dede Fernanda", url: "https://ddfrnnd.cv" }],
  creator: "Dede Fernanda",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://ddfrnnd.cv",
    siteName: "Dede Fernanda",
    title: "Dede Fernanda — UI/UX Designer, Web & Android Developer",
    description:
      "Official portfolio of Dede Fernanda (ddfrnnd) — UI/UX Designer, Web & Android Developer in Indonesia crafting intuitive web products, mobile apps, and design systems.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dede Fernanda — UI/UX Designer · Web & Android Developer",
      },
      {
        url: "/img/profile-square.jpg",
        width: 800,
        height: 800,
        alt: "Dede Fernanda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dede Fernanda — UI/UX Designer, Web & Android Developer",
    description:
      "Official portfolio of Dede Fernanda (ddfrnnd) — UI/UX Designer, Web & Android Developer in Indonesia.",
    images: ["/og-image.png"],
  },
  other: {
    thumbnail: "https://ddfrnnd.cv/img/profile-square.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
