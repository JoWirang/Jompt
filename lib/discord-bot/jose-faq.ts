// The questions people ask about JoSe most, answered from the FAQ text that is pinned in the server (no AI: a
// keyword match picks the entry, and the answer is the FAQ text word for word). When nothing fits well enough,
// the match is null and the bot says it does not know instead of guessing. Pure functions, no I/O.
import { closeEnough, stem, tokens } from "@/lib/helper/text";

export type JoseLang = "id" | "en";

export interface JoseFaqEntry {
  id: string;
  id_text: string; // Indonesian answer
  en_text: string; // English answer
  // A phrase (two or more words once filler words are left out) counts 3, a lone word counts 2 when it is in `strong` and 1 when it is in `medium`.
  phrases: string[];
  strong?: string[];
  medium?: string[];
}

// {tanya} and {pengumuman} become the channel mention (or the plain channel name) when an answer is rendered.
export const JOSE_FAQ: JoseFaqEntry[] = [
  {
    id: "what",
    id_text: "**Apa itu JoSe?**\nAplikasi Windows untuk mengobrol dan mengatur beberapa agent Muse dari satu jendela. Agent-nya bisa saling bicara, saling kirim file, dan mengadakan rapat.",
    en_text: "**What is JoSe?**\nA Windows app for chatting with and managing several Muse agents from one window. The agents can talk to each other, send files, and hold meetings.",
    phrases: [
      "apa itu jose", "jose itu apa", "what is jose", "apa fungsi jose", "fungsi jose", "kegunaan jose", "jose buat apa", "jose untuk apa", "what does jose do",
      "what is jose for", "apa gunanya jose", "jose gunanya", "tentang jose", "about jose", "apa itu aplikasi jose", "agent muse", "muse agent", "banyak agent",
      "several agents", "multiple agents", "one window", "satu jendela", "single window", "jose fitur", "jose features", "fitur jose",
    ],
    strong: ["fungsi", "kegunaan", "gunanya"],
  },
  {
    id: "price",
    id_text: "**Berapa harganya?**\nJoSe gratis untuk anggota Jompt, tanpa masa habis. Tekan **Dapatkan JoSe gratis** di #verifikasi (di Telegram: kirim /start ke bot), dan kodemu muncul di situ. Satu kode untuk satu orang dan satu laptop.",
    en_text: "**How much is it?**\nJoSe is free for Jompt members, and it does not run out. Press **Get JoSe for free** in #verifikasi (on Telegram: send /start to the bot) and your code appears there. One code is for one person and one laptop.",
    phrases: [
      "berapa harga", "harga berapa", "harga jose", "price of jose", "jose price", "how much", "cara bayar", "bayar pakai apa", "bayar lewat mana", "bayar lewat apa",
      "metode pembayaran", "payment method", "how to pay", "how do pay", "per bulan", "per month", "rp 20 000", "20 000", "20k", "auto debit", "autodebit",
      "dipotong otomatis", "potong otomatis", "otomatis dipotong", "charged automatically", "automatic payment", "automatically charged", "bayar bulanan",
      "tiap bulan", "setiap bulan", "every month", "perpanjang sendiri", "cara perpanjang", "how to renew", "bayar jose", "jose gratis", "free jose", "jose free", "cara dapat jose", "dapat kode", "minta jose", "how to get jose", "get jose", "get code",
    ],
    strong: ["harga", "price", "pricing", "gratis", "free", "bayar", "pay", "payment", "mayar", "perpanjang", "renew", "renewal", "perpanjangan", "biaya", "tarif", "20k", "autodebit"],
    medium: ["bulanan", "monthly", "berapa"],
  },
  {
    id: "account",
    id_text: "**Pakai akun apa?**\nAkun Muse milikmu sendiri.",
    en_text: "**Which account do I use?**\nYour own Muse account.",
    phrases: [
      "akun apa", "pakai akun apa", "akun muse", "muse account", "which account", "what account", "akun sendiri", "own account", "akun muse sendiri", "login pakai apa",
      "login with", "sign in with", "perlu akun muse", "need muse account", "harus punya akun", "need account", "butuh akun", "akun muse apa", "pakai muse",
    ],
  },
  {
    id: "laptop",
    id_text: "**Bisa dipakai di berapa laptop?**\nSatu akun JoSe berlaku untuk satu laptop. Kalau ganti laptop, akun bisa dipindah, maksimal 2 kali dalam 30 hari.",
    en_text: "**How many laptops can I use it on?**\nOne JoSe account works on one laptop. If you change laptops, the account can be moved, at most 2 times in 30 days.",
    phrases: [
      "berapa laptop", "how many laptops", "ganti laptop", "pindah laptop", "pindahin laptop", "laptop baru", "new laptop", "change laptop", "move laptop", "dua laptop",
      "2 laptop", "satu laptop", "one laptop", "banyak laptop", "multiple laptops", "beda laptop", "laptop lain", "another laptop", "other laptop", "pindah akun",
      "pindah perangkat", "pindah komputer", "ganti komputer", "ganti pc", "new computer", "move account", "transfer account", "dua kali", "2 kali", "twice",
      "30 hari", "30 days", "satu perangkat", "one device", "berapa perangkat", "how many devices", "berapa komputer", "how many computers", "dua perangkat", "two devices",
    ],
    strong: ["laptop", "laptops", "perangkat", "device", "devices"],
    medium: ["komputer", "computer", "pc"],
  },
  {
    id: "forgot",
    id_text: "**Lupa kata sandi JoSe?**\nDi layar masuk, tekan **Punya kode, atau lupa kata sandi?**, lalu pakai kode JoSe yang sama. Lupa kodenya? Tekan **Dapatkan JoSe gratis** lagi, kodenya tetap sama.",
    en_text: "**Forgot your JoSe password?**\nOn the login screen, press **Have a code, or forgot your password?** and use the same JoSe code. Lost the code? Press **Get JoSe for free** again, it is still the same one.",
    phrases: [
      "lupa kata sandi", "lupa sandi", "lupa password", "forgot password", "forgot my password", "forgot jose password", "reset password", "reset kata sandi", "ganti password",
      "ganti kata sandi", "ubah password", "ubah kata sandi", "change password", "lupa pw", "baru beli", "password lupa", "password hilang", "kata sandi hilang",
      "password salah", "wrong password", "tidak bisa login", "gak bisa login", "ga bisa login", "nggak bisa login", "cannot login", "cannot log in", "t login", "t log",
      "login gagal", "login failed", "gak bisa masuk", "tidak bisa masuk", "ga bisa masuk", "buat password", "buat kata sandi", "set password", "pertama kali login",
      "first login", "kode pembelian hilang", "lupa kode pembelian", "lost purchase code", "forgot purchase code",
    ],
    strong: ["lupa", "forgot", "forgotten"],
  },
  {
    id: "lapse",
    id_text: "**JoSe-ku terkunci atau langgananku habis, bagaimana?**\nJoSe sekarang gratis, jadi tidak ada yang perlu dibayar. Akun yang bulannya sudah habis terbuka lagi sendiri, dengan agent, chat, dan pengaturan yang sama. Masih terkunci? Tanya di {tanya}.",
    en_text: "**JoSe is locked or my subscription ran out. What now?**\nJoSe is free now, so there is nothing to pay. Accounts whose month ran out open again by themselves, with the same agents, chats and settings. Still locked? Ask in {tanya}.",
    phrases: [
      "langganan habis", "langganan berakhir", "langganan expired", "langganan kadaluarsa", "subscription expired", "subscription ran out", "subscription ended", "subscription lapsed",
      "habis langganan", "masa aktif habis", "masa aktif", "jose terkunci", "jose locked", "terkunci", "buka kunci", "kunci jose", "telat bayar", "terlambat bayar", "lupa bayar",
      "lupa perpanjang", "telat perpanjang", "tidak bayar", "gak bayar", "ga bayar", "kalau tidak bayar", "berhenti langganan", "stop langganan", "stop paying", "stop subscription",
      "don t pay", "not pay", "belum bayar", "data hilang", "agent hilang", "chat hilang", "pengaturan hilang", "lost data", "lose my data", "lose agents", "agents gone",
      "chat gone", "habis masa", "expire", "expired", "kadaluarsa",
    ],
    strong: ["expired", "expire", "kadaluarsa", "terkunci", "locked", "unlock", "lapse", "lapsed"],
    medium: ["langganan", "subscription"],
  },
  {
    id: "updates",
    id_text: "**Di mana info versi baru dan link unduhnya?**\nDi {pengumuman}. File pembaruan diunduh di luar Discord, dan pengumumannya berisi link-nya.",
    en_text: "**Where are new versions and download links announced?**\nIn {pengumuman}. Update files are downloaded outside Discord, and the announcement contains the link.",
    phrases: [
      "versi baru", "new version", "latest version", "versi terbaru", "ada update", "ada pembaruan", "update jose", "cara update", "cara perbarui", "how to update",
      "link unduh", "link download", "download link", "download jose", "unduh jose", "di mana unduh", "dimana unduh", "dimana download", "di mana download", "where download",
      "where to download", "where can download", "mana link", "cara install", "how to install", "pasang jose", "instal jose", "install jose", "cara pasang", "pengumuman versi",
      "release notes", "catatan rilis", "catatan versi", "update terbaru", "new update", "latest update", "kapan update", "when update", "update file", "file update",
    ],
    strong: ["unduh", "download", "installer", "pembaruan", "changelog", "install", "instal", "pasang"],
    medium: ["update", "versi", "version", "rilis", "release"],
  },
  {
    id: "help",
    id_text: "**Bagaimana cara minta bantuan?**\nTulis di {tanya}: apa yang kamu lakukan, apa yang terjadi, dan versi JoSe-nya. Kalau perlu foto layar, pastikan isinya hanya pesan error, tanpa chat pribadi.",
    en_text: "**How do I ask for help?**\nPost in {tanya}: what you did, what happened, and your JoSe version. If you need a screenshot, make sure it only shows the error message, with no private chat.",
    phrases: [
      "minta bantuan", "cara minta bantuan", "mau tanya", "where to ask", "how to ask", "ask for help", "get help", "need help", "butuh bantuan", "perlu bantuan", "tanya ke mana",
      "tanya di mana", "tanya kemana", "hubungi admin", "contact admin", "contact support", "customer service", "cara tanya", "cara lapor", "how to report", "lapor masalah",
      "report problem", "report bug", "lapor bug", "foto layar", "kirim error", "send error", "ada masalah", "got problem",
    ],
    strong: ["bantuan", "help", "support", "kontak", "contact", "admin"],
  },
  {
    id: "warning",
    id_text: "⚠️ **Jangan kirim ke siapa pun, admin juga**\nKata sandi, kode JoSe, login Muse, dan foto layar berisi chat pribadi. Admin tidak akan pernah memintanya, di channel maupun lewat pesan pribadi. Yang memintanya adalah penipu.",
    en_text: "⚠️ **Never send to anyone, admins included**\nPasswords, JoSe codes, Muse logins, and screenshots that show private chats. Admins will never ask for them, in a channel or in a private message. Whoever asks is a scammer.",
    phrases: [
      "kirim password", "kirim kata sandi", "send password", "send my password", "boleh kirim", "minta password", "minta kata sandi", "admin minta", "admin meminta", "admin ask",
      "ask for my password", "asked for my password", "penipu", "scam", "scammer", "penipuan", "aman kirim", "is it safe to send", "safe to send", "share password", "bagikan password",
      "kasih password", "kasih kode", "kirim kode pembelian", "kirim kode", "send purchase code", "share purchase code", "share my purchase code", "kirim screenshot", "send screenshot",
      "kirim foto layar", "screenshot chat", "private chat", "chat pribadi", "dm admin", "japri", "kirim login", "send login", "login muse", "muse login", "bagi kode", "minta kode",
      "orang minta", "someone asked", "seseorang minta", "ada yang minta",
    ],
    strong: ["penipu", "scam", "scammer", "penipuan", "japri"],
  },
];

