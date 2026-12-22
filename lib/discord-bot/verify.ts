// Checks that a request to the Interactions endpoint really comes from Discord.
//
// Discord signs every interaction with an Ed25519 key pair: it sends the signature in
// X-Signature-Ed25519 and the time in X-Signature-Timestamp, and signed text is `timestamp + body`.
// The public key (64 hex characters) is on the application's General Information page. Anything that
// does not verify must be answered 401, and Discord tests this when the endpoint URL is saved.
//
// Web Crypto only, no package: the same code runs on Cloudflare Workers and on Node 20+.

export function hexToBytes(hex: string): Uint8Array | null {
  if (!/^(?:[0-9a-fA-F]{2})+$/.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

// Workers used to call the algorithm NODE-ED25519; both names are tried, the standard one first.
interface Imported {
  key: CryptoKey;
  name: string;
}
async function importKey(publicKey: Uint8Array): Promise<Imported> {
  try {
    return { key: await crypto.subtle.importKey("raw", publicKey as BufferSource, { name: "Ed25519" }, false, ["verify"]), name: "Ed25519" };
  } catch {
    const legacy = { name: "NODE-ED25519", namedCurve: "NODE-ED25519" } as unknown as AlgorithmIdentifier;
    return { key: await crypto.subtle.importKey("raw", publicKey as BufferSource, legacy, false, ["verify"]), name: "NODE-ED25519" };
  }
}

const keyCache = new Map<string, Promise<Imported>>();

export interface SignedRequest {
  body: string;
  signature: string | null;
  timestamp: string | null;
}

// A signature older (or newer) than this is refused even if it is genuine, so a captured request cannot be replayed later.
export const MAX_SKEW_SECONDS = 300;

export async function verifyDiscordRequest(req: SignedRequest, publicKeyHex: string, nowMs = Date.now()): Promise<boolean> {
  try {
    const { body, signature, timestamp } = req;
    if (!signature || !timestamp || !/^\d{9,12}$/.test(timestamp)) return false;
    if (Math.abs(nowMs / 1000 - Number(timestamp)) > MAX_SKEW_SECONDS) return false;
    const sig = hexToBytes(signature);
    const pub = hexToBytes(publicKeyHex.trim());
    if (!sig || sig.length !== 64 || !pub || pub.length !== 32) return false;
    let key = keyCache.get(publicKeyHex);
    if (!key) {
      key = importKey(pub);
      keyCache.set(publicKeyHex, key);
      key.catch(() => keyCache.delete(publicKeyHex));
    }
    const data = new TextEncoder().encode(timestamp + body);
    const { key: k, name } = await key;
    return await crypto.subtle.verify(name, k, sig as BufferSource, data as BufferSource);
  } catch {
    return false;
  }
}

// Constant-time comparison for the admin secret.
export function sameSecret(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
