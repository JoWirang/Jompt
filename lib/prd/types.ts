import type { PreviewSiteData, PromptRecord } from "@/lib/prompts";

export const PRD_FEATURES = [
  "Contact form",
  "Booking / appointments",
  "Online shop",
  "Blog / news",
  "Portfolio / gallery",
  "Pricing table",
  "Newsletter signup",
  "User accounts / login",
  "Multi-language",
  "WhatsApp chat button",
  "Maps / locations",
  "Testimonials / reviews",
  "Video / YouTube embed",
  "Social media links",
  "App download links",
  "Search",
  "Donations",
  "Event registration / tickets",
  "Property listings",
] as const;

export const PRD_PAGE_OPTIONS = [
  "Home",
  "About",
  "Services",
  "Products",
  "Portfolio",
  "Pricing",
  "Blog",
  "Contact",
  "FAQ",
  "Careers",
  "Menu",
  "Gallery",
  "Team",
  "Videos",
  "Events",
  "How to play",
  "Characters",
  "Community",
  "Updates",
  "Listings",
  "Donate",
  "Programs",
  "Schedule",
  "Tickets",
] as const;

// Indonesian names the owner may type for a standard page.
const PAGE_ALIASES: Record<string, (typeof PRD_PAGE_OPTIONS)[number]> = {
  beranda: "Home", tentang: "About", "tentang kami": "About", layanan: "Services", jasa: "Services", produk: "Products",
  portofolio: "Portfolio", harga: "Pricing", kontak: "Contact", "hubungi kami": "Contact", karier: "Careers", galeri: "Gallery",
  tim: "Team", video: "Videos", acara: "Events", "cara bermain": "How to play", karakter: "Characters", komunitas: "Community",
  "kabar terbaru": "Updates", "daftar properti": "Listings", donasi: "Donate", program: "Programs", jadwal: "Schedule", tiket: "Tickets",
};

// One page or several. "auto" lets the writer decide from the brief.
export const FORMATS = ["auto", "one-page", "multi-page"] as const;
export type SiteFormat = (typeof FORMATS)[number];

// The AI builder the Build prompt will be pasted into. It only changes the lines about the tech stack.
export const BUILDERS = [
  { id: "any", label: ["Any AI builder", "AI builder apa saja"], note: "Use Next.js, TypeScript and Tailwind CSS unless your tool has its own stack." },
  { id: "lovable", label: ["Lovable", "Lovable"], note: "Build it in Lovable (React, TypeScript, Tailwind CSS, shadcn/ui). Set up the design tokens first, then the pages." },
  { id: "v0", label: ["v0", "v0"], note: "Build it in v0 with the Next.js App Router, TypeScript, Tailwind CSS and shadcn/ui." },
  { id: "bolt", label: ["Bolt", "Bolt"], note: "Build it in Bolt with Vite, React, TypeScript and Tailwind CSS." },
  { id: "cursor", label: ["Cursor / Claude Code", "Cursor / Claude Code"], note: "Use Next.js, TypeScript and Tailwind CSS. Work page by page and make sure the project builds after each one." },
  { id: "html", label: ["Plain HTML", "HTML biasa"], note: "Use plain HTML, CSS and JavaScript: one .html file per page, no framework and no build step." },
] as const;
export type BuilderId = (typeof BUILDERS)[number]["id"];

export const MAX_PAGES = 10;
export const MAX_CUSTOM_FEATURES = 8;
export const PAGE_NAME_MAX = 30;
export const FEATURE_NAME_MAX = 80;
export const DESCRIPTION_MAX = 4000;