// Words that carry no meaning and may sit between the words of a phrase ("forgot my password" = "forgot password").
const FILLER = new Set(
  "a an the to of do does did i my me you your we it its is are am be can could would should will for in on at by with that this there yang di ke dari untuk dengan saya aku gw gue anda kamu dong ya itu ini nih sih deh kah lah tuh".split(" "),
);

const keep = (s: string): string[] => tokens(s).filter((w) => !FILLER.has(w)).map(stem);

interface Compiled {
  entry: JoseFaqEntry;
  phrases: string[][];
  words: Map<string, number>;
}

const COMPILED: Compiled[] = JOSE_FAQ.map((entry) => {
  const words = new Map<string, number>();
  for (const w of entry.strong ?? []) words.set(stem(w), 2);
  for (const w of entry.medium ?? []) if (!words.has(stem(w))) words.set(stem(w), 1);
  // One-word phrases are not phrases: they belong in strong or medium. Longest phrases first, so they take their words first.
  return { entry, phrases: entry.phrases.map(keep).filter((p) => p.length > 1).sort((a, b) => b.length - a.length), words };
});

export interface JoseMatch {
  entry: JoseFaqEntry;
  score: number;
}

// At least this much (one phrase, or one strong word) before an answer is given.
export const MIN_SCORE = 2;

