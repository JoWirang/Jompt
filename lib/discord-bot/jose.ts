// The JoSe area of the server, interaction side:
//   /rilis   only the server owner. A form (version, what is new in Indonesian and English, download link) turns
//            into a private preview with Send and Cancel buttons. Send posts the announcement in #jose-pengumuman.
//   /tanya   answers a question about JoSe from the FAQ text, or says it does not know (and calls the owner when
//            asked in a JoSe channel). No AI: see jose-faq.ts.
// The channel scan (free-text questions, secret deletion) is in jose-scan.ts.
import "server-only";
import { botConfig, discord, postMessage, type BotConfig, type Embed, type MessageBody } from "./api";
import { record } from "./audit";
import { field, modal, safeLink } from "./community";
import { guildChannels, ownerOf, textChannel, type GuildChannel } from "./jose-guild";
import { menuComponent, menuDeferral } from "./jose-menu";
import { freeComponent, freeDeferral } from "./jose-get";
import { RELEASE_BUTTON, releaseEnglishReply } from "./jose-release";
import { SWITCH, switchComponent } from "./jose-switch";
import { ENGLISH_BUTTON, englishComponent } from "./english";
import { COLOR } from "./look";
import { verifyComponent, verifyDeferral, verifyModal } from "./jose-verify";
import { answerFor, guessLang, matchJoseFaq, type JoseLang } from "./jose-faq";
import { canonicalCommand, isJoseName, JOSE, slug } from "./names";
import { optionValue, userIdOf } from "./search";
import { plain, type Lang } from "./text";
import type { Interaction } from "./types";
import { announceTelegram } from "@/lib/telegram-bot/announce";
import { tgStore } from "@/lib/telegram-bot/store";
import * as db from "./store";

const BLUE = 0x4f8cff;
// scripts/check-discord-bot.ts points this at an in-memory table; in the Worker it stays empty (the real database).
export const joseHooks: { q?: db.Q } = {};
const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);

// Answers that may mention people (the owner) need their own allowed_mentions, so they are built here and not by reply().
function say(data: MessageBody, ephemeral: boolean, users: string[] = []) {
  return { type: 4, data: { ...data, allowed_mentions: { parse: [] as string[], ...(users.length ? { users } : {}) }, ...(ephemeral ? { flags: 64 } : {}) } };
}

// ---- who is the owner, which channel is which (jose-guild.ts) ----

export { ownerOf, textChannel, type GuildChannel };

async function findChannel(cfg: BotConfig, name: string): Promise<GuildChannel | undefined> {
  return textChannel(await guildChannels(cfg), name);
}

// ---- the announcement ----

// "- a\n* b\nc" becomes "• a\n• b\n• c"
export function bullets(text: string): string {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim().replace(/^[-*•]\s+/, ""))
    .filter(Boolean)
    .map((l) => `• ${l}`)
    .join("\n");
}

// The words of an announcement: one embed in Indonesian and one in English (only when it was written). The channel
// gets the Indonesian one, with an "English" button for the other (channelBody); Telegram gets both.
export function announcementBody(version: string, newsId: string, newsEn: string, link: string | null): MessageBody {
  const embeds: Embed[] = [
    {
      title: `😸 Meong! JoSe ${version} sudah tersedia`,
      description: bullets(newsId) + (link ? `\n\n⬇️ **Unduh:** ${link}` : ""),
      color: BLUE,
      footer: { text: "🇮🇩 Admin tidak pernah meminta kata sandi atau kode JoSe." },
    },
  ];
  if (newsEn.trim()) {
    embeds.push({
      title: `😸 Meow! JoSe ${version} is out`,
      description: bullets(newsEn) + (link ? `\n\n⬇️ **Download:** ${link}` : ""),
      color: BLUE,
      footer: { text: "🇬🇧 Admins never ask for passwords or JoSe codes." },
    });
  }
  return { embeds };
}

export function channelBody(body: MessageBody, draft: number): MessageBody {
  const [indonesian, english] = body.embeds ?? [];
  return { embeds: indonesian ? [indonesian] : [], components: english ? [{ type: 1, components: [{ type: 2, style: 2, label: "English", custom_id: `jose:news:${draft}` }] }] : [] };
}

