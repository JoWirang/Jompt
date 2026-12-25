// Most of what the Discord bot says (it talks like the house cat), in Indonesian and English. The language follows the Discord app of the
// person who typed the command (interaction.locale): "id" is Indonesian, anything else is English. What everyone
// sees in a channel is Indonesian, with an "English" button (speak.ts). Forms and community answers keep their wording next to their code (community.ts, jobs.ts).
import { DISCORD_BONUS, MIN_ACCOUNT_DAYS, PRD_FREE_TOKENS } from "@/lib/prd/config";
import { SITE } from "@/lib/site";

export type Lang = "id" | "en";

export function langOf(locale: unknown): Lang {
  return typeof locale === "string" && /^id\b/i.test(locale) ? "id" : "en";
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
    moreResults: "Buka di website",
    more: "Lagi dong",
    found: (total: number, q: string, shown: number) => `### 🐾 Meong! Ketemu **${total}** template\nUntuk “${q}”, ini ${shown} teratas:`,
    foundNoQuery: (total: number, shown: number) => `### 🐾 Meong! Ketemu **${total}** template\nIni ${shown} teratas:`,
    random: (shown: number) => `### 🎲 ${shown} template acak buat kamu\nAku ambil sembarang dari katalog, pakai cakar.`,
    fixed: (pairs: string) => `-# 🐱 Aku baca ${pairs}.`,
    nothingTitle: "🙀 Belum ketemu",
    nothing: (q: string) => `Aku sudah ngubek-ngubek katalog, belum ada template yang cocok dengan “${q}”.\n\nCoba kata lain:\n- \`restoran gelap\`\n- \`portfolio minimal\`\n- \`landing page fintech\``,
    busy: "😾 Pelan-pelan, kucingnya ngos-ngosan. Tunggu semenit lalu coba lagi.",
    failed: "🙀 Ada yang salah di sisi Jompt. Coba lagi sebentar lagi.",
    unknown: "😼 Aku belum kenal perintah itu.",
    live: "🟢 Live preview",
    openCatalog: "Katalog lengkap",
    dropTitle: (n: number) => (n === 1 ? "1 template baru masuk Jompt" : `${n} template baru masuk Jompt`),
    dropSub: "Masih hangat. Silakan diterkam. 🐾",
    dropMore: (n: number) => `…dan ${n} lainnya`,
    dropAll: "Lihat semua template",
    dmSent: "📬 Panduannya sudah dikirim ke DM kamu. Meong!",
    dmClosed: "📪 DM kamu tertutup, jadi panduannya aku taruh di sini.",
    infoTitle: "🐱 Jompt: tiru website pemenang award",
    infoBody:
      "Katalog prompt gratis dan open source. Pilih template, salin prompt-nya, tempel ke AI favoritmu.\n\n" +
      "- `/prompt` cari template dari sini\n" +
      "- **Spec**: spesifikasi + prompt build untuk situsmu sendiri\n" +
      `- Connect Discord di [akun Jompt](${accountUrl()}) untuk bonus **+${DISCORD_BONUS} token**`,
    infoSite: "Buka Jompt",
    panelTitle: "🐱 Meong, selamat datang di Jompt!",
    panelBody:
      "Aku kucing penjaga rumah ini. Tekan satu tombol, jawabannya cuma kamu yang lihat.\n\n" +
      "🎟️ **Token Spec gratis**: cara dapatnya\n" +
      "🔎 **Cari prompt**: jelajahi katalog dari sini\n" +
      "📜 **Rules singkat**: sekali baca\n" +
      "📬 **Kirim ke DM**: semua panduan, buat disimpan\n" +
      "🤝 **Diundang teman**: kasih temanmu jatahnya",
    btnToken: "🎟️ Token Spec gratis",
    btnPrompt: "🔎 Cari prompt",
    btnRules: "📜 Rules singkat",
    btnDm: "📬 Kirim ke DM",
    btnInvited: "🤝 Diundang teman",
    guide: {
      token: {
        title: "🎟️ Token Spec gratis",
        body:
          `1. Masuk ke [akun Jompt](${accountUrl()}) pakai Google\n` +
          `2. Akun baru langsung dapat **${PRD_FREE_TOKENS} token**\n` +
          `3. Tekan **Connect Discord**, dapat **+${DISCORD_BONUS} token** lagi (sekali saja)\n` +
          `4. Pakai token di halaman template mana pun untuk bikin Spec\n\n` +
          `**Syarat bonus:** role Kitten dan akun Discord minimal ${MIN_ACCOUNT_DAYS} hari.\n` +
          `Token tambahan dibagikan lewat **event** di server ini. Pantau terus, meong! 🐾`,
      },
      prompt: {
        title: "🔎 Cari prompt dari Discord",
        body:
          "Ketik `/prompt` lalu yang kamu cari, misalnya:\n" +
          "- `restoran gelap`\n- `portfolio minimal`\n- `landing page fintech`\n\n" +
          "Bisa juga pilih **tipe** dan **gaya**. Kalau dikosongkan, aku ambilkan template acak. 🎲\n" +
          "Malas ngetik? Pakai tombol di channel prompt-lab.",
      },
      rules: {
        title: "📜 Rules singkat",
        body:
          "🤝 Saling menghormati\n" +
          "🚫 Tanpa spam, link mencurigakan, atau mention massal (disaring otomatis)\n" +
          "🔒 Jangan bagikan data pribadi\n" +
          "🧑‍⚖️ Kick dan ban diputuskan moderator, bukan kucing\n\n" +
          "Ada masalah? Panggil moderator. Aturan lengkap ada di channel rules.",
      },
    },
  },
  en: {
    moreResults: "Open on the website",
    more: "More, please",
    found: (total: number, q: string, shown: number) => `### 🐾 Meow! Found **${total}** templates for “${q}”\nTop ${shown}:`,
    foundNoQuery: (total: number, shown: number) => `### 🐾 Meow! Found **${total}** templates\nTop ${shown}:`,
    random: (shown: number) => `### 🎲 ${shown} random picks for you\nPawed out of the catalog at random.`,
    fixed: (pairs: string) => `-# 🐱 I read ${pairs}.`,
    nothingTitle: "🙀 Nothing yet",
    nothing: (q: string) => `I dug through the whole catalog and nothing matches “${q}”.\n\nTry other words:\n- \`dark restaurant\`\n- \`minimal portfolio\`\n- \`fintech landing page\``,
    busy: "😾 Slow down, this cat is out of breath. Wait a minute and try again.",
    failed: "🙀 Something went wrong on Jompt's side. Please try again in a moment.",
    unknown: "😼 I don't know that command.",
    live: "🟢 Live preview",
    openCatalog: "Full catalog",
    dropTitle: (n: number) => (n === 1 ? "1 new template on Jompt" : `${n} new templates on Jompt`),
    dropSub: "Fresh out of the oven. Go pounce. 🐾",
    dropMore: (n: number) => `…and ${n} more`,
    dropAll: "See all templates",
    dmSent: "📬 The guide is in your DMs. Meow!",
    dmClosed: "📪 Your DMs are closed, so here is the guide instead.",
    infoTitle: "🐱 Jompt: recreate award-winning websites",
    infoBody:
      "A free, open-source catalog of prompts. Pick a template, copy its prompt, paste it into your favourite AI.\n\n" +
      "- `/prompt` finds templates from here\n" +
      "- **Spec**: a specification plus build prompt for your own site\n" +
      `- Connect Discord on your [Jompt account](${accountUrl()}) for **+${DISCORD_BONUS} tokens**`,
    infoSite: "Open Jompt",
    panelTitle: "🐱 Meow, welcome to Jompt!",
    panelBody:
      "I'm the house cat. Press a button, the answer is only visible to you.\n\n" +
      "🎟️ **Free Spec tokens**: how to get them\n" +
      "🔎 **Find prompts**: search the catalog from here\n" +
      "📜 **Short rules**: one quick read\n" +
      "📬 **Send to my DMs**: the whole guide, to keep\n" +
      "🤝 **A friend invited me**: give your friend credit",
    btnToken: "🎟️ Free Spec tokens",
    btnPrompt: "🔎 Find prompts",
    btnRules: "📜 Short rules",
    btnDm: "📬 Send to my DMs",
    btnInvited: "🤝 A friend invited me",
    guide: {
      token: {
        title: "🎟️ Free Spec tokens",
        body:
          `1. Sign in to your [Jompt account](${accountUrl()}) with Google\n` +
          `2. A new account starts with **${PRD_FREE_TOKENS} tokens**\n` +
          `3. Press **Connect Discord** for **+${DISCORD_BONUS} tokens** more (once)\n` +
          `4. Use tokens on any template page to make a Spec\n\n` +
          `**For the bonus:** the Kitten role and a Discord account at least ${MIN_ACCOUNT_DAYS} days old.\n` +
          `More tokens drop in **events** in this server. Keep your whiskers up! 🐾`,
      },
      prompt: {
        title: "🔎 Find prompts from Discord",
        body:
          "Type `/prompt` and what you need, for example:\n" +
          "- `dark restaurant`\n- `minimal portfolio`\n- `fintech landing page`\n\n" +
          "You can also pick a **type** and a **style**. Leave it empty for random templates. 🎲\n" +
          "Don't like typing? Use the buttons in the prompt-lab channel.",
      },
      rules: {
        title: "📜 Short rules",
        body:
          "🤝 Be kind to each other\n" +
          "🚫 No spam, suspicious links or mass mentions (filtered automatically)\n" +
          "🔒 Don't share personal data\n" +
          "🧑‍⚖️ Kicks and bans are decided by moderators, not by a cat\n\n" +
          "Problem? Call a moderator. The full rules are in the rules channel.",
      },
    },
  },
} as const;

export function strings(lang: Lang) {
  return TEXT[lang];
}
