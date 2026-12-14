import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  weight: "400 800",
  variable: "--font-inter",
  display: "swap",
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
  title: "Dede Fernanda — Portfolio",
  description:
    "Official portfolio of Dede Fernanda (ddfrnnd) — UI/UX Designer & Flutter Developer crafting intuitive mobile apps, design systems, and web products.",
  keywords: [
    "Dede Fernanda",
    "ddfrnnd",
    "Dede Fernanda Portfolio",
    "UI/UX Designer",
    "Flutter Developer",
    "Product Designer Indonesia",
  ],
  authors: [{ name: "Dede Fernanda", url: "https://ddfrnnd.cv" }],
  creator: "Dede Fernanda",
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
    title: "Dede Fernanda — Portfolio",
    description:
      "Official portfolio of Dede Fernanda (ddfrnnd) — UI/UX Designer & Flutter Developer crafting intuitive mobile apps, design systems, and web products.",
  },
  twitter: {
    card: "summary",
    title: "Dede Fernanda — Portfolio",
    description:
      "Official portfolio of Dede Fernanda (ddfrnnd) — UI/UX Designer & Flutter Developer.",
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
      </body>
    </html>
  );
}