export const NEWS_BUTTON = /^jose:news:(\d{1,9})$/;

// "English" under a /rilis announcement: the English card, to whoever pressed it.
async function newsEnglish(draft: number) {
  const body = await db.joseDraftBody(draft, joseHooks.q).catch(() => null);
  const english = body?.embeds?.[1] as Embed | undefined;
  return say(english ? { embeds: [english] } : { content: "Could not load this right now. Try again in a moment." }, true);
}

const SEND_BUTTON = (id: number, lang: Lang) => ({
  type: 1,
  components: [
    { type: 2, style: 3, label: T(lang, "✅ Kirim", "✅ Send"), custom_id: `jose:rilis:send:${id}` },
    { type: 2, style: 4, label: T(lang, "🗑️ Batal", "🗑️ Cancel"), custom_id: `jose:rilis:cancel:${id}` },
  ],
});

async function isOwner(i: Interaction, cfg: BotConfig | null): Promise<boolean> {
  const uid = userIdOf(i);
  return Boolean(uid && uid === (await ownerOf(cfg)));
}
const notOwner = (lang: Lang) => say({ content: T(lang, "😼 Cuma owner server ini yang bisa pakai ini.", "😼 Only the owner of this server can use this.") }, true);

// /rilis: the form (answered at once, a form cannot be deferred).
async function rilisCommand(i: Interaction, lang: Lang) {
  const cfg = botConfig();
  if (!(await isOwner(i, cfg))) return notOwner(lang);
  return modal("jose:m:rilis", T(lang, "Umumkan versi JoSe", "Announce a JoSe version"), [
    { id: "version", label: T(lang, "Versi", "Version"), placeholder: "1.2.0", max: 20 },
    { id: "news_id", label: T(lang, "Apa yang baru (Indonesia)", "What is new (Indonesian)"), placeholder: T(lang, "Satu hal per baris", "One item per line"), long: true, max: 900 },
    { id: "news_en", label: T(lang, "Apa yang baru (English)", "What is new (English)"), placeholder: T(lang, "Boleh kosong: hanya Indonesia yang dikirim", "Optional: leave empty to send Indonesian only"), long: true, max: 900, required: false },
    { id: "link", label: T(lang, "Link unduh (https://…)", "Download link (https://…)"), placeholder: "https://", max: 200, required: false },
  ]);
}

// The form was filled in: save a draft and show it, privately, exactly as it will be posted.
async function rilisSubmit(i: Interaction, lang: Lang) {
  const cfg = botConfig();
  const uid = userIdOf(i);
  if (!uid || !cfg || !(await isOwner(i, cfg))) return notOwner(lang);
  const version = plain(field(i, "version"), 20).replace(/^jose\s+/i, "").replace(/^v(?=\d)/i, "");
  const newsId = field(i, "news_id");
  const newsEn = field(i, "news_en");
  const rawLink = field(i, "link");
  const link = rawLink ? safeLink(rawLink) : null;
  if (!version || !newsId) return say({ content: T(lang, "😿 Versi dan bagian Indonesia wajib diisi.", "😿 The version and the Indonesian part are required.") }, true);
  if (rawLink && !link) return say({ content: T(lang, "😿 Link unduh harus diawali https:// dan berupa alamat web yang benar.", "😿 The download link must start with https:// and be a real web address.") }, true);

  const body = announcementBody(version, newsId, newsEn, link);
  const draft = await db.addJoseDraft(uid, version, body, joseHooks.q);
  const channel = await findChannel(cfg, JOSE.announce).catch(() => undefined);
  const where = channel ? `<#${channel.id}>` : `#${JOSE.announce}`;
  const warnings = [
    channel ? "" : T(lang, `\n⚠️ Channel ${where} belum ketemu atau bot tidak bisa melihatnya. Cek izin bot di channel itu sebelum menekan Kirim.`, `\n⚠️ The channel ${where} was not found, or the bot cannot see it. Check the bot's permissions there before pressing Send.`),
    newsEn.trim() ? "" : T(lang, "\n⚠️ Bagian English kosong, hanya versi Indonesia yang terkirim.", "\n⚠️ The English part is empty, so only the Indonesian version is sent."),
    link ? "" : T(lang, "\nℹ️ Tidak ada link unduh di pengumuman ini.", "\nℹ️ This announcement has no download link."),
  ].join("");
  return say(
    {
      content: T(lang, `👀 **Pratinjau**: belum terkirim. Tekan **Kirim** untuk memasangnya di ${where}. Berlaku 24 jam.${warnings}`, `👀 **Preview**: not sent yet. Press **Send** to post it in ${where}. Valid for 24 hours.${warnings}`),
      embeds: channelBody(body, draft).embeds,
      components: [...(channelBody(body, draft).components ?? []), SEND_BUTTON(draft, lang)],
    },
    true,
  );
}

