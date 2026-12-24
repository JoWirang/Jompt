// PromptRecord — one 1:1 website-replication GENERATION PROMPT.
// UI never touches the JSON shards directly; it goes through lib/store.ts
// (PromptStore), so the store can later be swapped for Supabase.
export type AuthorId = "moy" | "agot" | "tole";

export type PreviewSection =
  | { type: "hero"; title: string; text: string; button: string }
  | { type: "features"; title: string; items: { title: string; text: string }[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "products"; title: string; items: { name: string; price: string }[] }
  | { type: "chart"; title: string; bars: { label: string; value: number }[] }
  | { type: "table"; title: string; rows: string[][] }
  | { type: "testimonials"; title: string; items: { quote: string; name: string; role: string }[] }
  | { type: "pricing"; title: string; items: { name: string; price: string; features: string[] }[] }
  | { type: "faq"; title: string; items: { q: string; a: string }[] }
  | { type: "showcase"; title: string; text: string }
  | { type: "grid"; title: string; items: { title: string; meta: string }[] }
  | { type: "steps"; title: string; items: { n: number; title: string; text: string }[] }
  | { type: "marquee"; items: string[] }
  | { type: "newsletter"; title: string; text: string }
  | { type: "cta"; title: string; text: string; button: string }
  | { type: "list"; title: string; items: { title: string; meta: string }[] }
  | { type: "bars"; title: string; items: { label: string; value: number }[] }
  | { type: "about"; title: string; text: string }
  | { type: "game"; title: string; tiles: string[] }
  | { type: "phone"; title: string; text: string; items: string[] }
  | { type: "tokens"; title: string; items: { label: string; value: string }[] };

export interface AdckerSiteData {
  brand: string;
  sourceUrl: string;
  menu: { label: string; sub: string; page: string }[];
  services: { n: string; title: string; desc: string | null }[];
  projectsHome: string[];
  projectsWork: string[];
  team: { name: string; role: string | null }[];
  testimonial: { quote: string; name: string; role: string };
  toty: { intro: string; workAnd: string[]; outcome: string; galleryCount: number; other: string[] };
  closing: string;
  contact: { email: string; instagram: string };
  // All measured values from the prompt's INSPEKSI TERMINAL section.
  // loaderSeconds is the replica's shortened loader (prompt BUILD note:
  // real duration varies 90s / 20–30s / seconds and is unverified).
  animation: { menuDurationMs: number; menuStaggerS: number[]; showreelMs: number; loaderSeconds: number };
}

export interface PreviewSiteData {
  brand: string;
  palette: { accent: string; accent2: string; bg: string; ink: string; muted: string; surface: string; chip: string };
  nav: string[];
  sections: PreviewSection[];
  // "adcker" selects the faithful Adcker renderer (components/AdckerPreview).
  // Anything else uses the generic per-category renderers.
  kind?: "generic" | "adcker";
  adcker?: AdckerSiteData;
}

export interface PromptRecord {
  id: string;
  slug: string;
  title: string;
  author: AuthorId;
  gallery: string; // shard key, e.g. "awwwards"
  category: string; // e.g. "Landing Pages"
  siteType?: string; // what the site is about, e.g. "Food & Drink" (see data/site-types.json)
  tags: string[];
  style: string; // Modern | Bold | Minimal | Dark | Light | Retro
  priceIDR: number | null; // null = free sample
  sourceUrl: string;
  sourceGallery: string; // display name, e.g. "Awwwards"
  preview: string | null; // URL string (local /previews/... now, Supabase Storage later) or null
  promptExcerpt: string;
  prompt: string; // FULL generation prompt (Agot/Tole shape). Never truncated.
  previewSite: PreviewSiteData | null; // structured sections for the live scrollable preview; null for real imports until generated
  // sanitised: false = fidelity proof — the original brand/copy is shown
  // intact so likeness can be judged. The public listing later uses a
  // sanitised variant (brand and photos swapped), per Jo's sanitisation rule.
  // Generic seeds are sanitised by construction (no real brand).
  sanitised?: boolean;
  rebuiltRank?: number;
  updatedAt: string; // YYYY-MM-DD
}

export interface PromptQuery {
  q?: string;
  gallery?: string;
  category?: string;
  siteType?: string;
  style?: string;
  // true = only templates that have a bespoke live rebuild (card flag `built`).
  live?: boolean;
  sort?: "newest" | "az" | "random";
  // Random order is stable for one seed, so "Load More" pages never repeat
  // or skip a card. The templates page picks a new seed on every visit.
  seed?: number;
  page?: number;
  perPage?: number;
}

// Swap point: implement this against Supabase later; UI code does not change.
export interface PromptStore {
  list(query: PromptQuery): Promise<PromptCardListResult>; // card data only, no prompt text
  getBySlug(slug: string): Promise<PromptRecord | null>;
  screenshotOf(slug: string): Promise<string | null>; // path of the real site's screenshot
  getCategories(): Promise<string[]>;
  getGalleries(): Promise<{ key: string; name: string; count: number }[]>;
  getTotal(): Promise<number>;
}

export const AUTHORS: Record<AuthorId, { name: string; role: string }> = {
  moy: { name: "Moy", role: "Leader" },
  agot: { name: "Agot", role: "Executor" },
  tole: { name: "Tole", role: "Executor" },
};

export const CATEGORIES = [
  "Landing Pages","Dashboards","Mobile Sites","E-Commerce","Apps and Games","Content & Media",
  "Components","Portfolio","Games","Travel","SaaS","Data Visualization","AI","Productivity","Social",
  "Charts","Forms","Blog","Finance","Health","Education","Sports","Admin","Food","Real Estate",
  "Fashion","Design","Personal","Business","Marketing","Music",
];

export const STYLES = ["Modern","Bold","Minimal","Dark","Light","Retro"];

export const GALLERIES: { key: string; name: string }[] = [
  { key: "awwwards", name: "Awwwards" }, { key: "landbook", name: "Landbook" },
  { key: "godly", name: "Godly" }, { key: "lapa", name: "Lapa" },
  { key: "siteinspire", name: "SiteInspire" }, { key: "onepagelove", name: "OnePageLove" },
  { key: "cssda", name: "CSSDA" }, { key: "other", name: "Other" },
];

export function formatIDR(n: number): string {
  return "Rp" + n.toLocaleString("id-ID");
}

// ---------------------------------------------------------------------------
// Card data: what a catalog card needs and nothing more. Full records carry
// the whole generation prompt (median ~15 KB, up to ~68 KB) and the full
// previewSite; sending those for every card made one catalog page ~250 KB.
// The prompt text is fetched on demand from /api/prompts/<slug>/prompt.
// PromptStore.list returns these.
export interface CardThumb {
  brand: string;
  palette: PreviewSiteData["palette"];
  nav: string[];
  heading: string;
}

export interface PromptCardRecord {
  id: string;
  slug: string;
  title: string;
  gallery: string;
  category: string;
  siteType: string | null;
  style: string;
  sourceGallery: string;
  preview: string | null;
  thumb: CardThumb | null;
  // Static screenshot of the generated (rebuilt) site (/thumbs/<gallery>/<slug>.webp),
  // or null when there is none or it is older than the site's HTML. Cards use it
  // only when there is no screenshot of the real site (orig).
  shot: string | null;
  // True when a bespoke generated site exists for this template.
  built: boolean;
  // Screenshot of the real site (/originals/<slug>.webp), or null. Shown first on cards,
  // also for rebuilt templates.
  orig: string | null;
  // Host of the real site (e.g. example.com), or null when the source is a gallery page.
  host: string | null;
}

export interface PromptCardListResult {
  items: PromptCardRecord[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
  // Number of templates per site type, counted with every other filter
  // applied (search, category, style, gallery) but not the site type itself,
  // so the filter UI can show counts and hide empty types.
  typeCounts?: Record<string, number>;
  // Number of templates with a live rebuild, counted with every filter
  // applied except the live-only one itself.
  liveCount?: number;
}

export function toCardThumb(site: PreviewSiteData | null, fallbackTitle: string): CardThumb | null {
  if (!site) return null;
  const first = site.sections[0];
  return {
    brand: site.brand,
    palette: site.palette,
    nav: site.nav.slice(0, 3),
    heading: first && "title" in first ? first.title : fallbackTitle,
  };
}
