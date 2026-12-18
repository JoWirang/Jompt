// Short forms, slang and common misspellings people really type, mapped to the words the helper's
// tables know ("porto" -> "portfolio", "lp" -> "landing page", "olshop" -> "online shop").
// Pure code (no AI): parseQuery runs this first, before it looks for site types, styles and categories.
//
// Rules for adding a row: the target must be words the tables in facets.ts already understand, and a
// form must be something nobody would type as a brand name. Typos and cut-off words ("portf",
// "restoran", "ptfolio") do not need a row: facets.ts completes them on its own (see `complete`).
import { norm } from "./text";

// target words -> forms people type instead
const ROWS: [target: string, forms: string[]][] = [
  // Portfolio
  ["portfolio", ["porto", "portos", "portofolio", "portopolio", "portofolia", "portofoli", "portofollio", "portfolia", "folio", "pfolio", "porfolio"]],
  // Food & drink
  ["restaurant", ["resto", "restos", "rstrn", "rstoran", "restorant", "restaraunt", "rumah makan", "warung makan", "eatery", "diner"]],
  ["cafe", ["kafe", "ngopi", "nongkrong", "kopitiam", "cafetaria", "coffee house", "kedai kopi", "warkop"]],
  ["bakery", ["bakeri", "toko roti", "toko kue"]],
  // Shopping
  ["online shop", ["olshop", "olshp", "ol shop", "online shopping", "jualan online", "lapak online", "tokoonline", "web toko", "d2c", "dtc"]],
  ["ecommerce", ["ecom", "ecomm", "e com", "e comm", "ecomerce", "ekomers", "ecomerse", "shopfront"]],
  // Page kinds
  ["landing page", ["lp", "lpage", "landpage", "land page", "landingpage", "landing pg", "landing pge", "onepager", "one pager", "1 pager", "one pg", "onepg", "microsite", "sales page", "salespage", "squeeze page", "promo page", "halaman penjualan", "halaman promosi", "web promosi"]],
  ["dashboard", ["dash", "dashbor", "dash board", "admin dash", "cms", "backoffice", "kpi", "reporting"]],
  ["saas", ["sass", "software as a service", "web app", "webapp", "web application", "aplikasi web", "b2b software", "paas", "iaas"]],
  ["mobile app", ["apk", "android apk", "hp", "handphone", "smartphone", "ponsel", "playstore", "appstore", "aplikasi hp", "app hp", "aplikasi android", "aplikasi ios"]],
  // Education
  ["education", ["edu", "edtech", "elearning", "kuliah online", "online class", "kelas online", "kursus online"]],
  ["university", ["univ", "uni", "universitas", "perguruan tinggi"]],
  ["sekolah", ["smk", "sma", "smp", "ponpes"]],
  // Health, beauty
  ["fitness", ["fitnes", "fitnez", "pusat kebugaran", "kebugaran"]],
  ["hospital", ["rs", "puskesmas", "faskes"]],
  ["beauty", ["cantik", "estetika"]],
  // Business
  ["company profile", ["compro", "web compro", "comprof", "company pro", "profil usaha", "profil bisnis"]],
  ["company", ["pt", "corp", "corporation"]],
  ["business", ["biz", "bizz", "usaha", "wirausaha"]],
  ["law firm", ["lawfirm", "firma hukum", "kantor hukum", "advokat", "kantor pengacara"]],
  // Property
  ["real estate", ["realestate", "prop", "propertys", "kontrakan"]],
  ["architecture", ["arch", "archi", "arsi", "arsitektural"]],
  ["developer", ["dev", "devs", "programmer", "coder"]],
  // Weddings and events
  ["wedding", ["nikah", "nikahan", "kawinan", "walimah", "weddings", "bridal", "pengantin", "undangan nikah"]],
  ["wedding organizer", ["wo"]],
  // Games, sport, music, art
  ["football", ["bola", "futsal", "sepakbola"]],
  ["game", ["gim", "gamer", "gamers", "gamedev"]],
  ["esport", ["e sport", "e sports", "esports"]],
  ["music", ["lagu", "musisi", "musician"]],
  ["magazine", ["mag", "mags", "e magazine", "emagazine"]],
  ["painting", ["lukis", "melukis"]],
  // Money
  ["crypto", ["nft", "nfts", "dao", "blockchain", "web 3", "token sale", "airdrop"]],
  // Cars, travel
  ["automotive", ["auto", "autos", "motorsport", "otomotive"]],
  ["villa", ["vila", "vilas", "villas"]],
  ["travel", ["jalan jalan", "jalanjalan", "pelesir", "tur", "traveling", "travelling", "backpacking"]],
  // Styles
  ["monochrome", ["mono"]],
  ["luxury", ["lux", "luxe"]],
  ["glassmorphism", ["glassmorph", "glassmorphic", "frosted glass"]],
  ["dark", ["drk", "darkmode"]],
  ["black", ["blk"]],
];

// "from" (one to three words) -> the words to read instead
const MAP = new Map<string, string[]>();
let MAX_WORDS = 1;
for (const [target, forms] of ROWS) {
  const to = norm(target).split(" ");
  for (const f of forms) {
    const key = norm(f);
    if (!key || key === norm(target)) continue;
    MAP.set(key, to);
    MAX_WORDS = Math.max(MAX_WORDS, key.split(" ").length);
  }
}

export interface Swap {
  from: string;
  to: string;
}

// Replaces short forms in a list of words. The longest form wins ("web app" before "app").
export function expandAliases(toks: string[]): { toks: string[]; swaps: Swap[] } {
  const out: string[] = [];
  const swaps: Swap[] = [];
  for (let i = 0; i < toks.length; ) {
    let hit = false;
    for (let n = Math.min(MAX_WORDS, toks.length - i); n >= 1 && !hit; n--) {
      const key = toks.slice(i, i + n).join(" ");
      const to = MAP.get(key);
      if (!to) continue;
      out.push(...to);
      swaps.push({ from: key, to: to.join(" ") });
      i += n;
      hit = true;
    }
    if (!hit) out.push(toks[i++]);
  }
  return { toks: out, swaps };
}
