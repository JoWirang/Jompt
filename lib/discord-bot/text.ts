// Everything the Discord bot says, in Indonesian and English. The language follows the Discord app of the
// person who typed the command (interaction.locale, e.g. "id" or "en-US"); anything unknown is Indonesian,
// because that is the server's main language. To change a text, edit it here: no other file has wording.
import { DISCORD_BONUS, PRD_FREE_TOKENS } from "@/lib/prd/config";
import { SITE } from "@/lib/site";

export type Lang = "id" | "en";

export function langOf(locale: unknown): Lang {
  if (typeof locale === "string" && /^en\b/i.test(locale)) return "en";
  return "id";
}

// Text a visitor typed, made safe to show back inside a Discord message: no markdown, no mentions, no line breaks.
export function plain(s: string, max = 60): string {
  const t = s.replace(/[\u0000-\u001f\u007f`*_~|>\\[\]<@#]/g, " ").replace(/\s+/g, " ").trim();
  return t.length > max ? t.slice(0, max - 1).trimEnd() + "…" : t;
}

export const GUIDE_TOPICS = ["token", "prompt", "rules"] as const;
export type GuideTopic = (typeof GUIDE_TOPICS)[number];

export function accountUrl(): string {
  return `${SITE.url}/account`;
}

const TEXT = {
  id: {
    moreResults: (total: number) => `Buka semua hasil (${total})`,
    more: "Hasil lainnya",
    found: (total: number, q: string, shown: number) => `Ketemu **${total}** template untuk “${q}”. ${shown} teratas:`,
    foundNoQuery: (total: number, shown: number) => `Ketemu **${total}** template. ${shown} teratas:`,
    random: (shown: number) => `${shown} template acak dari katalog Jompt:`,
    fixed: (pairs: string) => `Saya baca ${pairs}.`,
    nothing: (q: string) => `Belum ada template yang cocok dengan “${q}”. Coba kata lain, misalnya “restoran gelap”, “portfolio minimal” atau “landing page fintech”.`,
    busy: "Terlalu banyak permintaan. Tunggu semenit lalu coba lagi.",
    failed: "Ada yang salah di sisi Jompt. Coba lagi sebentar lagi.",
    unknown: "Perintah itu belum dikenal.",
    live: "Live preview",
    openCatalog: "Katalog lengkap",
    dropTitle: (n: number) => (n === 1 ? "1 template baru masuk Jompt" : `${n} template baru masuk Jompt`),
    dropMore: (n: number) => `…dan ${n} lainnya`,
    dropAll: "Lihat semua template",
    dmSent: "Panduannya sudah dikirim ke DM kamu.",
    dmClosed: "DM kamu tertutup, jadi panduannya muncul di sini saja.",
    infoTitle: "Jompt: prompt untuk meniru website pemenang award",
    infoBody:
      "Katalog prompt gratis dan open source. Pilih template, salin prompt-nya, tempel ke AI favoritmu.\n\n" +
      "• `/prompt` cari template langsung dari Discord\n" +
      "• Spec: buat spesifikasi + prompt build untuk situsmu sendiri\n" +
      `• Hubungkan Discord di ${accountUrl()} untuk bonus **+${DISCORD_BONUS} token**`,
    infoSite: "Buka Jompt",
    panelTitle: "Mulai di sini",
    panelBody: "Tiga hal yang paling sering ditanya anggota baru. Tekan tombol, jawabannya hanya terlihat olehmu.",
    btnToken: "Token Spec gratis",
    btnPrompt: "Cari prompt",
    btnRules: "Rules singkat",
    btnDm: "Kirim ke DM saya",
    btnInvited: "Diundang teman",
    guide: {
      token:
        `**Token Spec gratis**\n` +
        `1. Masuk ke ${accountUrl()} dengan akun Google.\n` +
        `2. Akun baru langsung dapat **${PRD_FREE_TOKENS} token**.\n` +
        `3. Tekan **Connect Discord** di halaman itu, izinkan, dan kamu dapat **+${DISCORD_BONUS} token** lagi (sekali per akun).\n` +
        `4. Pakai token di halaman template mana pun untuk membuat Spec.\n\n` +
        `Token tambahan berikutnya dibagikan lewat event di server ini.`,
      prompt:
        "**Cari prompt dari Discord**\n" +
        "Ketik `/prompt` lalu kata kunci, misalnya `restoran gelap`, `portfolio minimal` atau `landing page fintech`. " +
        "Kamu juga bisa memilih `tipe` dan `gaya`. Tanpa kata kunci kamu dapat template acak.\n" +
        `Hasilnya berisi judul, preview dan link ke halaman template di ${SITE.url}.`,
      rules:
        "**Rules singkat**\n" +
        "• Saling menghormati.\n" +
        "• Tidak ada spam, link mencurigakan atau mention massal; bot menyaringnya otomatis.\n" +
        "• Jangan membagikan data pribadi.\n" +
        "• Kick, ban dan naik role diputuskan manusia, bukan bot. Ada masalah? Hubungi moderator.\n" +
        "Aturan lengkap ada di channel rules.",
    },
  },
  en: {
    moreResults: (total: number) => `Open all results (${total})`,
    more: "More results",
    found: (total: number, q: string, shown: number) => `Found **${total}** templates for “${q}”. Top ${shown}:`,
    foundNoQuery: (total: number, shown: number) => `Found **${total}** templates. Top ${shown}:`,
    random: (shown: number) => `${shown} random templates from the Jompt catalog:`,
    fixed: (pairs: string) => `I read ${pairs}.`,
    nothing: (q: string) => `No template matches “${q}” yet. Try other words, for example “dark restaurant”, “minimal portfolio” or “fintech landing page”.`,
    busy: "Too many requests. Wait a minute and try again.",
    failed: "Something went wrong on Jompt's side. Please try again in a moment.",
    unknown: "That command is not known.",
    live: "Live preview",
    openCatalog: "Full catalog",
    dropTitle: (n: number) => (n === 1 ? "1 new template on Jompt" : `${n} new templates on Jompt`),
    dropMore: (n: number) => `…and ${n} more`,
    dropAll: "See all templates",
    dmSent: "The guide is in your DMs.",
    dmClosed: "Your DMs are closed, so the guide is shown here instead.",
    infoTitle: "Jompt: prompts that recreate award-winning websites",
    infoBody:
      "A free, open-source catalog of prompts. Pick a template, copy its prompt, paste it into your favourite AI.\n\n" +
      "• `/prompt` finds templates right from Discord\n" +
      "• Spec: a specification plus build prompt for your own site\n" +
      `• Connect Discord at ${accountUrl()} for **+${DISCORD_BONUS} tokens**`,
    infoSite: "Open Jompt",
    panelTitle: "Start here",
    panelBody: "The three things new members ask most. Press a button; the answer is only visible to you.",
    btnToken: "Free Spec tokens",
    btnPrompt: "Find prompts",
    btnRules: "Short rules",
    btnDm: "Send to my DMs",
    btnInvited: "A friend invited me",
    guide: {
      token:
        `**Free Spec tokens**\n` +
        `1. Sign in at ${accountUrl()} with Google.\n` +
        `2. A new account starts with **${PRD_FREE_TOKENS} tokens**.\n` +
        `3. Press **Connect Discord** on that page, allow it, and you get **+${DISCORD_BONUS} tokens** more (once per account).\n` +
        `4. Use tokens on any template page to make a Spec.\n\n` +
        `More tokens are handed out through events in this server.`,
      prompt:
        "**Find prompts from Discord**\n" +
        "Type `/prompt` and a few words, for example `dark restaurant`, `minimal portfolio` or `fintech landing page`. " +
        "You can also pick a `type` and a `style`. With no words you get random templates.\n" +
        `Results show the title, a preview and a link to the template page on ${SITE.url}.`,
      rules:
        "**Short rules**\n" +
        "• Be kind to each other.\n" +
        "• No spam, suspicious links or mass mentions; the bot filters them automatically.\n" +
        "• Do not share personal data.\n" +
        "• Kicks, bans and role promotions are decided by people, not the bot. Problem? Contact a moderator.\n" +
        "The full rules are in the rules channel.",
    },
  },
} as const;

export function strings(lang: Lang) {
  return TEXT[lang];
}