// Send and Cancel. The answer replaces the preview (type 7); a refusal is a private note.
async function rilisPress(action: "send" | "cancel", id: number, i: Interaction, lang: Lang) {
  const cfg = botConfig();
  const uid = userIdOf(i);
  const done = (content: string) => ({ type: 7, data: { content, embeds: [], components: [], allowed_mentions: { parse: [] as string[] } } });
  if (!uid || !cfg || !(await isOwner(i, cfg))) return notOwner(lang);

  if (action === "cancel") {
    const ok = await db.cancelJoseDraft(id, uid, joseHooks.q);
    return done(ok ? T(lang, "🗑️ Dibatalkan. Tidak ada yang dikirim.", "🗑️ Cancelled. Nothing was sent.") : T(lang, "⚠️ Draf ini sudah dikirim atau dibatalkan.", "⚠️ This draft was already sent or cancelled."));
  }

  const draft = await db.claimJoseDraft(id, uid, joseHooks.q);
  if (!draft) return done(T(lang, "⚠️ Draf ini sudah dikirim, dibatalkan, atau lewat 24 jam. Buat lagi dengan /rilis.", "⚠️ This draft was already sent, cancelled, or is older than 24 hours. Make a new one with /rilis."));
  try {
    const channel = await findChannel(cfg, JOSE.announce);
    if (!channel) throw new Error("channel not found");
    const sent = await postMessage(cfg.token, channel.id, channelBody(draft.body as MessageBody, id));
    await db.finishJoseDraft(id, "sent", sent.id, joseHooks.q);
    await record("jose-rilis", uid, `JoSe ${draft.version}`, `📣 <@${uid}> announced JoSe ${draft.version} in <#${channel.id}>`, joseHooks.q).catch(() => undefined);
    // The same news for the Telegram group, when there is one. Its failure does not undo the Discord post.
    const telegram = await announceTelegram(draft.body as MessageBody);
    // So that the bot's own news of this version does not follow it into the group.
    if (telegram === "sent") await tgStore().newsSent(draft.version).catch(() => undefined);
    const also = telegram === "sent" ? T(lang, " Grup Telegram juga.", " The Telegram group too.") : telegram === "failed" ? T(lang, " Tapi ke grup Telegram gagal, kirim sendiri di sana.", " Sending to the Telegram group failed, post it there yourself.") : "";
    return done(T(lang, `✅ Terkirim ke <#${channel.id}>.`, `✅ Sent to <#${channel.id}>.`) + also);
  } catch (err) {
    // Put the draft back so that Send can be pressed again once the problem is fixed.
    await db.finishJoseDraft(id, "draft", null, joseHooks.q).catch(() => undefined);
    console.error("JoSe announcement failed", err instanceof Error ? err.message : err);
    return say({ content: T(lang, `😿 Gagal mengirim: channel #${JOSE.announce} tidak ketemu atau bot belum boleh menulis di sana. Draf masih ada, tekan Kirim lagi setelah izinnya beres.`, `😿 Could not send: the channel #${JOSE.announce} was not found or the bot may not write there yet. The draft is still here, press Send again once the permissions are fixed.`) }, true);
  }
}

// ---- /tanya ----

const FAQ_NOTE = { id: "🐾 Jawaban otomatis dari teks FAQ. Salah atau kurang? Tunggu admin.", en: "🐾 Automatic answer from the FAQ text. Wrong or missing something? Wait for an admin." };

