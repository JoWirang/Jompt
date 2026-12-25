// A new version of JoSe, told in the Telegram group by the bot itself: the Telegram side of
// lib/discord-bot/jose-release.ts, with the same words. The group gets Indonesian; "English" opens the private chat
// with the bot, which answers there in English. The account server counts Telegram apart from Discord. A bot cannot
// read a Telegram group's history, so a version is noted in the database (table telegram_news) before it is sent and
// never sent twice. Run by the cron trigger every 10 minutes (worker.ts, /api/telegram/release).
//
// Off until JOSE_RELEASE_TELEGRAM is "on" (wrangler.jsonc "vars").
import "server-only";
import { botConfig } from "@/lib/discord-bot/api";
import { readRelease, tellOwnerOnce, type Release } from "@/lib/discord-bot/jose-release";
import { telegramDoor, type BotTelegram } from "./akun";
import { botToken, esc, tg, TelegramError } from "./api";
import { botUsername } from "./group";
import { tgStore } from "./store";
import { getButton, getLink, groupName, keyboard, type Button } from "./ui";

export const telegramNewsOn = (): boolean => (process.env.JOSE_RELEASE_TELEGRAM ?? "").trim().toLowerCase() === "on";

const bulleted = (lines: string[]): string => lines.map((l) => `• ${esc(l.replace(/\*\*/g, ""))}`).join("\n");

// Telegram takes 4096 characters. Too long: without formatting, so that no tag is cut in half.
const fit = (text: string): string => (text.length <= 4096 ? text : `${text.replace(/<\/?[bi]>/g, "").slice(0, 4000).replace(/&[a-z]*$/, "")}…`);

export const telegramReleaseText = (r: Release): string =>
  fit(
    [
      `<b>JoSe ${r.version} sudah ada</b>`,
      "",
      "<b>Yang baru</b>",
      bulleted(r.notes.id),
      "",
      "<b>Cara memperbarui</b>",
      "1. Unduh file setup-nya, lalu buka.",
      "2. Ikuti sampai selesai. JoSe yang sedang terbuka ditutup sendiri.",
      "",
      'Login Muse, chat, dan pengaturan kamu tetap ada. Kalau Windows menampilkan "Windows protected your PC", klik <b>More info</b>, lalu <b>Run anyway</b>.',
      "Belum punya JoSe? Ambil kodenya gratis lewat tombol di bawah.",
    ].join("\n"),
  );

export const telegramReleaseEnglishText = (r: Release): string =>
  fit(
    [
      `<b>JoSe ${r.version} is here</b>`,
      "",
      "<b>What's new</b>",
      bulleted(r.notes.en),
      "",
      "<b>How to update</b>",
      "1. Download the setup file and open it.",
      "2. Follow it to the end. A JoSe that is open closes by itself.",
      "",
      'Your Muse logins, chats and settings stay. If Windows shows "Windows protected your PC", click <b>More info</b>, then <b>Run anyway</b>.',
      "No JoSe yet? Get your free code with the button below.",
    ].join("\n"),
  );

// What "English" opens the private chat with: "/start rilis-en-1-2-1". Such a word may hold no dots.
const START = /^\/start(?:@\w+)?\s+rilis-en-(\d{1,4}(?:-\d{1,4}){1,3})(?=\s|$)/i;
export const askedVersion = (text: string): string | null => START.exec(text)?.[1].replace(/-/g, ".") ?? null;

export const telegramReleaseKeyboard = (r: Release, bot: string) =>
  keyboard(
    [
      { text: "Unduh JoSe", style: "primary", url: r.download },
      { text: "English", url: `https://t.me/${bot}?start=rilis-en-${r.version.replace(/\./g, "-")}` },
    ] as Button[],
    [{ text: "🎁 Dapatkan JoSe gratis", style: "success", url: getLink(bot) }],
  );

const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");
const NOT_NOW = "Could not load this right now. Try again in a moment.";

