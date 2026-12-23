// Who owns the server and which channel is which, for the JoSe files.
import "server-only";
import { discord, type BotConfig } from "./api";
import { slug } from "./names";

export interface GuildChannel {
  id: string;
  name: string;
  type: number;
}

export const textChannel = (channels: GuildChannel[], name: string): GuildChannel | undefined => channels.find((c) => (c.type === 0 || c.type === 5) && slug(c.name) === name);

export const guildChannels = (cfg: BotConfig): Promise<GuildChannel[]> => discord<GuildChannel[]>("GET", `/guilds/${cfg.guildId}/channels`, cfg.token);

// The server owner: JOSE_OWNER_ID when set, otherwise what Discord says.
export async function ownerOf(cfg: BotConfig | null): Promise<string | null> {
  const fixed = (process.env.JOSE_OWNER_ID ?? "").trim();
  if (/^\d{15,21}$/.test(fixed)) return fixed;
  if (!cfg) return null;
  try {
    return (await discord<{ owner_id?: string }>("GET", `/guilds/${cfg.guildId}`, cfg.token)).owner_id ?? null;
  } catch {
    return null;
  }
}
