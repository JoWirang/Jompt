// The owner's cards about the Telegram shop, posted in the Discord channel #pesanan-jose, so that there is one place
// to look for both shops.
import "server-only";
import { botConfig, discord, type MessageBody } from "@/lib/discord-bot/api";
import { orderOn, type Stored } from "@/lib/discord-bot/jose-deliver";
import { guildChannels, ownerOf, textChannel } from "@/lib/discord-bot/jose-guild";
import { button, row, rupiah, WAIT } from "@/lib/discord-bot/jose-ui";
import { ORDERS_CHANNEL } from "@/lib/discord-bot/names";
import type { Lang } from "@/lib/discord-bot/text";

// "Uang masuk, kirim" and "Kirim kode baru" for a Telegram order (handled in owner.ts).
export const TG_ORDER_BUTTON = /^jose:tg:(ok|new):(id|en):([\w-]{1,64})$/;

interface Card {
  name: string; // the buyer's Telegram display name
  kind: "n" | "r" | "t";
  order: string;
}

// The name is written by the buyer: no markdown, no mentions, no links.
export const cardName = (name: string): string => name.replace(/[*_~`|<>@#[\]()\\:/]/g, "").replace(/\s+/g, " ").trim().slice(0, 64) || "tanpa nama";

const fields = (c: Card, amount: number | null) => [
  { name: "Pembeli", value: `${cardName(c.name)} (Telegram)`, inline: true },
  ...(amount === null ? [] : [{ name: "Jumlah", value: rupiah("id", amount), inline: true }]),
  { name: "Jenis", value: c.kind === "t" ? "👛 Isi saldo" : c.kind === "r" ? "🔁 Perpanjang 1 bulan" : "🛒 Beli baru, 1 bulan", inline: true },
];

async function post(build: (owner: string | null) => MessageBody, nonce: string, once?: string): Promise<boolean> {
  const cfg = botConfig();
  if (!cfg) return false;
  try {
    const channel = textChannel(await guildChannels(cfg), ORDERS_CHANNEL);
    if (!channel) return false;
    if (once) {
      const messages = await discord<Stored[]>("GET", `/channels/${channel.id}/messages?limit=100`, cfg.token);
      if (messages.some((m) => orderOn(m, TG_ORDER_BUTTON) === once)) return true;
    }
    const owner = await ownerOf(cfg);
    await discord("POST", `/channels/${channel.id}/messages`, cfg.token, {
      ...build(owner),
      content: owner ? `<@${owner}>` : "",
      allowed_mentions: { parse: [], ...(owner ? { users: [owner] } : {}) },
      nonce: nonce.slice(0, 25),
      enforce_nonce: true,
    });
    return true;
  } catch (err) {
    console.error("JoSe owner could not be told about a Telegram sale", err instanceof Error ? err.message : err);
    return false;
  }
}

// Orders whose card is being posted right now.
const posting = new Set<string>();

// "I have paid" with nothing seen: one card per order.
export async function notSeenCard(c: Card & { amount: number | null; lang: Lang }): Promise<boolean> {
  if (posting.has(c.order)) return true;
  posting.add(c.order);
  try {
    return await post(
      () => ({
        embeds: [
          {
            title: "🙀 Telegram: pembeli bilang sudah bayar, uangnya belum terbaca",
            color: WAIT,
            fields: fields(c, c.amount),
            footer: { text: "Kalau JoSe Admin membaca pembayarannya, kodenya terkirim sendiri. Tekan Uang masuk, kirim hanya kalau kamu sendiri sudah melihat uang sejumlah itu masuk." },
          },
        ],
        components: [row(button(3, "💰 Uang masuk, kirim", `jose:tg:ok:${c.lang}:${c.order}`))],
      }),
      `t${c.order}`,
      c.order,
    );
  } finally {
    posting.delete(c.order);
  }
}

// Paid, but the buyer blocked the bot, so the code cannot be sent.
export async function blockedCard(c: Card): Promise<boolean> {
  return post(
    () => ({
      embeds: [
        {
          title: c.kind === "t" ? "😿 Telegram: saldo sudah masuk, tapi pembelinya belum bisa dikabari" : "😿 Telegram: sudah dibayar, tapi kodenya belum sampai",
          description: "Pembeli memblokir bot, atau akunnya sudah dihapus.",
          color: WAIT,
          fields: fields(c, null),
          footer: { text: "Bot mencoba lagi tiap menit. Kodenya terkirim sendiri kalau pembeli membuka blokirnya." },
        },
      ],
    }),
    `b${c.order}`,
  );
}
