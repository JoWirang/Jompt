import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CatHelper from "@/components/CatHelper";
import { LangProvider } from "@/components/Lang";
import StaleDeployGuard from "@/components/StaleDeployGuard";
import { STALE_BOOT_SCRIPT } from "@/lib/stale-deploy";
import { prdEnabled, specLive, specSoon } from "@/lib/prd/config";
import { money } from "@/lib/site";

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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: STALE_BOOT_SCRIPT }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} flex min-h-dvh flex-col bg-[#fafafa] font-sans text-[#171717] antialiased`}>
        <StaleDeployGuard />
        <LangProvider>
          <Header accounts={prdEnabled()} soon={specSoon()} />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
          <Footer />
          <CatHelper specEnabled={specLive()} specSoon={specSoon()} pack={{ tokens: money.tokens, price: money.idr }} />
        </LangProvider>
      </body>
    </html>
  );
}
