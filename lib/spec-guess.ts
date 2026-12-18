// Picks a template to base a Spec on when the idea was typed in the home page
// search box (no template chosen yet). It is only a starting guess: the Spec
// page names the template, and the visitor can go back and choose another.
// Everything here runs in the browser, so it costs the server nothing.

// Site type -> words (English and Indonesian) that suggest it.
export const TYPE_WORDS: [string, string[]][] = [
  ["Food & Drink", ["coffee", "cafe", "kopi", "restaurant", "restoran", "food", "makanan", "bakery", "roti", "drink", "minuman", "catering", "warung", "kuliner"]],
  ["Fashion & Beauty", ["fashion", "beauty", "kecantikan", "salon", "skincare", "makeup", "clothing", "pakaian", "boutique", "butik", "baju"]],
  ["Shopping & Retail", ["shop", "store", "toko", "ecommerce", "e-commerce", "retail", "marketplace", "jualan", "produk", "olshop"]],
  ["Mobile App", ["app", "apps", "aplikasi", "mobile", "android", "ios"]],
  ["Tech & SaaS", ["saas", "software", "startup", "platform", "tech", "teknologi", "dashboard", "ai"]],
  ["Finance", ["finance", "keuangan", "bank", "invest", "fintech", "payment", "pembayaran", "insurance", "asuransi", "loan", "pinjaman"]],
  ["Portfolio", ["portfolio", "portofolio", "freelance", "photographer", "fotografer", "designer", "desainer", "illustrator", "resume", "cv"]],
  ["Agency & Studio", ["agency", "agensi", "studio", "consulting", "konsultan", "creative", "kreatif", "marketing", "branding"]],
  ["Real Estate & Architecture", ["property", "properti", "real estate", "architect", "arsitek", "interior", "rumah", "apartment", "apartemen"]],
  ["Health & Wellness", ["health", "kesehatan", "clinic", "klinik", "fitness", "gym", "yoga", "wellness", "dokter", "doctor"]],
  ["Travel & Hotels", ["travel", "wisata", "hotel", "villa", "tour", "resort", "trip", "liburan"]],
  ["Education", ["school", "sekolah", "course", "kursus", "education", "pendidikan", "bimbel", "kampus", "university", "belajar", "academy"]],
  ["Music, Film & Entertainment", ["music", "musik", "film", "movie", "band", "podcast", "entertainment", "konser"]],
  ["Games & Sports", ["game", "gaming", "sport", "olahraga", "esport", "club"]],
  ["Automotive", ["car", "mobil", "motor", "automotive", "otomotif", "bengkel", "dealer"]],
  ["Art, Culture & Media", ["art", "seni", "gallery", "galeri", "museum", "magazine", "majalah", "blog", "news", "berita"]],
  ["Business & Services", ["service", "jasa", "company", "perusahaan", "b2b", "business", "bisnis", "umkm"]],
];

const wordsOf = (s: string) => s.toLowerCase().split(/[^a-z0-9À-ɏ]+/).filter((w) => w.length > 1);

// The site type that fits the idea best, or null when nothing matches.
export function guessSiteType(idea: string): string | null {
  const text = ` ${wordsOf(idea).join(" ")} `;
  let best: string | null = null;
  let bestScore = 0;
  for (const [type, words] of TYPE_WORDS) {
    let score = 0;
    for (const w of words) if (text.includes(` ${w} `) || (w.length > 4 && text.includes(` ${w}`))) score += 1;
    if (score > bestScore) {
      best = type;
      bestScore = score;
    }
  }
  return best;
}

interface Candidate {
  slug: string;
  title: string;
  siteType: string | null;
  shot?: string | null;
  orig?: string | null;
}

// Best template for the idea out of a list of candidates: same site type
// first, then title words in common, then ones that have a real screenshot.
// Ties are broken at random so repeat visitors do not always get the same one.
export function pickTemplate<T extends Candidate>(idea: string, type: string | null, list: T[]): T | null {
  if (list.length === 0) return null;
  const ideaWords = new Set(wordsOf(idea));
  let best: T[] = [];
  let bestScore = -1;
  for (const c of list) {
    let score = 0;
    if (type && c.siteType === type) score += 10;
    for (const w of wordsOf(c.title)) if (ideaWords.has(w)) score += 2;
    if (c.shot || c.orig) score += 1;
    if (score > bestScore) {
      best = [c];
      bestScore = score;
    } else if (score === bestScore) best.push(c);
  }
  return best[Math.floor(Math.random() * best.length)];
}
