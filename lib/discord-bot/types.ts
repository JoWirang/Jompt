// The parts of a Discord interaction that the bot reads.
interface DiscordUser {
  id?: string;
  username?: string;
  global_name?: string | null;
  avatar?: string | null;
}
export interface Interaction {
  type?: number; // 1 ping, 2 slash command, 3 button, 5 form submit
  application_id?: string;
  guild_id?: string;
  token?: string; // to finish a deferred answer
  locale?: string;
  guild_locale?: string;
  channel_id?: string;
  channel?: { id?: string; name?: string };
  member?: { user?: DiscordUser; roles?: string[]; permissions?: string; nick?: string | null; joined_at?: string; pending?: boolean };
  user?: DiscordUser;
  message?: { id?: string; content?: string; embeds?: { title?: string; description?: string; color?: number; fields?: { name: string; value: string; inline?: boolean }[] }[]; components?: unknown[] };
  data?: {
    name?: string;
    custom_id?: string;
    options?: { name?: string; value?: unknown }[];
    // A form's answers: the old shape (rows of inputs) and the new one (a label around one input).
    components?: { components?: { custom_id?: string; value?: string }[]; component?: { custom_id?: string; value?: string; values?: string[] } }[];
    values?: string[]; // what was picked in a select menu
    resolved?: { users?: Record<string, { bot?: boolean }>; members?: Record<string, { joined_at?: string }>; attachments?: Record<string, { url?: string; filename?: string; content_type?: string; size?: number }> };
  };
}
