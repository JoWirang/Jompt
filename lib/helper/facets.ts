// Turns a sentence ("dark portfolio for a photographer", "toko kopi minimalis") into the
// facets the catalog is organised by: site type, style, category, gallery, plus any leftover
// words (brand names). No AI and no network: word lists in English and Indonesian, light
// stemming, and typo tolerance. It runs in the browser (to show what was understood) and on
// the server (to rank templates), so both agree.
import { TYPE_WORDS } from "@/lib/spec-guess";
import { expandAliases } from "./aliases";
import { closeEnough, isGeneric, isStop, norm, stem, tokens } from "./text";

type Row = [value: string | string[], words: string[]];

// Words that only hint at a type ("shop", "company"), so they count for less than a specific
// one ("coffee", "clinic"). That is what makes "toko kopi" a coffee place, not a retail shop.
const WEAK = new Set(
  (
    "shop store toko service services jasa company perusahaan business bisnis online platform studio club team media group " +
    "official digital web"
  ).split(" "),
);

// More words for each site type, on top of the ones the Spec guesser already uses.
const TYPE_EXTRA: Record<string, string[]> = {
  "Food & Drink": [
    "resto", "restaurants", "coffee shop", "coffeeshop", "kedai", "bar", "pizza", "burger", "bistro", "patisserie", "cake", "kue",
    "kitchen", "dapur", "chef", "menu", "brewery", "tea", "teh", "ice cream", "es krim", "juice", "jus", "food truck", "dining",
    "foodie", "recipe", "resep", "sushi", "ramen", "dessert", "wine", "beer", "bir", "kafe", "nasi", "mie", "bakso", "warteg", "boba",
    "roastery", "espresso", "latte", "grocery", "organic", "bumbu",
  ],
  "Fashion & Beauty": [
    "clothes", "apparel", "jewelry", "jewellery", "perhiasan", "cosmetic", "cosmetics", "kosmetik", "hair", "rambut", "barber", "barbershop",
    "nail", "nails", "parfum", "perfume", "shoes", "sepatu", "sneakers", "streetwear", "lookbook", "handbag", "tas", "hijab", "busana",
    "tailor", "penjahit", "makeup artist", "mua", "spa and beauty", "lingerie", "eyewear", "kacamata", "watch", "jam tangan",
  ],
  "Shopping & Retail": [
    "online store", "online shop", "toko online", "webshop", "cart", "checkout", "jual", "jualan", "belanja", "shopping", "product", "products",
    "supermarket", "dropship", "dropshipper", "reseller", "katalog", "catalog", "furniture", "mebel", "gadget", "electronics", "elektronik",
    "shopify", "woocommerce", "storefront", "merch", "merchandise", "thrift",
  ],
  "Mobile App": [
    "mobile app", "ios app", "android app", "aplikasi mobile", "app screens", "app screen", "onboarding", "screens", "layar", "super app",
    "app landing", "download app", "unduh aplikasi", "play store", "app store", "flutter", "react native", "ui kit",
  ],
  "Tech & SaaS": [
    "api", "developer", "developers", "dev tool", "devtools", "cloud", "artificial intelligence", "machine learning", "chatbot",
    "automation", "otomasi", "crm", "analytics", "analitik", "open source", "web3", "productivity", "produktivitas", "no code", "nocode",
    "b2b saas", "devops", "cybersecurity", "keamanan siber", "infrastructure", "hosting", "digital product",
    "llm", "gpt", "copilot", "workflow", "erp", "hris",
  ],
  Finance: [
    "crypto", "kripto", "cryptocurrency", "bitcoin", "stock", "saham", "trading", "wallet", "dompet digital", "ewallet", "accounting",
    "akuntansi", "tax", "pajak", "koperasi", "kredit", "credit", "credit card", "kartu kredit", "mortgage", "kpr", "bank", "banking",
    "neobank", "wealth", "tabungan", "savings", "paylater", "money", "uang", "defi", "exchange",
  ],
  Portfolio: [
    "personal site", "personal website", "my work", "showcase", "freelancer", "developer portfolio", "videographer", "animator",
    "artist portfolio", "creative cv", "profile", "profil pribadi", "karya", "photography portfolio", "fotografi", "sutradara", "director",
    "copywriter", "writer", "penulis", "3d artist", "motion designer", "ux designer", "web designer", "link in bio", "web pribadi", "website pribadi", "situs pribadi",
  ],
  "Agency & Studio": [
    "creative agency", "design studio", "digital agency", "production house", "rumah produksi", "advertising", "iklan", "consultancy",
    "pr agency", "social media agency", "seo", "growth", "brand studio", "motion studio", "film studio", "video production",
    "produksi video", "event organizer", "eo",
  ],
  "Real Estate & Architecture": [
    "real estate", "architecture", "arsitektur", "interior design", "desain interior", "home builder", "kontraktor", "perumahan", "housing",
    "listing", "listings", "rental", "sewa", "realtor", "agen properti", "broker", "villa rental", "kost", "kos", "tanah", "land",
    "renovation", "renovasi", "construction", "konstruksi",
  ],
  "Health & Wellness": [
    "hospital", "rumah sakit", "dental", "dentist", "dokter gigi", "meditation", "meditasi", "mental health", "kesehatan mental", "therapy",
    "terapi", "pharmacy", "apotek", "medical", "medis", "nutrition", "gizi", "diet", "pilates", "physio", "fisioterapi", "skincare clinic",
    "veterinary", "vet", "dokter hewan", "healthcare", "klinik kecantikan", "massage", "pijat", "mindfulness", "crossfit", "personal trainer",
    "spa", "day spa", "sauna", "wellness center", "kebugaran", "bidan", "persalinan", "optik", "terapis", "herbal", "jamu",
  ],
  "Travel & Hotels": [
    "booking", "pemesanan", "vacation", "adventure", "petualangan", "camping", "bali", "flight", "penerbangan", "tiket", "tickets",
    "travel agent", "biro perjalanan", "hostel", "guesthouse", "homestay", "penginapan", "backpacker", "destination", "destinasi",
    "tourism", "pariwisata", "holiday", "cruise", "safari", "surf", "diving", "snorkeling", "glamping",
  ],
  Education: [
    "learning", "e learning", "online course", "kids", "anak", "training", "pelatihan", "bootcamp", "tutor", "les", "kelas", "class",
    "classes", "mentor", "mentoring", "lms", "student", "siswa", "mahasiswa", "scholarship", "beasiswa", "kindergarten", "tk", "paud",
    "pesantren", "madrasah", "workshop", "seminar", "certification", "sertifikasi", "language course", "kursus bahasa",
  ],
  "Music, Film & Entertainment": [
    "cinema", "bioskop", "festival", "concert", "album", "record label", "dj", "streaming", "series", "hiburan", "theatre", "theater",
    "teater", "event", "events", "acara", "singer", "penyanyi", "orchestra", "orkestra", "studio musik", "music studio", "tour dates",
    "tiket konser", "comedy", "stand up", "anime", "tv", "radio", "videoclip", "soundtrack",
  ],
  "Games & Sports": [
    "esports", "football", "sepak bola", "soccer", "basketball", "basket", "klub", "tournament", "turnamen", "running", "lari", "outdoor",
    "cycling", "sepeda", "tennis", "badminton", "golf", "swimming", "renang", "martial arts", "bela diri", "boxing", "tinju", "gamer",
    "indie game", "game studio", "league", "liga", "athlete", "atlet", "skate", "surfing",
  ],
  Automotive: [
    "motorcycle", "motorbike", "sepeda motor", "ev", "electric vehicle", "mobil listrik", "racing", "garage", "garasi", "showroom",
    "car rental", "rental mobil", "sewa mobil", "cars", "truck", "truk", "tire", "ban", "sparepart", "spare part", "detailing",
    "cuci mobil", "car wash", "automobile", "vehicle", "kendaraan", "modifikasi",
  ],
  "Art, Culture & Media": [
    "editorial", "publication", "publikasi", "journal", "jurnal", "book", "buku", "publisher", "penerbit", "culture", "budaya", "photography",
    "photo", "foto", "poetry", "puisi", "zine", "newsletter", "media", "artist", "seniman", "exhibition", "pameran", "painting", "lukisan",
    "illustration", "ilustrasi", "craft", "kerajinan", "batik", "heritage", "warisan", "literature", "sastra", "podcast network", "news portal",
    "portal berita", "magazine", "stories", "cerita",
  ],
  "Business & Services": [
    "services", "law firm", "lawyer", "pengacara", "legal", "hukum", "cleaning", "laundry", "logistics", "logistik", "manufacturing", "pabrik",
    "corporate", "company profile", "profil perusahaan", "nonprofit", "non profit", "ngo", "charity", "donation", "donasi", "yayasan",
    "organisation", "organization", "organisasi", "recruitment", "rekrutmen", "hr", "wedding", "pernikahan", "undangan", "invitation",
    "event planner", "percetakan", "packaging", "kemasan", "agriculture", "pertanian", "farm", "peternakan", "umkm", "ukm",
    "wedding organizer", "wedding planner", "law", "freelance services", "repair", "servis", "plumber", "tukang", "insurance agent", "notary", "notaris", "security", "satpam",
  ],
};