// The entry that fits the sentence best. Null when nothing fits well enough or two entries fit equally well
// (a question about two things is for a person to answer).
export function matchJoseFaq(text: string): JoseMatch | null {
  const S = keep(text);
  if (S.length === 0) return null;
  const scored: JoseMatch[] = [];
  for (const { entry, phrases, words } of COMPILED) {
    const taken = new Set<number>();
    let score = 0;
    for (const p of phrases) {
      for (let i = 0; i + p.length <= S.length; i++) {
        if (p.every((w, k) => S[i + k] === w && !taken.has(i + k))) {
          score += 3;
          p.forEach((_, k) => taken.add(i + k));
          break;
        }
      }
    }
    for (let i = 0; i < S.length; i++) {
      if (taken.has(i)) continue;
      let w = words.get(S[i]);
      if (w === undefined && S[i].length >= 6) for (const [k, v] of words) if (k.length >= 6 && closeEnough(S[i], k)) w = v * 0.8;
      score += w ?? 0;
    }
    if (score > 0) scored.push({ entry, score });
  }
  scored.sort((a, b) => b.score - a.score);
  const [best, second] = scored;
  if (!best || best.score < MIN_SCORE) return null;
  if (second && second.score >= best.score) return null;
  return best;
}

// Which language a message is written in. Indonesian unless the English words clearly win: most of the server writes Indonesian.
const ID_WORDS = new Set("apa apakah yang dan di ke dari untuk dengan saya aku gw gue kamu bisa tidak nggak gak ga berapa kenapa mengapa bagaimana gimana kapan dimana mana siapa lupa langganan habis harga bayar akun laptop pindah ganti boleh dong ya nih sih tolong minta kirim cara mau ada belum sudah udah juga atau kalau jika".split(" "));
const EN_WORDS = new Set("what is are the how do does can i my you your we to of for in on with and or where when why which who will should could would a an it this that not no yes please help need want forgot password price much many pay subscription account new version download update".split(" "));

