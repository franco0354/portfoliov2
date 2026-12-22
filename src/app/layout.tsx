import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://francogregorio.com";

export const metadata: Metadata = {
  title: "Franco Gregorio — Full-Stack Web & Mobile Developer",
  description:
    "Portfolio of Franco Gregorio — Full-Stack Web & Mobile Developer building multi-tenant Next.js platforms, real-time React Native apps, and BigQuery/dbt analytics pipelines.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Franco Gregorio — Full-Stack Web & Mobile Developer",
    description:
      "Full-Stack Web & Mobile Developer shipping multi-tenant Next.js platforms, real-time React Native apps, and Fivetran/BigQuery/dbt analytics pipelines.",
    url: siteUrl,
    siteName: "Franco Gregorio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Franco Gregorio — Full-Stack Web & Mobile Developer",
    description:
      "Full-Stack Web & Mobile Developer shipping multi-tenant Next.js platforms, real-time React Native apps, and modern data pipelines.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-background font-sans text-foreground antialiased selection:bg-primary/15 selection:text-primary"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
