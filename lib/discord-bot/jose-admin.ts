// Is JoSe Admin, the app on the owner's computer that reads the payments, running? The account server says when it last
// heard from it (`adminSeen`, milliseconds). null: it has never heard from it, as with a JoSe Admin that was started
// before it began to report; then nothing is known, and the owner is told of each new order instead, so that JoSe Admin
// can be started by hand. The owner's cards are in #pesanan-jose.
// No table: what has been said already is read from that channel.
import "server-only";
import { discord, type BotConfig, type MessageBody } from "./api";
import { guildChannels, ownerOf, textChannel } from "./jose-guild";
import { rupiah, WAIT } from "./jose-ui";
import { COLOR } from "./look";
import { ORDERS_CHANNEL } from "./names";

export const ADMIN_SILENT = 10 * 60_000;

/** True only when the server has heard from JoSe Admin before and not in the last 10 minutes. */
export const adminDown = (seen: number | null | undefined, now = Date.now()): boolean => seen != null && now - seen > ADMIN_SILENT;

export const DOWN_TITLE = "😿 JoSe Admin mati";

const ordersChannel = async (cfg: BotConfig) => textChannel(await guildChannels(cfg), ORDERS_CHANNEL)?.id ?? null;
const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");

// A card that mentions the owner. The nonce makes Discord drop a second copy when two runs are side by side.
async function ownerCard(cfg: BotConfig, channel: string, body: MessageBody, nonce: string): Promise<void> {
  const owner = await ownerOf(cfg);
  await discord("POST", `/channels/${channel}/messages`, cfg.token, {
    ...body,
    content: owner ? `<@${owner}>` : "",
    allowed_mentions: { parse: [], ...(owner ? { users: [owner] } : {}) },
    nonce: nonce.slice(0, 25),
    enforce_nonce: true,
  });
}

// A new order while the server cannot say whether JoSe Admin is running. `buyer` is already safe to show.
export async function newOrderCard(cfg: BotConfig | null, o: { order: string; buyer: string; amount: number; renew: boolean; topup?: boolean }): Promise<void> {
  if (!cfg) return;
  try {
    const channel = await ordersChannel(cfg);
    if (!channel) return;
    await ownerCard(
      cfg,
      channel,
      {
        embeds: [
          {
            title: "🐾 Pesanan baru: pastikan JoSe Admin nyala",
            color: COLOR,
            fields: [
              { name: "Pembeli", value: o.buyer, inline: true },
              { name: "Jumlah", value: rupiah("id", o.amount), inline: true },
              { name: "Jenis", value: o.topup ? "👛 Isi saldo" : o.renew ? "🔁 Perpanjang 1 bulan" : "🛒 Beli baru, 1 bulan", inline: true },
            ],
            footer: { text: "Belum tentu dibayar. Kalau uangnya masuk dan JoSe Admin sedang jalan, kodenya terkirim sendiri." },
          },
        ],
      },
      `n${o.order}`,
    );
  } catch (err) {
    console.error("JoSe owner could not be told of a new order", why(err));
  }
}

interface Posted {
  id: string;
  author?: { bot?: boolean };
  embeds?: { title?: string }[];
}

// This copy of the Worker has seen or posted the card that says JoSe Admin is off.
let warned = false;

/** Every minute, with what the server said: one card when JoSe Admin goes silent, one when it is back. While all is
 *  well the channel is only looked at every 10th minute. */
export async function watchAdmin(cfg: BotConfig, seen: number | null | undefined, now = Date.now()): Promise<"skipped" | "down" | "up"> {
  if (seen == null) return "skipped";
  const down = adminDown(seen, now);
  if (down && warned) return "down";
  if (!down && !warned && new Date(now).getUTCMinutes() % 10 !== 0) return "up";
  const channel = await ordersChannel(cfg);
  if (!channel) return "skipped";
  const recent = await discord<Posted[]>("GET", `/channels/${channel}/messages?limit=100`, cfg.token);
  const open = recent.find((m) => m.author?.bot && m.embeds?.some((e) => e.title === DOWN_TITLE));
  if (down) {
    if (!open) {
      const since = `Terakhir terdengar <t:${Math.floor(seen / 1000)}:R>.`;
      await ownerCard(
        cfg,
        channel,
        {
          embeds: [
            {
              title: DOWN_TITLE,
              description: `${since} Selama mati, pembayaran tidak terbaca dan kode tidak terkirim. Nyalakan JoSe Admin di komputermu.`,
              color: WAIT,
            },
          ],
        },
        `a${Math.floor(seen / 1000)}`,
      );
    }
    warned = true;
    return "down";
  }
  if (open) {
    // The old card stops counting as open, and a new message says it is over: an edit would not notify.
    await ownerCard(cfg, channel, { embeds: [{ title: "😸 Meong! JoSe Admin aktif lagi", description: "Cek juga kartu pesanan yang belum terkirim.", color: COLOR }] }, `u${open.id}`);
    await discord("PATCH", `/channels/${channel}/messages/${open.id}`, cfg.token, { embeds: [{ title: "😸 JoSe Admin sempat mati", color: COLOR }] });
  }
  warned = false;
  return "up";
}

export const resetAdminWatch = () => {
  warned = false;
}; // for the checks
