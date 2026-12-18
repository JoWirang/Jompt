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
}

export function templateInfo(r: PromptRecord): PrdTemplateInfo {
  return {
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
}

export interface PrdResult {
  title: string;
  markdown: string; // the whole PRD, build prompt included
}

const LIMITS: Record<keyof Omit<PrdInput, "pages" | "features" | "facts">, number> = {
  templateSlug: 200,
  businessName: 120,
  description: 1500,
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
  const list = (v: unknown, allowed: readonly string[]) =>
    Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && allowed.includes(x)))] : [];
  out.pages = list(r.pages, PRD_PAGE_OPTIONS);
  out.features = list(r.features, PRD_FEATURES);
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
  if (input.pages.length === 0) input.pages = ["Home", "About", "Contact"];
  if (!input.language) input.language = "English";
  return input;
}