// Words that point at a style. A row may hint at more than one style.
const STYLE_ROWS: Row[] = [
  ["Dark", ["dark", "gelap", "black", "hitam", "night", "noir", "dark mode", "moody", "mode gelap", "dim", "midnight", "malam"]],
  ["Minimal", ["minimal", "minimalist", "minimalis", "minimalistic", "simple", "sederhana", "clean", "bersih", "whitespace", "elegant", "elegan", "swiss", "monochrome", "rapi", "calm", "tenang", "airy"]],
  ["Bold", ["bold", "colorful", "colourful", "warna warni", "berwarna", "vibrant", "loud", "playful", "fun", "seru", "ceria", "brutalist", "brutalism", "big type", "typographic", "expressive", "edgy", "eye catching", "mencolok", "striking", "punchy", "quirky", "neon", "gradient"]],
  ["Retro", ["retro", "vintage", "old school", "oldschool", "90s", "80s", "70s", "pixel", "y2k", "nostalgic", "nostalgia", "jadul", "classic", "klasik", "antique", "analog", "grunge"]],
  ["Modern", ["modern", "sleek", "futuristic", "futuristik", "high tech", "3d", "glassmorphism", "kekinian", "contemporary", "kontemporer", "fresh", "trendy", "cutting edge", "sophisticated", "professional", "profesional", "premium", "luxury", "mewah", "corporate look"]],
  [["Light", "Minimal"], ["light", "white", "putih", "terang", "bright", "cerah", "pastel", "soft"]],
];

