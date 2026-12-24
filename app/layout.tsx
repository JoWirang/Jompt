import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CatHelper from "@/components/CatHelper";
import { LangProvider } from "@/components/Lang";
import StaleDeployGuard from "@/components/StaleDeployGuard";
import { STALE_BOOT_SCRIPT } from "@/lib/stale-deploy";
import { buyOpen, discordPromo, prdEnabled, PRD_FREE_TOKENS, specLive, specSoon } from "@/lib/prd/config";
import { money } from "@/lib/site";
import { jsonLdText } from "@/lib/json-ld";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://jompt.my.id"),
  title: "Jompt — 1:1 Website Prompt Collection",
  description: "One prompt, one result. 1:1 website-replication prompts with live previews.",
  openGraph: {
    title: "Jompt — 1:1 Website Prompt Collection",
    description: "One prompt, one result. 1:1 website-replication prompts with live previews.",
    siteName: "Jompt",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  // No canonical here: every page would inherit it and call itself a copy of
  // the home page. Each indexable page sets its own (home: app/page.tsx).
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://jompt.my.id/#website",
      url: "https://jompt.my.id/",
      name: "Jompt",
      description: "Free open-source catalog of prompts that recreate award-winning websites.",
      inLanguage: ["en", "id"],
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: "https://jompt.my.id/templates?q={search_term_string}" },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://jompt.my.id/#org",
      name: "Jompt",
      url: "https://jompt.my.id/",
      logo: "https://jompt.my.id/icon.svg",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: STALE_BOOT_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(SITE_JSON_LD) }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} flex min-h-dvh flex-col bg-[#fafafa] font-sans text-[#171717] antialiased`}>
        <StaleDeployGuard />
        <LangProvider>
          <Header accounts={prdEnabled()} soon={specSoon()} />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
          <Footer />
          <CatHelper specEnabled={specLive()} specSoon={specSoon()} pack={{ tokens: money.tokens, price: money.idr, free: PRD_FREE_TOKENS, bonus: discordPromo(), buy: buyOpen() }} />
        </LangProvider>
      </body>
    </html>
  );
}
