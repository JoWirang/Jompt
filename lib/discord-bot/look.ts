// How the bot's messages look: one ginger accent colour, one card shape and the cat's signature.
import type { Embed } from "./api";

export const COLOR = 0xf5a25d;
export const DANGER = 0xe5484d;
export const FOOTER = "🐾 Jompt Cat";

export function card(title: string, description: string, extra: Partial<Embed> = {}): Embed {
  return { title, description, color: COLOR, footer: { text: FOOTER }, ...extra };
}