// The English news in the private chat, of this version or an older one.
export async function sendEnglishNews(chat: number, version: string): Promise<void> {
  let release: Release | null = null;
  try {
    release = readRelease(await telegramDoor()?.releaseNotes({ version }));
  } catch (err) {
    console.error("JoSe release notes could not be read", err instanceof Error ? err.name : "error");
  }
  if (!release) return void (await tg("sendMessage", { chat_id: chat, text: NOT_NOW }));
  const reply_markup = keyboard([{ text: "Download JoSe", style: "primary", url: release.download }], [getButton("en")]);
  await tg("sendMessage", { chat_id: chat, text: telegramReleaseEnglishText(release), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup });
}

// ---- the scheduled run ----

export interface TelegramNewsResult {
  status: "off" | "skipped" | "nothing" | "sent" | "already" | "unsure" | "failed";
  version?: string;
  sent: number;
  errorCount: number;
  errors: string[];
}

// The owner is told in a private message on Discord, once.
async function warnOwner(version: string, what: string): Promise<void> {
  const cfg = botConfig();
  if (!cfg) return;
  await tellOwnerOnce(cfg, `⚠️ Pengumuman JoSe ${version} di Telegram belum terkirim.`, what).catch((err) => console.error("Owner notice failed", why(err)));
}

export async function telegramReleaseRun(door: BotTelegram | null = telegramDoor()): Promise<TelegramNewsResult> {
  const out: TelegramNewsResult = { status: "off", sent: 0, errorCount: 0, errors: [] };
  if (!telegramNewsOn()) return out;
  const group = groupName();
  if (!group || !botToken()) return { ...out, status: "skipped" };
  const fail = (what: string, err: unknown) => {
    out.status = "failed";
    out.errorCount++;
    out.errors.push(`${what}: ${why(err)}`.slice(0, 200));
  };

  let release: Release | null = null;
  try {
    if (!door) throw new Error("the JOSE_TELEGRAM binding is missing");
    const answer = await door.releaseToTell();
    if (!answer) return { ...out, status: "nothing" };
    release = readRelease(answer);
    if (!release) throw new Error("the answer of releaseToTell is not as agreed");
  } catch (err) {
    fail("releaseToTell", err);
    return out;
  }
  const version = release.version;
  out.version = version;

  try {
    // Before the claim, so that a failure here leaves the version free.
    const bot = await botUsername();
    const claim = await tgStore().claimNews(version);
    if (claim === "unsure") {
      // Sent once with no answer from Telegram: it may be there. Never sent again without the owner.
      out.status = "unsure";
      await warnOwner(version, "Telegram tidak menjawab waktu dikirim, jadi bisa saja sudah masuk. Cek grupnya.");
      return out;
    }
    if (claim === "sent") out.status = "already";
    else {
      try {
        await tg("sendMessage", { chat_id: `@${group}`, text: telegramReleaseText(release), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: telegramReleaseKeyboard(release, bot) });
      } catch (err) {
        // A refusal means nothing was sent: the next run tries again.
        const code = err instanceof TelegramError ? err.code : 0;
        if (code > 0) await tgStore().freeNews(version);
        if (code === 400 || code === 403) await warnOwner(version, `Telegram menolak (${code}). Cek bot masih admin di grup. Setelah itu beres, bot mengirimnya sendiri.`);
        throw err;
      }
      out.status = "sent";
      out.sent = 1;
      // When this fails the report below still stops the server from asking again.
      await tgStore().newsSent(version).catch((err) => console.error("JoSe Telegram news could not be noted", why(err)));
    }
  } catch (err) {
    fail("announcement", err);
    return out;
  }

  try {
    await door.releaseTold({ version });
  } catch (err) {
    fail("releaseTold", err);
  }
  return out;
}

// What would be sent, for the owner to read. It only reads at the account server and sends nothing.
export async function telegramReleasePreview(version?: string, door: BotTelegram | null = telegramDoor()): Promise<Record<string, unknown>> {
  if (!door) return { error: "the JOSE_TELEGRAM binding is missing" };
  const waiting = await door.releaseToTell();
  const release = readRelease(version ? await door.releaseNotes({ version }) : waiting);
  const state = { on: telegramNewsOn(), group: groupName(), waiting: waiting ? waiting.version : null };
  if (!release) return { ...state, error: "no version to show, or the answer is not as agreed" };
  return { ...state, version: release.version, download: release.download, text: telegramReleaseText(release), english: telegramReleaseEnglishText(release) };
}
