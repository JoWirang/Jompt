// Quick answers the cat can give without any AI: a list of topics, each with the words (English
// and Indonesian) that point at it, and a short answer written in lib/i18n.ts (keys bot.f.<id>).
import type { K } from "@/lib/i18n";
import { closeEnough, stem, tokens } from "./text";

export type FaqId =
  | "what"
  | "usePrompt"
  | "free"
  | "swap"
  | "spec"
  | "makeSpec"
  | "tokens"
  | "time"
  | "refund"
  | "privacy"
  | "contact"
  | "language"
  | "live"
  | "account"
  | "download";

export interface FaqEntry {
  id: FaqId;
  answer: K;
  link?: { href: string; label: K };
  words: string[]; // a phrase counts double, a lone word once
}

// Filler words that may be missing or extra between the words of a phrase ("how do I use a prompt"
// still meets "how to use prompt"). Question words (how, what, cara, apa) are not filler: they decide the topic.
const FILLER = new Set(
  "a an the to of do does did i my me you your we it its is are am be can could would should will for in on at by with that this there yang di ke dari untuk dengan saya aku anda dong ya itu ini".split(" "),
);

// Words that show up in many questions: they count for half.
const SOFT = new Set(["prompt", "jompt", "free", "gratis", "use", "pakai", "spec", "how", "data", "help", "price", "harga", "payment", "login"]);

export const FAQ: FaqEntry[] = [
  {
    id: "what",
    answer: "bot.f.what",
    words: [
      "what is jompt", "apa itu jompt", "about jompt", "tentang jompt", "what does jompt do", "who made jompt", "siapa pembuat",
      "who built", "siapa yang buat", "how does jompt work", "cara kerja jompt", "what is in a prompt", "isi prompt", "what is inside",
      "jompt", "pembuat", "creator", "founder", "purpose", "tujuan",
    ],
  },
  {
    id: "usePrompt",
    answer: "bot.f.usePrompt",
    words: [
      "how to use a prompt", "how do i use a prompt", "cara pakai prompt", "cara memakai prompt", "cara menggunakan prompt", "copy prompt", "copy the prompt",
      "salin prompt", "paste it", "where to paste", "tempel", "kemana ditempel", "which ai", "ai tool", "website generator", "pakai di mana",
      "v0", "lovable", "bolt", "cursor", "chatgpt", "claude", "gemini", "copilot", "paste", "copy", "salin", "gunakan", "generator",
    ],
  },
  {
    id: "free",
    answer: "bot.f.free",
    link: { href: "/pricing", label: "bot.l.pricing" },
    words: [
      "are prompts free", "is it free", "apakah gratis", "apakah prompt gratis", "free to use", "gratis atau berbayar", "paywall", "berbayar", "paid",
      "open source", "need an account", "perlu akun", "butuh akun", "do i need to pay", "harus bayar", "free", "gratis", "cost", "biaya", "license", "lisensi",
    ],
  },
  {
    id: "swap",
    answer: "bot.f.swap",
    words: [
      "brands replaced", "brand replaced", "why are brands", "mengapa brand", "kenapa brand", "photos replaced", "foto diganti", "placeholder", "sanitised",
      "sanitized", "copyright", "hak cipta", "plagiarism", "plagiat", "copy a website", "menjiplak", "logo", "original brand", "brand asli", "images",
    ],
  },
  {
    id: "spec",
    answer: "bot.f.spec",
    link: { href: "/pricing", label: "bot.l.pricing" },
    words: [
      "what is a spec", "apa itu spec", "what is spec", "what are specs", "explain spec", "jelaskan spec", "custom prd", "spec for my website",
      "spec untuk website", "specification", "spesifikasi", "spec", "specs", "spek", "prd",
    ],
  },
  {
    id: "makeSpec",
    answer: "bot.f.makeSpec",
    words: [
      "how to make a spec", "how do i make a spec", "how to create a spec", "how to generate a spec", "make a spec", "create a spec", "generate a spec",
      "cara buat spec", "cara membuat spec", "bikin spec", "buat spec", "membuat spec", "generate spec", "get a spec", "dapatkan spec", "start a spec", "mulai spec",
    ],
  },
  {
    id: "tokens",
    answer: "bot.f.tokens",
    link: { href: "/account#buy", label: "bot.l.buy" },
    words: [
      "buy tokens", "buy token", "beli token", "top up", "topup", "isi token", "how much", "berapa harga", "token price", "harga token", "token pack", "paket token",
      "pricing", "price", "harga", "subscription", "langganan", "expire", "kedaluwarsa", "payment method", "metode pembayaran", "pembayaran", "payment", "bayar",
      "pay", "qris", "gopay", "shopeepay", "visa", "mastercard", "credit card", "kartu kredit", "midtrans", "xendit", "token", "tokens", "pack", "paket",
      "discord", "bonus", "free tokens", "token gratis",
    ],
  },
  {
    id: "time",
    answer: "bot.f.time",
    words: [
      "how long does", "berapa lama", "how long", "takes too long", "terlalu lama", "kok lama", "how many minutes", "berapa menit", "how fast", "seberapa cepat",
      "minutes", "menit", "seconds", "detik", "duration", "durasi",
    ],
  },
  {
    id: "refund",
    answer: "bot.f.refund",
    link: { href: "/refund", label: "bot.l.refund" },
    words: ["refund", "pengembalian dana", "money back", "uang kembali", "cancel order", "batalkan", "dispute", "chargeback", "refunds", "pengembalian"],
  },
  {
    id: "privacy",
    answer: "bot.f.privacy",
    link: { href: "/privacy", label: "bot.l.privacy" },
    words: [
      "privacy", "privasi", "personal data", "data pribadi", "is it safe", "apakah aman", "cookies", "cookie", "keamanan", "secure", "what data", "data apa",
      "delete my data", "hapus data", "delete account", "hapus akun", "gdpr", "safe", "aman", "data safe", "data aman", "data",
    ],
  },
  {
    id: "contact",
    answer: "bot.f.contact",
    link: { href: "/contact", label: "bot.l.contact" },
    words: [
      "contact", "kontak", "contact you", "hubungi", "support", "customer service", "email", "whatsapp", "report a bug", "lapor bug", "bug", "feedback", "masukan",
      "talk to a human", "bicara dengan manusia", "request a template", "minta template", "suggest a template", "saran template", "add my site", "submit a site",
      "found a problem", "ada masalah", "error",
    ],
  },
  {
    id: "language",
    answer: "bot.f.language",
    words: [
      "language", "bahasa", "indonesian", "bahasa indonesia", "english", "inggris", "translate", "terjemah", "ganti bahasa", "change language", "switch language",
      "indonesia", "in english", "dalam bahasa",
    ],
  },
  {
    id: "live",
    answer: "bot.f.live",
    link: { href: "/templates?live=1", label: "bot.l.live" },
    words: [
      "live preview", "pratinjau langsung", "what is live preview", "apa itu live preview", "green badge", "label hijau", "screenshot", "original site", "situs asli",
      "preview", "pratinjau", "badge", "rebuilt", "dibangun ulang",
    ],
  },
  {
    id: "account",
    answer: "bot.f.account",
    link: { href: "/account", label: "bot.l.account" },
    words: [
      "sign in", "masuk", "log in", "login", "sign up", "daftar", "register", "create account", "buat akun", "my account", "akun saya", "google login", "logout",
      "log out", "keluar", "account", "akun", "password", "kata sandi",
    ],
  },
  {
    id: "download",
    answer: "bot.f.download",
    link: { href: "/account", label: "bot.l.account" },
    words: [
      "download spec", "unduh spec", "download markdown", "export", "markdown", "save my spec", "simpan spec", "copy build prompt", "build prompt", "prompt build",
      "download", "unduh",
    ],
  },
];

