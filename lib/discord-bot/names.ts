// How the bot reads the names of channels: the owner may put an emoji or a separator in front of a name
// ("📢・jose-pengumuman"), so channels are matched by their slug ("jose-pengumuman").

// "👋・welcome" -> "welcome", "Lasagna Cat" -> "lasagna-cat"
export function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// The JoSe buyer area: every channel in it is called jose-something.
export const JOSE_PREFIX = "jose-";
export const isJoseName = (name: string | undefined | null): boolean => slug(name ?? "").startsWith(JOSE_PREFIX);

// The channels the bot knows by name.
export const JOSE = {
  start: "jose-mulai-di-sini",
  announce: "jose-pengumuman",
  qa: "jose-tanya-jawab",
  ideas: "jose-saran",
  chat: "jose-ngobrol",
} as const;
