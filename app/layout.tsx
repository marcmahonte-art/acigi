import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { rootMetadata } from "@/lib/metadata";

// Polices embarquées : le build ne dépend pas de Google Fonts (fiabilité CI).
const manrope = localFont({
  src: "./fonts/manrope-latin-var.woff2",
  variable: "--font-manrope",
  weight: "600 800",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-var.woff2",
  variable: "--font-inter",
  weight: "400 600",
  display: "swap",
});

const robotoMono = localFont({
  src: "./fonts/roboto-mono-latin-var.woff2",
  variable: "--font-roboto-mono",
  weight: "400 500",
  display: "swap",
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${manrope.variable} ${inter.variable} ${robotoMono.variable}`}
    >
      <body className="min-h-screen">
        <a
          href="#contenu"
          className="sr-only z-[60] rounded-sm bg-yellow px-4 py-2 font-display text-sm font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
      </body>
    </html>
  );
}