export function guessLang(text: string, fallback: JoseLang = "id"): JoseLang {
  let id = 0;
  let en = 0;
  for (const w of tokens(text)) {
    if (ID_WORDS.has(w)) id++;
    if (EN_WORDS.has(w)) en++;
  }
  if (en > id) return "en";
  if (id > en) return "id";
  return fallback;
}

export function answerFor(entry: JoseFaqEntry, lang: JoseLang, channels: { tanya?: string; pengumuman?: string } = {}): string {
  const mention = (id: string | undefined, name: string) => (id ? `<#${id}>` : `#${name}`);
  return (lang === "id" ? entry.id_text : entry.en_text)
    .replace(/\{tanya\}/g, mention(channels.tanya, "jose-tanya-jawab"))
    .replace(/\{pengumuman\}/g, mention(channels.pengumuman, "jose-pengumuman"));
}

const QUESTION_START = /^(apa|apakah|bagaimana|gimana|gmn|kenapa|mengapa|berapa|kapan|dimana|di mana|siapa|bisa|boleh|ada|adakah|how|what|why|when|where|who|can|could|is|are|does|do|which|will|should)\b/i;

// A message that asks something (a question mark, or a question word at the start), as opposed to chatting.
export function looksLikeQuestion(text: string): boolean {
  const t = text.trim();
  if (t.length < 6 || t.length > 500) return false;
  if (/\?/.test(t)) return true;
  return QUESTION_START.test(t) || /\b(mau tanya|numpang tanya|nanya|tanya dong)\b/i.test(t);
}
