// Finds messages that look like they hold a password, a purchase code or a login, so the bot can delete them
// and remind the sender. Two layers use the same ideas:
//   1. Discord's own AutoMod rule (AUTOMOD_PATTERNS, Rust-flavoured regular expressions) blocks the message
//      before anybody sees it. A regex cannot look ahead, so these are the strict, assignment-shaped cases.
//   2. detectSecret() runs on messages that got through (the scan job in jose.ts) and is a little wider.
// Pure functions, no I/O. A wrong guess only costs a deleted message, so the patterns stay narrow on purpose:
// "I forgot my password" must never match, "password: Kucing123" must.

export type SecretKind = "password" | "purchase-code" | "token" | "login";

const PASS = "(?:password|passwd|pwd|kata\\s*sandi|katasandi|sandi|pass|pw)";
const CODE = "(?:kode\\s*(?:pembelian|beli|order|lisensi|aktivasi)|purchase\\s*code|license\\s*(?:key|code)|activation\\s*(?:key|code))";
const IS = "(?:is|adalah|yaitu)";

// password: Abc123   /   pw = hunter2   /   kata sandi saya: x
const PASS_ASSIGN = new RegExp(`\\b${PASS}\\b[^\\n:=]{0,24}[:=]\\s*(\\S+)([^\\n]*)`, "i");
// my password is Abc123   /   password saya adalah Abc123
const PASS_IS = new RegExp(`\\b${PASS}\\s+(?:\\w+\\s+)?${IS}\\s+(\\S+)`, "i");
const CODE_ASSIGN = new RegExp(`\\b${CODE}\\b[^\\n:=]{0,24}[:=]\\s*(\\S+)`, "i");
const CODE_IS = new RegExp(`\\b${CODE}\\s+(?:\\w+\\s+)?${IS}\\s+(\\S+)`, "i");

// Things that are secrets whatever the message around them says.
const TOKENS: RegExp[] = [
  /\bsk-[A-Za-z0-9_-]{20,}/, // API keys
  /\bgh[pousr]_[A-Za-z0-9]{30,}/, // GitHub tokens
  /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/, // JSON web tokens
  /\b[MN][A-Za-z0-9_-]{23,25}\.[A-Za-z0-9_-]{6}\.[A-Za-z0-9_-]{27,}/, // Discord bot tokens
];
// user@mail.com:Secret123 or user@mail.com|Secret123 (the shape of a leaked login list)
const LOGIN_PAIR = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+[:|]\S{6,}/;
// Uppercase groups with a letter and a digit somewhere, such as JOSE-AB12-CD34-EF56. Only a guess at a
// purchase code until the real format is known: set JOSE_PURCHASE_CODE_PATTERN to replace it.
const CODE_SHAPE = /\b(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9]{4,8}(?:-[A-Z0-9]{3,8}){2,5}\b/;

// The seller's own purchase codes: JOSE-7K2M-QX9P-4HTB (four groups of four, no I, L, O, 0 or 1), in any case. The
// short code of /sambung (XXXX-XXXX) is not one: it works once and for 15 minutes, so it needs no deleting.
const JOSE_CODE = /\bJOSE(?:-[A-HJKMNP-Z2-9]{4}){3}\b/i;

// Somebody pasted the purchase code where the short code of /sambung belongs.
export const looksLikePurchaseCode = (text: string): boolean => JOSE_CODE.test(text.normalize("NFKC"));

