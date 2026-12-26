// Shared helpers for the inbox import pipeline (scripts/inbox/import.mjs).
// Plain ES module, no dependencies: it runs in GitHub Actions before `npm ci`
// and never executes anything from an inbox file, it only reads text.
import { createHash } from "node:crypto";

// Keep in step with GALLERIES in lib/prompts.ts (scripts/inbox/selftest.mjs checks it).
export const GALLERIES = {
  awwwards: "Awwwards",
  landbook: "Landbook",
  godly: "Godly",
  lapa: "Lapa",
  siteinspire: "SiteInspire",
  onepagelove: "OnePageLove",
  cssda: "CSSDA",
  other: "Other",
};
export const STYLES = ["Modern", "Bold", "Minimal", "Dark", "Light", "Retro"];
export const AUTHORS = ["agot", "tole", "moy"];
export const GALLERY_HOSTS = [
  "awwwards.com", "godly.website", "land-book.com", "lapa.ninja",
  "siteinspire.com", "onepagelove.com", "cssdesignawards.com", "mobbin.com",
];
// Mobbin templates were removed from Jompt (22 Dec 2026). Files in a `mobbin/` inbox folder and
// files whose sourceUrl is on mobbin.com are rejected with a clear reason, never imported.
export const REMOVED_GALLERIES = ["mobbin"];
export const REMOVED_HOSTS = ["mobbin.com"];
export const MOBBIN_REMOVED_MSG = "Mobbin templates are no longer part of Jompt, so this file was not imported. Do not submit Mobbin screens or mobbin.com pages.";
export function isRemovedHost(host) {
  return REMOVED_HOSTS.some((h) => host === h || host.endsWith("." + h));
}

export const LIMITS = {
  minChars: 2500,
  maxChars: 120_000,
  minHeadings: 3,
  maxFileBytes: 400_000,
  maxTitle: 80,
  // Share of words that are common Indonesian words; English prompts sit near 0.
  maxIndonesian: 0.05,
  minEnglish: 0.1,
};

const EN_WORDS = new Set(
  "the a an and of to in is are for with on at by as from that this it be or not no each when then if all any one two its their into only more must should use used using page pages section sections text element elements".split(" "),
);
const ID_WORDS = new Set(
  "yang dan di ke dari untuk dengan pada adalah ini itu atau tidak juga akan sebagai oleh dalam karena saat setiap harus bisa dapat jika lebih satu dua tiga semua sudah belum ada bagian halaman teks tombol warna".split(" "),
);

// ---------------------------------------------------------------------------
// File format: a few `key: value` lines between `---` fences, then the prompt.