// A page or feature name the owner typed: one line, no Markdown or HTML characters, so it can sit in a heading.
export function cleanName(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  return v
    .replace(/[\u0000-\u001f\u007f<>{}[\]|`#*_\\"“”]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max)
    .trim();
}

// What the user tells us about their own site.
export interface PrdInput {
  templateSlug: string;
  businessName: string;
  description: string; // what the business does
  audience: string;
  goal: string; // main thing a visitor should do
  pages: string[];
  features: string[];
  colors: string; // free text, e.g. "navy and warm orange" or "keep the template's"
  tone: string; // e.g. "friendly", "premium"
  content: string; // notes on content they already have
  language: string; // site language
  extra: string;
  // Short real facts the owner gave in answer to the follow-up questions (keys are question ids, see subject.ts).
  facts?: Record<string, string>;
  format?: SiteFormat;
  builder?: BuilderId;
  // The owner chose the pages (or features) themselves: keep exactly these, never swap or drop one.
  ownPages?: boolean;
  ownFeatures?: boolean;
}

// `screenshot` is the full address of the picture of the real site, when the catalog has one.
export function templateInfo(r: PromptRecord, screenshot: string | null = null): PrdTemplateInfo {
  return {
    screenshot,
    slug: r.slug,
    title: r.title,
    category: r.category,
    siteType: r.siteType ?? null,
    style: r.style,
    palette: r.previewSite?.palette ?? null,
    sectionTypes: r.previewSite?.sections.map((s) => s.type) ?? [],
    prompt: r.prompt,
  };
}

export interface PrdTemplateInfo {
  slug: string;
  title: string;
  category: string;
  siteType: string | null;
  style: string;
  palette: PreviewSiteData["palette"] | null;
  sectionTypes: string[];
  prompt: string; // the template's full generation prompt (design reference)
  screenshot?: string | null;
}

export interface PrdResult {
  title: string;
  markdown: string; // the whole PRD, build prompt included
  data?: object; // the structured Spec (SpecData in template-writer.ts), kept so it can be revised
}

type TextKey = "templateSlug" | "businessName" | "description" | "audience" | "goal" | "colors" | "tone" | "content" | "language" | "extra";
const LIMITS: Record<TextKey, number> = {
  templateSlug: 200,
  businessName: 120,
  description: DESCRIPTION_MAX,
  audience: 600,
  goal: 400,
  colors: 300,
  tone: 200,
  content: 3000,
  language: 60,
  extra: 2000,
};

// Validate and trim what came from the browser. Returns an error message or the clean input.
export function cleanPrdInput(raw: unknown): PrdInput | string {
  if (!raw || typeof raw !== "object") return "Invalid form data.";
  const r = raw as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = typeof r[k] === "string" ? (r[k] as string).trim() : "";
    out[k] = v.slice(0, max);
  }
  // Pages and features from the fixed lists, plus the owner's own names.
  const list = (v: unknown, known: readonly string[], nameMax: number, ownMax: number) => {
    if (!Array.isArray(v)) return [];
    const seen = new Set<string>();
    const out: string[] = [];
    let own = 0;
    for (const x of v.slice(0, 60)) {
      const name = cleanName(x, nameMax);
      if (name.length < 2 || !/[\p{L}\p{N}]/u.test(name)) continue;
      const lower = name.toLowerCase();
      const match = known.find((k) => k.toLowerCase() === lower) ?? (known === PRD_PAGE_OPTIONS ? PAGE_ALIASES[lower] : undefined);
      const value = match ?? name;
      const key = value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
      if (seen.has(key)) continue;
      if (!match && (own += 1) > ownMax) continue;
      seen.add(key);
      out.push(value);
    }
    return out;
  };
  out.pages = list(r.pages, PRD_PAGE_OPTIONS, PAGE_NAME_MAX, MAX_PAGES).slice(0, MAX_PAGES);
  out.features = list(r.features, PRD_FEATURES, FEATURE_NAME_MAX, MAX_CUSTOM_FEATURES);
  out.format = FORMATS.includes(r.format as SiteFormat) ? r.format : "auto";
  out.builder = BUILDERS.some((b) => b.id === r.builder) ? r.builder : "any";
  out.ownPages = r.ownPages === true && (out.pages as string[]).length > 0;
  out.ownFeatures = r.ownFeatures === true;
  const facts: Record<string, string> = {};
  if (r.facts && typeof r.facts === "object" && !Array.isArray(r.facts)) {
    for (const [k, v] of Object.entries(r.facts as Record<string, unknown>).slice(0, 12)) {
      const val = typeof v === "string" ? v.trim().slice(0, 400) : "";
      if (/^[a-z][a-z0-9_]{0,23}$/.test(k) && val) facts[k] = val;
    }
  }
  out.facts = facts;
  const input = out as unknown as PrdInput;
  if (!input.templateSlug) return "Pick a template first.";
  if (!input.businessName) return "Enter your business or project name.";
  if (input.description.length < 10) return "Describe what your business does (a sentence or two).";
  if (!input.language) input.language = "English";
  return input;
}