const clean = (v: string) => v.replace(/^["'`(\[<]+|["'`)\]>.,;!?]+$/g, "");
const hasDigitOrSymbol = (v: string) => /[0-9]|[^\p{L}\p{N}]/u.test(v);

// The optional pattern of the real purchase code (a JavaScript regular expression source, set by the owner in the
// Worker settings as JOSE_PURCHASE_CODE_PATTERN). A bad or runaway-looking pattern is ignored, never thrown.
export function purchaseCodePattern(source: string | undefined = process.env.JOSE_PURCHASE_CODE_PATTERN): RegExp | null {
  const s = (source ?? "").trim();
  if (!s || s.length > 200) return null;
  if (/\(\?[=!<]|\\[1-9]|\([^)]*[+*]\)[+*]/.test(s)) return null; // look-around, back-references and nested repeats
  try {
    return new RegExp(s);
  } catch {
    return null;
  }
}

export function detectSecret(text: string, code: RegExp | null = purchaseCodePattern()): SecretKind | null {
  const t = text.normalize("NFKC");
  for (const re of TOKENS) if (re.test(t)) return "token";
  if (LOGIN_PAIR.test(t)) return "login";

  const is = PASS_IS.exec(t);
  if (is && hasDigitOrSymbol(clean(is[1])) && clean(is[1]).length >= 4) return "password";

  const as = PASS_ASSIGN.exec(t);
  if (as) {
    const v = clean(as[1]);
    const rest = as[2].trim();
    if (v.length >= 4 && !as[1].endsWith("?")) {
      // "password: Abc123" (digits or symbols), or the value stands alone ("pw: kucingku").
      if (hasDigitOrSymbol(v)) return "password";
      if (rest === "" && !t.includes("?") && v.length >= 5) return "password";
    }
  }

  for (const re of [CODE_IS, CODE_ASSIGN]) {
    const m = re.exec(t);
    if (m && /\d/.test(m[1]) && clean(m[1]).length >= 6) return "purchase-code";
  }
  if (JOSE_CODE.test(t) || (code && code.test(t))) return "purchase-code";
  if (CODE_SHAPE.test(t)) return "purchase-code";
  return null;
}

// What Discord's AutoMod gets, as regular expressions in Rust syntax (no look-around, no back-references), at most
// 10 patterns of at most 260 characters. All of them need an assignment or a "is", with a digit or symbol in the value.
const VALUE = "\\S*[0-9!@#$%^&*]\\S*";
export const AUTOMOD_PATTERNS: string[] = [
  `(?i)\\b${PASS}\\b[^\\n:=]{0,24}[:=]\\s*${VALUE}`,
  `(?i)\\b${PASS}\\s+(\\w+\\s+)?${IS}\\s+${VALUE}`,
  `(?i)\\b${CODE}\\b[^\\n:=]{0,24}[:=]\\s*\\S*[0-9]\\S*`,
  `(?i)\\b${CODE}\\s+(\\w+\\s+)?${IS}\\s+\\S*[0-9]\\S*`,
  "\\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,})",
  "\\beyJ[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}",
  "\\b[MN][A-Za-z0-9_-]{23,25}\\.[A-Za-z0-9_-]{6}\\.[A-Za-z0-9_-]{27,}",
  "[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+[:|]\\S{6,}",
  "(?i)\\bJOSE(-[A-HJKMNP-Z2-9]{4}){3}\\b",
];

// The patterns plus the owner's own purchase-code pattern, when there is one (at most 10 in all).
export function automodPatterns(code: RegExp | null = purchaseCodePattern()): string[] {
  return code && code.source.length <= 250 ? [...AUTOMOD_PATTERNS, code.source] : [...AUTOMOD_PATTERNS];
}

// The private reminder after a message was deleted (jose-scan.ts), in Indonesian; english.ts says it in English.
export const secretReminder = (where: string, lang: "id" | "en" = "id"): string =>
  lang === "id"
    ? `🙀 Meong! Pesanmu di **#${where}** dihapus karena kelihatannya berisi kata sandi, kode JoSe, atau data login. Jangan kirim itu ke siapa pun di Discord. Admin tidak akan pernah memintanya. Kalau itu data asli, anggap sudah bocor dan kabari admin lewat #jose-tanya-jawab (jangan tulis datanya di sana).`
    : `🙀 Meow! I deleted your message in **#${where}** because it looked like it held a password, a JoSe code, or login details. Never send those to anyone on Discord. Admins will never ask for them. If it was real, treat it as leaked and tell an admin in #jose-tanya-jawab (without writing the data there).`;