interface Phrase {
  toks: string[]; // stemmed
  stop: boolean[]; // which of them are filler words ("a", "the", "does")
  need: number; // how many of them are real words
  weight: number;
}
interface Compiled {
  entry: FaqEntry;
  phrases: Phrase[];
}

const COMPILED: Compiled[] = FAQ.map((entry) => ({
  entry,
  phrases: entry.words.map((w) => {
    const raw = tokens(w);
    const stop = raw.map((x) => FILLER.has(x));
    const need = stop.filter((x) => !x).length || 1;
    const weight = need > 1 ? 2 : SOFT.has(stem(raw[0])) ? 0.5 : 1;
    return { toks: raw.map(stem), stop, need, weight };
  }),
}));

// Every word that points at a topic, so the helper does not mistake "pricing" or "free" for the
// name of a template when it decides whether a message is a search.
export const FAQ_VOCAB: Set<string> = new Set(COMPILED.flatMap((c) => c.phrases.flatMap((p) => p.toks)));

// Positions of the sentence that make up this phrase, in order, skipping filler words on either
// side ("how do i use a prompt" still meets "how to use prompt"). Null when it is not there.
function phraseAt(S: string[], SS: boolean[], P: Phrase, start: number): number[] | null {
  const hit: number[] = [];
  let k = 0;
  let j = start;
  let real = 0;
  while (k < P.toks.length && j < S.length) {
    if (S[j] === P.toks[k]) {
      hit.push(j);
      if (!P.stop[k]) real++;
      k++;
      j++;
    } else if (SS[j]) j++;
    else if (P.stop[k]) k++;
    else break;
  }
  while (k < P.toks.length && P.stop[k]) k++;
  return k === P.toks.length && real === P.need ? hit : null;
}

export interface FaqMatch {
  id: FaqId;
  score: number;
}

// The topic that fits the sentence best, with a score: about 1 is a single keyword, 2 or more is
// a phrase or several keywords. Null when nothing matches.
export function matchFaq(text: string): FaqMatch | null {
  const raw = tokens(text);
  if (raw.length === 0) return null;
  const S = raw.map(stem);
  const SS = raw.map((x) => FILLER.has(x));
  let best: FaqMatch | null = null;
  for (const { entry, phrases } of COMPILED) {
    let score = 0;
    const taken = new Set<number>();
    for (const p of phrases) {
      for (let i = 0; i < S.length; i++) {
        if (SS[i] || taken.has(i)) continue;
        const hit = phraseAt(S, SS, p, i);
        if (hit && !hit.some((j) => taken.has(j))) {
          score += p.weight;
          hit.forEach((j) => taken.add(j));
          break;
        }
        if (p.toks.length === 1 && S[i].length >= 6 && closeEnough(S[i], p.toks[0])) {
          score += p.weight * 0.8;
          taken.add(i);
          break;
        }
      }
    }
    if (score > 0 && (!best || score > best.score)) best = { id: entry.id, score };
  }
  return best;
}

export const faqEntry = (id: FaqId): FaqEntry => FAQ.find((f) => f.id === id)!;