// Categories that add something the site type does not say.
const CATEGORY_ROWS: Row[] = [
  ["Landing Pages", ["landing", "landing page", "one page", "single page", "onepage", "halaman tunggal", "lp", "company landing", "hero"]],
  ["E-Commerce", ["ecommerce", "e commerce", "online store", "online shop", "toko online", "webshop", "storefront", "cart", "checkout"]],
  ["Blog", ["blog", "article", "articles", "artikel", "personal blog", "tulisan", "posts"]],
  ["Dashboards", ["dashboard", "dashboards", "admin", "admin panel", "analytics dashboard", "back office", "panel admin", "control panel"]],
  ["Education", ["education", "pendidikan", "course", "kursus", "school", "sekolah"]],
  ["Content & Media", ["magazine", "majalah", "news", "berita", "podcast", "editorial"]],
  ["Components", ["component", "components", "komponen", "ui components", "design system"]],
];

const GALLERY_ROWS: Row[] = [
  ["awwwards", ["awwwards", "awwward", "awwwards winner", "sotd"]],
  ["cssda", ["cssda", "css design awards", "cssdesignawards"]],
  ["godly", ["godly", "godly website"]],
  ["landbook", ["landbook", "land book"]],
  ["lapa", ["lapa", "lapa ninja", "lapaninja"]],
  ["siteinspire", ["siteinspire", "site inspire"]],
  ["onepagelove", ["onepagelove", "one page love", "opl"]],
];

