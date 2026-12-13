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
});

export const metadata: Metadata = {
  title: "Dede Fernanda — macOS Interactive Portfolio",
  description:
    "Interactive macOS-inspired portfolio of Dede Fernanda (ddfrnnd) — UI/UX Designer & Flutter Developer based in Brebes, Indonesia.",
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
      <body className="font-sans antialiased overflow-hidden select-none">
        {children}
      </body>
    </html>
  );
}
