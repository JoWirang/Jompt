// The owner's "Uang masuk, kirim" (and "Kirim kode baru") on the card of a Telegram order in #pesanan-jose.
import "server-only";
import { botConfig } from "@/lib/discord-bot/api";
import { memberOf } from "@/lib/discord-bot/jose-connect";
import { ownerOf } from "@/lib/discord-bot/jose-guild";
import { button, row } from "@/lib/discord-bot/jose-ui";
import { reply } from "@/lib/discord-bot/search";
import type { Lang } from "@/lib/discord-bot/text";
import type { Interaction } from "@/lib/discord-bot/types";
import { telegramDoor } from "./akun";
import { deliverTelegram, type TgDelivery } from "./deliver";

const say = (content: string) => reply({ content }, true);
const update = (i: Interaction, line: string, components: unknown[]) => ({ type: 7, data: { content: `${i.message?.content ?? ""}\n${line}`.slice(-2000), components, allowed_mentions: { parse: [] } } });

export async function telegramOwnerPress(i: Interaction, action: "ok" | "new", lang: Lang, order: string) {
  const cfg = botConfig();
  const presser = memberOf(i, cfg);
  const owner = cfg ? await ownerOf(cfg) : null;
  // The private channel is not enough: whoever gets past this line gets JoSe for free.
  if (!cfg || !presser || !owner || presser !== owner) return say("😼 Cuma pemilik server yang bisa menekan tombol ini.");

  let result: "done" | "held" | "unknown" | null = null;
  try {
    result = (await telegramDoor()?.confirmSale({ order, ...(action === "new" ? { asNew: true } : {}) }))?.result ?? null;
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (!result) return say("Server JoSe tidak menjawab. Tekan lagi sebentar lagi.");
  if (result === "unknown") return update(i, "⌛ Pesanan ini sudah lewat 90 hari, tidak bisa dikirim dari sini.", []);
  if (result === "held") {
    return update(i, "⚠️ Bulannya tidak bisa ditambahkan ke akun mana pun. Pembeli belum dikirimi apa pun. Tekan **Kirim kode baru** kalau mau mengirim kode.", [row(button(1, "Kirim kode baru", `jose:tg:new:${lang}:${order}`))]);
  }
  let delivery: TgDelivery | null = null;
  try {
    delivery = await deliverTelegram({ first: order, keepCard: order });
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (delivery?.blocked.includes(order)) return update(i, "⚠️ Uangnya sudah dicatat, tapi pembeli memblokir bot. Pesannya terkirim sendiri kalau blokirnya dibuka.", []);
  if (!delivery || delivery.failed.includes(order) || delivery.busy.includes(order)) return update(i, "⏳ Uangnya sudah dicatat, pesannya dikirim otomatis sebentar lagi.", []);
  // Not in the list any more also means sent: an earlier run did it.
  return update(i, `✅ Terkirim <t:${Math.floor(Date.now() / 1000)}:f>`, []);
}