export function parseInboxFile(raw) {
  const problems = [];
  let text = raw.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  if (!text.startsWith("---\n")) {
    return { meta: {}, body: "", problems: ["The file must start with a line containing only ---, then key: value lines, then another --- line."] };
  }
  const end = text.indexOf("\n---\n", 3);
  const endAtEof = text.endsWith("\n---");
  if (end === -1 && !endAtEof) {
    return { meta: {}, body: "", problems: ["The header is not closed: add a line containing only --- after the key: value lines."] };
  }
  const head = text.slice(4, end === -1 ? text.length - 4 : end);
  const body = end === -1 ? "" : text.slice(end + 5);
  const meta = {};
  const listKeys = new Set();
  let lastKey = null;
  for (const line of head.split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const m = /^([A-Za-z][A-Za-z0-9_]*)\s*:\s*(.*)$/.exec(line);
    if (!m) {
      // YAML block list under an empty key (tags:\n  - a\n  - b) is accepted: items are joined with commas.
      const item = /^\s*-\s+(.+)$/.exec(line);
      if (item && lastKey && meta[lastKey] !== undefined && listKeys.has(lastKey)) {
        const v = item[1].trim().replace(/^["']|["']$/g, "");
        meta[lastKey] = meta[lastKey] ? `${meta[lastKey]}, ${v}` : v;
        continue;
      }
      problems.push(`Header line is not "key: value": ${JSON.stringify(line.slice(0, 80))}`);
      continue;
    }
    let value = m[2].trim();
    if (/^(".*"|'.*')$/.test(value)) value = value.slice(1, -1);
    if (m[1] in meta) problems.push(`Header key "${m[1]}" appears twice.`);
    meta[m[1]] = value;
    lastKey = m[1];
    if (value === "") listKeys.add(m[1]);
  }
  return { meta, body: body.trim(), problems };
}

export function parseList(value) {
  if (!value) return [];
  return value
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((s) => s.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

// Agents sometimes invent their own siteType ("Dental Clinic", "SaaS & Productivity", "Website — Fintech").
// Map such free text to one of the catalog's site types; null when nothing fits. Order matters.
const SITE_TYPE_WORDS = [
  ["Mobile App", /mobile app|\bios\b|android|\bapp store\b/],
  ["Portfolio", /portfolio|freelanc|photographer|personal site|resume|\bcv\b/],
  ["Agency & Studio", /agency|\bstudio\b|consultanc|creative team/],
  ["Finance", /fintech|financ|bank|crypto|payment|invest|insur|accounting|wealth|trading/],
  ["Health & Wellness", /dental|clinic|health|wellness|fitness|medical|therap|yoga|spa\b|pharma/],
  ["Travel & Hotels", /hotel|travel|\btour|resort|hospitality|airline|booking/],
  ["Food & Drink", /restaurant|cafe|café|coffee|food|drink|\bbar\b|bakery|brewery|wine|spirits|dining/],
  ["Fashion & Beauty", /fashion|beauty|cosmetic|skincare|apparel|jewel|perfume|parfum/],
  ["Real Estate & Architecture", /real estate|architect|property|interior|construction/],
  ["Music, Film & Entertainment", /music|film|movie|entertainment|record label|cinema|podcast|streaming/],
  ["Games & Sports", /\bgame|gaming|\bsport|esport/],
  ["Education", /education|school|course|learning|academy|universit|training/],
  ["Automotive", /automotive|\bcar\b|\bcars\b|vehicle|motor|\bev\b/],
  ["Art, Culture & Media", /\bart\b|culture|media|magazine|museum|publish|news|gallery|editorial/],
  ["Shopping & Retail", /shop|store|e-?commerce|retail|marketplace|product/],
  ["Tech & SaaS", /saas|software|\bai\b|platform|productivity|developer|\bapi\b|tech|startup|cloud|\bapp\b/],
  ["Business & Services", /business|service|consult|legal|logistics|b2b|nonprofit|company/],
];
export function mapSiteTypeText(text, validTypes) {
  const t = String(text ?? "").toLowerCase();
  if (!t.trim()) return null;
  for (const [type, re] of SITE_TYPE_WORDS) {
    if (re.test(t) && validTypes.includes(type)) return type;
  }
  return null;
}

// ---------------------------------------------------------------------------
// URLs and slugs

// `host/path` key used to spot the same site twice. Locale-only paths (/en, /en-us)
// count as the home page; query and hash are ignored.
export function urlKey(raw) {
  let u;
  try {
    u = new URL(String(raw).trim());
  } catch {
    return null;
  }
  if (!/^https?:$/.test(u.protocol)) return null;
  const host = u.hostname.toLowerCase().replace(/^www\./, "");
  if (!host.includes(".") || /^\d+\.\d+\.\d+\.\d+$/.test(host) || host === "localhost") return null;
  let p = u.pathname.replace(/\/+$/, "").toLowerCase();
  if (/^\/[a-z]{2}(-[a-z]{2})?$/.test(p)) p = "";
  return { host, path: p, key: host + p };
}

// An alias from sites/manifest.json ("host" or "host/path", no scheme).
export function aliasKey(alias) {
  return urlKey("https://" + String(alias).replace(/^https?:\/\//, ""))?.key ?? null;
}

export function isGalleryHost(host) {
  return GALLERY_HOSTS.some((g) => host === g || host.endsWith("." + g));
}

const TWO_LEVEL = new Set(["co", "com", "org", "ac", "gov", "net", "edu", "or", "ne", "go"]);
// "www.razorpay.com" -> "razorpay"; "shop.example.co.uk" -> "example".
export function brandLabel(host) {
  const parts = host.split(".");
  if (parts.length >= 3 && TWO_LEVEL.has(parts[parts.length - 2])) return parts[parts.length - 3];
  return parts.length >= 2 ? parts[parts.length - 2] : host;
}

// Shared hosting: the part in front of it is what tells two sites apart.
const SHARED_HOSTS = /^(framer\.(website|app|ai|media)|webflow\.io|vercel\.app|netlify\.app|github\.io|myshopify\.com|wixsite\.com|squarespace\.com|super\.site|notion\.site|pages\.dev|web\.app|readymag\.website|cargo\.site)$/;

// The domain of a host and the name it goes by: "press.stripe.com" -> stripe.com, "stripe".
export function siteName(host) {
  const parts = host.split(".");
  const n = parts.length >= 3 && TWO_LEVEL.has(parts[parts.length - 2]) ? 3 : 2;
  let domain = parts.slice(-n).join(".");
  if (SHARED_HOSTS.test(domain) && parts.length > n) domain = parts.slice(-n - 1).join(".");
  return { domain, label: domain.split(".")[0] };
}

// The fictional brand in a title: "Cinderpeak Studio — Brand and Web Design" -> "Cinderpeak Studio".
export function brandName(title) {
  return String(title ?? "").trim().split(/\s+[—–|-]\s+|:\s+/)[0].trim();
}

// An agent's own working notes left inside a prompt, and notes written in Indonesian.
export function workingNotes(prompt) {
  const text = String(prompt ?? "");
  return {
    notes: /\/tmp\/|raw (html|css|files)[^.\n]{0,40}not committed/i.test(text),
    indonesian: (text.match(/\b(yang|dengan|tidak|halaman|untuk)\b/gi)?.length ?? 0) >= 10,
  };
}

export function validSlug(slug) {
  return /^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$/.test(slug) && !slug.includes("--");
}

export function idForSlug(slug) {
  return "inb-" + createHash("sha1").update(slug).digest("hex").slice(0, 10);
}

// ---------------------------------------------------------------------------
// Prompt checks. Each returns problems as { code, msg }.

const EMAIL = /[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)/g;
const FILE_TLDS = new Set(["png", "jpg", "jpeg", "webp", "svg", "gif", "avif", "css", "js", "mp4", "webm", "woff", "woff2", "ico", "json", "html"]);
const SECRETS = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "a private key"],
  [/\bAKIA[0-9A-Z]{16}\b/, "an AWS access key"],
  [/\bgh[pousr]_[A-Za-z0-9]{30,}\b/, "a GitHub token"],
  [/\bgithub_pat_[A-Za-z0-9_]{30,}\b/, "a GitHub token"],
  [/\bsk-(?:ant-)?[A-Za-z0-9_-]{24,}\b/, "an API key"],
  [/\bxox[baprs]-[A-Za-z0-9-]{10,}\b/, "a Slack token"],
  [/\bAIza[0-9A-Za-z_-]{35}\b/, "a Google API key"],
  [/\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\b/, "a JSON web token"],
];

function words(text) {
  return text.toLowerCase().match(/[a-z']+/g) ?? [];
}

export function languageRatios(text) {
  const w = words(text.slice(0, 30_000));
  if (!w.length) return { en: 0, id: 0, n: 0 };
  let en = 0, id = 0;
  for (const x of w) {
    if (EN_WORDS.has(x)) en++;
    else if (ID_WORDS.has(x)) id++;
  }
  return { en: en / w.length, id: id / w.length, n: w.length };
}

function reservedEmailDomain(d) {
  d = d.toLowerCase();
  return d.endsWith(".example") || /(^|\.)example\.(com|org|net)$/.test(d) || d.endsWith(".test") || d.endsWith(".invalid") || d.endsWith(".localhost");
}

// Lower-case word tokens of a prompt, used to tell a brand name from a common word.
export function tokenSet(text) {
  return new Set(text.toLowerCase().match(/[a-z0-9][a-z0-9-]*/g) ?? []);
}

/**
 * df: Map<token, number of existing prompts containing it>, total: number of prompts.
 * A brand label that many other prompts also contain ("units", "shed") is an ordinary
 * word, not a leak.
 */
export function brandLeaks(body, title, srcHost, df, total) {
  if (!srcHost || isGalleryHost(srcHost)) return [];
  const label = brandLabel(srcHost);
  const candidates = new Set([srcHost]);
  if (label.length >= 5) candidates.add(label);
  if (label.includes("-")) {
    candidates.add(label.replace(/-/g, ""));
    for (const part of label.split("-")) if (part.length >= 6) candidates.add(part);
  }
  const out = [];
  const lower = body.toLowerCase();
  const titleLower = title.toLowerCase();
  for (const tok of candidates) {
    const common = tok !== srcHost && (df.get(tok) ?? 0) / Math.max(total, 1) > 0.01;
    if (common) continue;
    const re = new RegExp("(?<![a-z0-9])" + tok.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&") + "(?![a-z0-9])", "i");
    if (re.test(lower)) out.push({ code: "brand-in-prompt", msg: `The prompt still contains the original name "${tok}". Replace it with the fictional brand.` });
    else if (re.test(titleLower)) out.push({ code: "brand-in-title", msg: `The title contains the original name "${tok}". Use the fictional brand as the title.` });
  }
  return out;
}

export function checkPrompt({ title, body, srcHost, df, total, foreignCopyOk }) {
  const errors = [];
  const warnings = [];
  const e = (code, msg) => errors.push({ code, msg });
  const w = (code, msg) => warnings.push({ code, msg });

  if (body.length < LIMITS.minChars) e("too-short", `The prompt has ${body.length} characters; the minimum is ${LIMITS.minChars}. A full prompt covers role, goal, rules, palette, typography, layout and every section.`);
  if (body.length > LIMITS.maxChars) e("too-long", `The prompt has ${body.length} characters; the maximum is ${LIMITS.maxChars}.`);
  const headings = (body.match(/^#{1,4} \S/gm) ?? []).length;
  if (headings < LIMITS.minHeadings) e("no-structure", `Only ${headings} markdown headings (# ...). Structure the prompt with at least ${LIMITS.minHeadings}: Role, Goal, Rules, one per section.`);
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(body)) e("control-chars", "The prompt contains control characters.");

  const lang = languageRatios(body);
  if (lang.id >= LIMITS.maxIndonesian) {
    (foreignCopyOk ? w : e)("not-english", `The prompt looks Indonesian (${(lang.id * 100).toFixed(1)}% common Indonesian words). Jompt prompts must be written in English; only quoted site copy may stay in another language (header: foreignCopy: true).`);
  } else if (lang.en < LIMITS.minEnglish && lang.n > 50) {
    (foreignCopyOk ? w : e)("not-english", `The prompt does not look like English (${(lang.en * 100).toFixed(1)}% common English words).`);
  }

  for (const m of body.matchAll(EMAIL)) {
    const domain = m[1];
    const tld = domain.split(".").pop().toLowerCase();
    if (FILE_TLDS.has(tld) || reservedEmailDomain(domain)) continue;
    e("real-email", `The prompt contains what looks like a real email address (${m[0].slice(0, 3)}...@${domain}). Use name@brand.example.`);
    break;
  }
  for (const [re, what] of SECRETS) {
    if (re.test(body)) {
      e("secret", `The prompt contains ${what}. Remove it.`);
      break;
    }
  }
  for (const f of brandLeaks(body, title, srcHost, df, total)) e(f.code, f.msg);

  if (!/#[0-9a-fA-F]{6}\b/.test(body)) w("no-hex", "No hex colour values (#RRGGBB) found; palettes should be given as hex.");
  const hosts = new Set();
  for (const m of body.matchAll(/https?:\/\/([A-Za-z0-9.-]+)/g)) {
    const h = m[1].toLowerCase();
    if (!h.endsWith(".example") && !/(^|\.)example\.(com|org|net)$/.test(h)) hosts.add(h);
  }
  if (hosts.size) w("external-urls", `Links to real sites in the prompt: ${[...hosts].slice(0, 5).join(", ")}${hosts.size > 5 ? ", ..." : ""}. Prefer .example addresses.`);
  if (/(?<!\d)\+\d{1,3}[\s.-]\d{2,4}[\s.-]\d{3,4}[\s.-]\d{3,4}(?!\d)/.test(body)) w("phone", "A phone number was found; use a fictional one.");
  return { errors, warnings };
}

// ---------------------------------------------------------------------------
// Derived fields

export function makeExcerpt(body, max = 220) {
  const flat = body.replace(/```[\s\S]*?```/g, " ").replace(/[#*`>|_]/g, " ").replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 80)) + "...";
}

export function guessStyle(body) {
  const head = body.slice(0, 6000).toLowerCase();
  if (/\b(dark mode|dark theme|dark background|near-black|black background|dark canvas|night)\b/.test(head)) return "Dark";
  if (/\b(retro|vintage|nostalgi|pixel|80s|90s|y2k)\b/.test(head)) return "Retro";
  if (/\b(brutalis|oversized|bold|loud|neon|maximal)\b/.test(head)) return "Bold";
  if (/\b(minimal|restrained|whitespace|quiet)\b/.test(head)) return "Minimal";
  return "Modern";
}

const tokenize = (s) => (s.toLowerCase().match(/[a-z][a-z0-9]{2,}/g) ?? []);

// model: scripts/inbox/site-type-model.json (see train-site-types.mjs).
export function classifySiteType(model, { title, host, body, gallery }) {
  if (!model?.weights) return { type: "Business & Services", confidence: 0 };
  const seen = new Set([...tokenize(title), ...tokenize(host ?? ""), ...tokenize(body.slice(0, 4000))]);
  const score = Object.fromEntries(model.types.map((t) => [t, model.prior[t] ?? 0]));
  for (const tok of seen) {
    const w = model.weights[tok];
    if (!w) continue;
    for (const [t, v] of Object.entries(w)) score[t] += v;
  }
  const ranked = Object.entries(score).sort((a, b) => b[1] - a[1]);
  const margin = ranked[0][1] - ranked[1][1];
  return { type: ranked[0][0], confidence: Math.min(1, Math.max(0, margin / 6)) };
}

export function shardName(gallery, n) {
  return n === 1 ? `shards/${gallery}.json` : `shards/${gallery}-${n}.json`;
}