// "Show me the ones with a live preview": a boost, not a filter.
const LIVE_WORDS = ["live", "interactive", "interaktif", "demo", "preview", "previews", "pratinjau", "working", "bespoke", "rebuilt", "clickable", "langsung"];

export interface Parsed {
  types: string[]; // site types, best first (at most two)
  styles: string[];
  categories: string[];
  galleries: string[];
  live: boolean;
  words: string[]; // left-over meaningful words, such as a brand name
  hints: string[]; // words that named the site type ("coffee"): a template whose own name has one ranks higher
  fixed: { from: string; to: string }[]; // typos that were read as a known word
}

interface Compiled {
  value: string | string[];
  phrases: { toks: string[]; raw: string; weight: number }[];
}

function compile(rows: Row[]): Compiled[] {
  return rows.map(([value, words]) => ({
    value,
    phrases: words
      .map((w) => {
        const toks = tokens(w).map(stem);
        const weak = toks.length === 1 && WEAK.has(norm(w));
        // A two-word phrase is a stronger sign than one word.
        return { toks, raw: norm(w), weight: weak ? 0.4 : toks.length > 1 ? 1.3 : 1 };
      })
      // Longest first, so "company profile" is read as one phrase before "company" is read alone.
      .sort((a, b) => b.toks.length - a.toks.length),
  }));
}

const TYPE_ROWS: Row[] = (() => {
  const out: Record<string, string[]> = {};
  for (const [type, words] of TYPE_WORDS) out[type] = [...words];
  for (const [type, words] of Object.entries(TYPE_EXTRA)) out[type] = [...(out[type] ?? []), ...words];
  // The type's own name counts too ("finance", "portfolio", "education", "automotive").
  for (const type of Object.keys(out)) out[type].push(...type.split(/[,&]/).map((p) => p.trim()).filter((p) => p.length > 3));
  return Object.entries(out) as Row[];
})();

const COMPILED = {
  types: compile(TYPE_ROWS),
  styles: compile(STYLE_ROWS),
  categories: compile(CATEGORY_ROWS),
  galleries: compile(GALLERY_ROWS),
};

interface Hit {
  value: string | string[];
  score: number;
}

// Every single word the tables know, so a real word is never "corrected" into another one
// ("mobil" is Indonesian for car, not a typo of "mobile").
const KNOWN = new Set<string>();
for (const table of Object.values(COMPILED)) for (const row of table) for (const p of row.phrases) for (const t of p.toks) KNOWN.add(t);
// Real words that sit one letter from a keyword ("stack" and "stock") are never treated as typos.
KNOWN.add("stack");

// Which row owns each word of the sentence when a longer phrase covers it: in "company profile" the
// two words belong to the business row, so the single word "profile" no longer pulls in a portfolio.
function claims(table: Compiled[], stems: string[]): Map<number, number> {
  const out = new Map<number, number>();
  const multi: { row: number; toks: string[]; weight: number }[] = [];
  table.forEach((row, r) => row.phrases.forEach((p) => p.toks.length > 1 && multi.push({ row: r, toks: p.toks, weight: p.weight })));
  multi.sort((a, b) => b.toks.length - a.toks.length || b.weight - a.weight);
  for (const m of multi) {
    for (let i = 0; i + m.toks.length <= stems.length; i++) {
      if (!m.toks.every((t, k) => stems[i + k] === t)) continue;
      if (m.toks.some((_, k) => out.has(i + k))) continue;
      m.toks.forEach((_, k) => out.set(i + k, m.row));
    }
  }
  return out;
}

