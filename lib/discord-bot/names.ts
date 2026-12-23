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

// The one channel a newcomer sees (it holds the verification buttons, see jose-verify.ts) and the role that opens
// the Jompt rooms. It is the role the Jompt features already look for (the +3 bonus, token events, ranks).
export const VERIFY_CHANNEL = "verifikasi";
// Where the owner gets the orders for JoSe, and pins the payment instructions (jose-shop.ts). Not a "jose-" channel on
// purpose: the JoSe secret filter and the channel scan leave it alone.
export const ORDERS_CHANNEL = "pesanan-jose";
export const VERIFIED_ROLE = "kitten";

// English names for the JoSe commands: /ask does what /tanya does, /release what /rilis does and /connect what
// /sambung does. The registered alias is a copy of the original (except /connect, whose option is called "code"),
// and the bot turns the alias back into the original name first.
export const COMMAND_ALIASES: Record<string, string> = { ask: "tanya", release: "rilis", connect: "sambung" };
export const canonicalCommand = (name: string | undefined | null): string => COMMAND_ALIASES[name ?? ""] ?? name ?? "";