// The FAQ answer as a card: the question in bold at the top of the text becomes the title.
export function faqReply(question: string, lang: JoseLang, channels: { tanya?: string; pengumuman?: string } = {}): { embeds: Embed[] } | null {
  const hit = matchJoseFaq(question);
  if (!hit) return null;
  const lines = answerFor(hit.entry, lang, channels).split("\n");
  const title = /^\*\*(.+)\*\*$/.exec(lines[0])?.[1];
  return { embeds: [{ title: `😺 ${title ?? "JoSe"}`, description: (title ? lines.slice(1) : lines).join("\n"), color: COLOR, footer: { text: FAQ_NOTE[lang] } }] };
}

export const unknownText = (lang: JoseLang, owner: string | null) =>
  lang === "id"
    ? `🙀 Meong, aku belum punya jawabannya di FAQ, dan aku tidak mau menebak.${owner ? ` <@${owner}>, tolong bantu ya.` : ""}`
    : `🙀 Meow, I do not have an answer for that in the FAQ, and I do not want to guess.${owner ? ` <@${owner}>, could you help?` : ""}`;

async function tanyaCommand(i: Interaction, lang: Lang) {
  const raw = optionValue(i, "question");
  const question = typeof raw === "string" ? raw.slice(0, 300).trim() : "";
  const language = guessLang(question, lang);
  const inJose = isJoseName(i.channel?.name);
  const answer = question ? faqReply(question, language) : null;
  if (answer) return say(answer, !inJose);
  if (!inJose) {
    return say({ content: T(language, `🙀 Meong, aku belum punya jawabannya di FAQ, dan aku tidak mau menebak. Tanyakan di #${JOSE.qa}, nanti admin yang menjawab.`, `🙀 Meow, I do not have an answer for that in the FAQ, and I do not want to guess. Ask in #${JOSE.qa} and an admin will answer.`) }, true);
  }
  const owner = await ownerOf(botConfig());
  return say({ content: unknownText(language, owner) }, false, owner ? [owner] : []);
}

// ---- routing from commands.ts ----

export async function joseCommand(i: Interaction, lang: Lang): Promise<unknown | null> {
  const name = canonicalCommand(i.data?.name);
  if (name === "rilis") return rilisCommand(i, lang);
  if (name === "tanya") return tanyaCommand(i, lang);
  return null;
}

export async function joseComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const news = NEWS_BUTTON.exec(i.data?.custom_id ?? "")?.[1];
  if (news) return newsEnglish(Number(news));
  const hello = await englishComponent(i);
  if (hello) return hello;
  const english = RELEASE_BUTTON.exec(i.data?.custom_id ?? "")?.[1];
  if (english) return releaseEnglishReply(english);
  const m = /^jose:rilis:(send|cancel):(\d{1,9})$/.exec(i.data?.custom_id ?? "");
  return m ? rilisPress(m[1] as "send" | "cancel", Number(m[2]), i, lang) : ((await switchComponent(i)) ?? (await menuComponent(i, lang)) ?? (await freeComponent(i, lang)) ?? verifyComponent(i, lang));
}

export async function joseModal(i: Interaction, lang: Lang): Promise<unknown | null> {
  return i.data?.custom_id === "jose:m:rilis" ? rilisSubmit(i, lang) : verifyModal(i, lang);
}

// The deferral that fits each of these (see defer.ts): /rilis answers with a form at once, so it is not deferred.
export const joseDeferral = {
  command: (name: string, i: Interaction) => (name === "tanya" ? { type: 5 as const, ephemeral: !isJoseName(i.channel?.name) } : null),
  component: (id: string) => (/^jose:rilis:(send|cancel):\d{1,9}$/.test(id) ? { type: 6 as const, ephemeral: false } : RELEASE_BUTTON.test(id) || NEWS_BUTTON.test(id) || ENGLISH_BUTTON.test(id) ? { type: 5 as const, ephemeral: true } : SWITCH.test(id) ? { type: 6 as const, ephemeral: false } : (menuDeferral(id) ?? freeDeferral(id) ?? verifyDeferral.component(id))),
  modal: (id: string) => (id === "jose:m:rilis" ? { type: 5 as const, ephemeral: true } : verifyDeferral.modal(id)),
};