// Scores every row of a table against the (stemmed) tokens. Each word of the sentence counts once
// per row; `seen` collects the positions that were understood and `fixed` the typos read as words.
function scan(table: Compiled[], stems: string[], raw: string[], seen: Set<number>, fixed: Map<string, string>, isWord?: (w: string) => boolean): Hit[] {
  const hits: Hit[] = [];
  const owner = claims(table, stems);
  table.forEach((row, r) => {
    let score = 0;
    const taken = new Set<number>();
    for (const p of row.phrases) {
      const n = p.toks.length;
      for (let i = 0; i + n <= stems.length; i++) {
        if (Array.from({ length: n }, (_, k) => i + k).some((j) => taken.has(j))) continue;
        // A word that a longer phrase of another row already explains is not this row's evidence.
        const owned = n === 1 && owner.has(i) && owner.get(i) !== r;
        if (p.toks.every((tok, k) => stems[i + k] === tok)) {
          if (owned) continue;
          score += p.weight;
          for (let k = 0; k < n; k++) {
            taken.add(i + k);
            seen.add(i + k);
          }
        } else if (n === 1 && !owned && !KNOWN.has(stems[i]) && !isStop(stems[i]) && !isWord?.(raw[i]) && (closeEnough(stems[i], p.toks[0]) || closeEnough(raw[i], p.raw))) {
          // A typo of a single word ("restaraunt"): counts a little less and is reported back.
          score += p.weight * 0.75;
          taken.add(i);
          seen.add(i);
          fixed.set(raw[i], p.toks[0]);
        }
      }
    }
    if (score > 0) hits.push({ value: row.value, score });
  });
  return hits.sort((a, b) => b.score - a.score);
}

// ---- Cut-off and shortened words ------------------------------------------------------------
// People type "portf", "resta", "dshbrd" or "prtfl" for "portfolio", "restaurant", "dashboard".
// A word the tables do not know is completed when it is the start of a known word, or when its
// letters appear in order inside one (same first letter), and every word it could mean belongs to
// the same row, so the guess cannot be two different things at once. Words the catalog itself has
// (brand names) are left alone: the caller tells us which those are.
const WORD_ROWS = new Map<string, Set<string>>();
for (const [table, rows] of Object.entries(COMPILED)) {
  for (const row of rows) {
    for (const p of row.phrases) {
      if (p.toks.length !== 1 || p.toks[0].length < 4) continue;
      const key = `${table}:${Array.isArray(row.value) ? row.value.join("+") : row.value}`;
      const set = WORD_ROWS.get(p.toks[0]) ?? new Set<string>();
      set.add(key);
      WORD_ROWS.set(p.toks[0], set);
    }
  }
}

const VOWELS = /[aeiou]/g;

function singleRow(cands: string[]): string | null {
  if (cands.length === 0) return null;
  let common: string[] = [...WORD_ROWS.get(cands[0])!];
  for (const c of cands.slice(1)) {
    const rows = WORD_ROWS.get(c)!;
    common = common.filter((k) => rows.has(k));
    if (common.length === 0) return null;
  }
  // The shortest candidate is the plainest spelling.
  return [...cands].sort((a, b) => a.length - b.length || a.localeCompare(b))[0];
}

function isSubsequence(small: string, big: string): boolean {
  let j = 0;
  for (let i = 0; i < big.length && j < small.length; i++) if (big[i] === small[j]) j++;
  return j === small.length;
}

export function complete(word: string): string | null {
  const w = stem(word);
  if (w.length < 4 || KNOWN.has(w) || isStop(w) || isGeneric(w) || /\d/.test(w)) return null;
  // 1. The start of a known word: "portf", "restau", "dashboa". A four-letter start must be nearly
  //    the whole word ("hote"), otherwise "host" would become "hostel".
  const starts: string[] = [];
  for (const k of WORD_ROWS.keys()) {
    if (k.length <= w.length || !k.startsWith(w)) continue;
    if (w.length >= 6 ? w.length >= k.length * 0.5 : w.length === 5 ? w.length >= k.length * 0.55 : w.length >= k.length * 0.8) starts.push(k);
  }
  const byStart = singleRow(starts);
  if (byStart) return byStart;
  if (starts.length) return null; // it could be several things: do not guess
  // 2. A word written without its vowels, the way people shorten it in chat: "prtfl", "dshbrd",
  //    "rstrn". Only for words with no vowel at all, so real short words ("city", "park") stay as typed.
  if ((w.match(VOWELS) ?? []).length > 0) return null;
  const subs: string[] = [];
  for (const k of WORD_ROWS.keys()) {
    if (k[0] === w[0] && k.length > w.length && w.length / k.length >= 0.45 && isSubsequence(w, k)) subs.push(k);
  }
  return singleRow(subs);
}

