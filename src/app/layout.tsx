import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ViewTransitions } from "next-view-transitions";
import { CommandPaletteHost } from "@/components/layout/command-palette-host";
import { Cursor } from "@/components/layout/cursor";
import { Footer } from "@/components/layout/footer";
import { GridOverlay } from "@/components/layout/grid-overlay";
import { Header } from "@/components/layout/header";
import { Preloader } from "@/components/layout/preloader";
import { SkipLink } from "@/components/layout/skip-link";
import { Providers } from "@/components/providers/providers";
import { profile } from "@/content/profile";
import { jsonLdScript, personJsonLd } from "@/lib/seo";
import "@/styles/globals.css";

const display = localFont({
  src: "../assets/fonts/GeneralSans-Variable.woff2",
  variable: "--font-display-face",
  weight: "200 700",
  display: "swap",
  adjustFontFallback: "Arial",
});

const sans = localFont({
  src: "../assets/fonts/Geist-Latin-Variable.woff2",
  variable: "--font-sans-face",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: "Arial",
});

const mono = localFont({
  src: "../assets/fonts/GeistMono-Latin-Variable.woff2",
  variable: "--font-mono-face",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

const serif = localFont({
  src: "../assets/fonts/InstrumentSerif-Italic.woff2",
  variable: "--font-serif-face",
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const title = `${profile.name}, ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.url }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.url,
    siteName: profile.name,
    title,
    description: profile.positioning,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.positioning,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  colorScheme: "dark light",
};

/** Runs before first paint. Flags JS (for progressive-enhancement styles) and
 *  decides whether to play the intro: desktop + fine pointer + no reduced
 *  motion + first visit this session. */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var ok=matchMedia('(min-width: 64rem) and (hover: hover) and (pointer: fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches;if(ok&&!sessionStorage.getItem('fg:intro')){d.setAttribute('data-intro','');sessionStorage.setItem('fg:intro','1');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        data-theme="dark"
        suppressHydrationWarning
        className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable}`}
      >
        <head>
          <script dangerouslySetInnerHTML={{ __html: bootScript }} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLdScript(personJsonLd()) }}
          />
        </head>
        <body id="top">
          <Providers>
            <SkipLink />
            <Preloader />
            <Header />
            <main id="content" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
            <Cursor />
            <GridOverlay />
            <CommandPaletteHost />
          </Providers>
        </body>
      </html>
    </ViewTransitions>
  );
}