const MAX_CHARS = 200;

export interface ParseOptions {
  // True for a word the catalog itself uses (a brand name): such a word is never completed.
  isWord?: (w: string) => boolean;
}

export function parseQuery(text: string, opts: ParseOptions = {}): Parsed {
  // Short forms and slang first ("porto" -> "portfolio", "lp" -> "landing page").
  const expanded = expandAliases(tokens(text.slice(0, MAX_CHARS)));
  const raw = expanded.toks;
  const fixed = new Map<string, string>();
  for (const sw of expanded.swaps) fixed.set(sw.from, sw.to);
  // Cut-off or shortened words ("portf", "dshbrd") are read as the word they start.
  for (let i = 0; i < raw.length; i++) {
    if (opts.isWord?.(raw[i])) continue;
    const full = complete(raw[i]);
    if (full) {
      fixed.set(raw[i], full);
      raw[i] = full;
    }
  }
  const stems = raw.map(stem);
  const seen = new Set<number>();

  const typeSeen = new Set<number>();
  const types = scan(COMPILED.types, stems, raw, typeSeen, fixed, opts.isWord);
  typeSeen.forEach((i) => seen.add(i));
  const styles = scan(COMPILED.styles, stems, raw, seen, fixed, opts.isWord);
  const cats = scan(COMPILED.categories, stems, raw, seen, fixed, opts.isWord);
  const gals = scan(COMPILED.galleries, stems, raw, seen, fixed, opts.isWord);

  const topType = types[0]?.score ?? 0;
  const pickedTypes = topType >= 0.4 ? types.filter((h) => h.score >= topType * 0.35 && h.score >= 0.4).slice(0, 2).map((h) => h.value as string) : [];

  const pickedStyles: string[] = [];
  for (const h of styles) {
    if (h.score < 0.6) continue;
    for (const v of Array.isArray(h.value) ? h.value : [h.value]) if (!pickedStyles.includes(v)) pickedStyles.push(v);
    if (pickedStyles.length >= 2) break;
  }
  const pickedCats = cats.filter((h) => h.score >= 0.6).slice(0, 1).map((h) => h.value as string);
  const pickedGals = gals.filter((h) => h.score >= 0.6).slice(0, 1).map((h) => h.value as string);

  let live = false;
  raw.forEach((w, i) => {
    if (LIVE_WORDS.includes(w)) {
      live = true;
      seen.add(i);
    }
  });

  const words: string[] = [];
  raw.forEach((w, i) => {
    if (seen.has(i) || isStop(w) || isGeneric(w) || w.length < 3) return;
    if (/^\d+$/.test(w) && w.length < 4) return;
    if (!words.includes(w)) words.push(w);
  });

  return {
    types: pickedTypes,
    styles: pickedStyles,
    categories: pickedCats,
    galleries: pickedGals,
    live,
    words: words.slice(0, 6),
    hints: [...typeSeen].map((i) => raw[i]).filter((w) => w.length >= 4 && !WEAK.has(w)).slice(0, 4),
    fixed: [...fixed].map(([from, to]) => ({ from, to })).slice(0, 3),
  };
}

// True when the sentence says something the catalog can be searched by.
export function hasSearchableTerms(p: Parsed): boolean {
  return p.types.length + p.styles.length + p.categories.length + p.galleries.length + p.words.length > 0;
}

// Every site type, for suggestion chips and "did you mean" fallbacks.
export const SITE_TYPES: string[] = TYPE_ROWS.map(([v]) => v as string);
