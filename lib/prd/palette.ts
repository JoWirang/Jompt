// Colour planning for a Spec: turn what the owner typed ("brown and cream",
// "#0A2D67", "keep the template's") into a full set of tokens with checked
// contrast. Pure functions, no I/O.
import type { ReferenceLook } from "./reference";
import { KEEP_TEMPLATE_COLORS, MATCH_TOPIC_COLORS, PALETTE_PREFIX, moodByName, pick, rankMoods, type Archetype, type Mood, type SpecLang } from "./suggest";

export interface Tokens {
  ink: string;
  bg: string;
  surface: string;
  muted: string;
  border: string;
  accent: string;
  accent2: string;
}

// Another palette that would also suit the subject, offered next to the main one.
export interface AltPalette {
  name: string;
  why: string;
  tokens: Tokens;
  onAccent: string;
  accentText: string;
  heading: string;
  body: string;
  checks: { label: string; ratio: number; pass: boolean }[];
}

export interface PalettePlan {
  mode: "owner" | "template" | "mood";
  picked: boolean; // the owner chose this palette from the suggestions in the form
  alternatives: AltPalette[];
  tokens: Tokens;
  onAccent: string; // text colour to use on top of the accent (buttons)
  accentText: string; // accent darkened enough to be used for links and small text
  heading: string;
  body: string;
  borrowedFonts: boolean; // the headline face is the template's own
  headingKind: "sans" | "serif" | "display";
  moodName: string;
  why: string;
  checks: { label: string; ratio: number; pass: boolean }[];
}

type RGB = [number, number, number];

export function hexToRgb(hex: string): RGB | null {
  const h = hex.trim().replace(/^#/, "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
}

export function rgbToHex([r, g, b]: RGB): string {
  const c = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}

export function luminance([r, g, b]: RGB): number {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function contrast(a: string, b: string): number {
  const ra = hexToRgb(a);
  const rb = hexToRgb(b);
  if (!ra || !rb) return 1;
  const [hi, lo] = [luminance(ra), luminance(rb)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const mix = (a: string, b: string, t: number): string => {
  const ra = hexToRgb(a);
  const rb = hexToRgb(b);
  if (!ra || !rb) return a;
  return rgbToHex([ra[0] + (rb[0] - ra[0]) * t, ra[1] + (rb[1] - ra[1]) * t, ra[2] + (rb[2] - ra[2]) * t]);
};

// Move a colour toward black (or white) until it reaches the contrast ratio on the background.
function ensureContrast(fg: string, bg: string, min: number): string {
  let out = fg;
  const bgLum = hexToRgb(bg) ? luminance(hexToRgb(bg) as RGB) : 1;
  const target = bgLum > 0.4 ? "#000000" : "#FFFFFF";
  for (let i = 0; i < 12 && contrast(out, bg) < min; i += 1) out = mix(out, target, 0.12);
  return out;
}

const isDark = (hex: string): boolean => {
  const rgb = hexToRgb(hex);
  return rgb ? luminance(rgb) < 0.2 : false;
};

// Colour words in English and Indonesian.
const NAMED: [RegExp, string][] = [
  [/\b(navy|biru tua|biru dongker|dongker)\b/i, "#14274E"],
  [/\b(sky blue|biru muda|light blue)\b/i, "#4BA3E3"],
  [/\b(teal|toska|tosca)\b/i, "#0E8F86"],
  [/\b(blue|biru)\b/i, "#1B64D6"],
  [/\b(green|hijau|sage|mint)\b/i, "#2A7F62"],
  [/\b(yellow|kuning)\b/i, "#F5B700"],
  [/\b(gold|emas)\b/i, "#C9962B"],
  [/\b(orange|oranye|jingga)\b/i, "#E8751A"],
  [/\b(coral|salem)\b/i, "#E8472B"],
  [/\b(red|merah|maroon)\b/i, "#D32F2F"],
  [/\b(pink|merah muda|rose|magenta)\b/i, "#E8588D"],
  [/\b(purple|ungu|violet|lavender|lilac)\b/i, "#6D4AD0"],
  [/\b(brown|cokelat|coklat|caramel|karamel|coffee|kopi)\b/i, "#8A5230"],
  [/\b(grey|gray|abu|abu-abu|silver|perak)\b/i, "#6B7280"],
  [/\b(black|hitam)\b/i, "#111111"],
];

function colourWords(text: string): string[] {
  const hits: { at: number; hex: string }[] = [];
  const seen = new Set<string>();
  for (const [re, hex] of NAMED) {
    const mt = re.exec(text);
    if (mt && !seen.has(hex)) {
      hits.push({ at: mt.index, hex });
      seen.add(hex);
    }
  }
  return hits.sort((a, b) => a.at - b.at).map((h) => h.hex);
}

function saturation(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const [mx, mn] = [Math.max(...rgb), Math.min(...rgb)];
  return mx === 0 ? 0 : (mx - mn) / mx;
}

function parseOwnerColours(text: string): { accents: string[]; all: string[]; dark: boolean; cream: boolean } | null {
  const hexes = (text.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi) ?? []).map((h) => rgbToHex(hexToRgb(h) as RGB));
  const named = colourWords(text);
  const all = [...hexes, ...named.filter((n) => !hexes.includes(n))];
  const accents = all.filter((c) => saturation(c) > 0.25);
  if (all.length === 0) return null;
  const dark = /\b(dark|gelap|black background|dark mode|latar hitam)\b/i.test(text);
  const cream = /\b(cream|krem|beige|ivory|off.?white)\b/i.test(text);
  return { accents: accents.length ? accents : all, all, dark, cream };
}

function fontKind(heading: string): PalettePlan["headingKind"] {
  if (/serif|garamond|playfair|fraunces|lora|merriweather/i.test(heading) && !/sans/i.test(heading)) return "serif";
  if (/fredoka|baloo|dm serif|display/i.test(heading)) return "display";
  return "sans";
}

// Make a palette readable: body text 7:1, muted text 4.5:1, button label 4.5:1 on the
// accent, and link-sized accent text 4.5:1. Returns the adjusted tokens and the checks.
function finish(t0: Tokens): { tokens: Tokens; onAccent: string; accentText: string; checks: PalettePlan["checks"] } {
  const dark = isDark(t0.bg);
  let t: Tokens = {
    ...t0,
    ink: ensureContrast(t0.ink, t0.bg, 7),
    muted: ensureContrast(t0.muted, t0.bg, 4.5),
    accent: ensureContrast(t0.accent, t0.bg, 3),
  };
  // White is the usual label colour, so darken the accent until white works; only a
  // light accent (yellow, mint) gets a dark label instead.
  const darkLabel = dark ? "#0B0D12" : t.ink;
  const onAccent = contrast("#FFFFFF", t.accent) >= 3 ? "#FFFFFF" : darkLabel;
  for (let i = 0; i < 14 && contrast(onAccent, t.accent) < 4.5; i += 1) {
    t = { ...t, accent: mix(t.accent, onAccent === "#FFFFFF" ? "#000000" : "#FFFFFF", 0.08) };
  }
  const accentText = ensureContrast(t.accent, t.bg, 4.5);
  const checks = [
    { label: "body text on background", ratio: contrast(t.ink, t.bg), pass: contrast(t.ink, t.bg) >= 7 },
    { label: "muted text on background", ratio: contrast(t.muted, t.bg), pass: contrast(t.muted, t.bg) >= 4.5 },
    { label: "button label on accent", ratio: contrast(onAccent, t.accent), pass: contrast(onAccent, t.accent) >= 4.5 },
    { label: "accent links on background", ratio: contrast(accentText, t.bg), pass: contrast(accentText, t.bg) >= 4.5 },
  ];
  return { tokens: t, onAccent, accentText, checks };
}

const moodTokens = (m: Mood): Tokens => ({ ink: m.ink, bg: m.bg, surface: m.surface, muted: m.muted, border: m.border, accent: m.accent, accent2: m.accent2 });

// `text` (what the owner wrote) and `seed` (the business name) decide which suggested
// palette leads when the owner gave no colours; `mood` forces one (used by tests).
export function planPalette(opts: {
  colors: string;
  tone: string;
  archetype: Archetype;
  template: Tokens | null;
  reference?: ReferenceLook | null; // the template's look as the planner read it from its prompt
  fonts?: { heading?: string; body?: string }; // typefaces the template's prompt names, for when the planner gave none
  lang: SpecLang;
  text?: string;
  seed?: string;
  mood?: Mood;
}): PalettePlan {
  const { colors, tone, archetype, template, lang } = opts;
  // The form writes "Palette: <name>" when someone taps one of the suggested palettes.
  const chosenName = colors.trim().toLowerCase().startsWith(PALETTE_PREFIX.trim().toLowerCase()) ? colors.trim().slice(PALETTE_PREFIX.trim().length).replace(/^:/, "").trim() : "";
  const chosen = opts.mood ?? (chosenName ? moodByName(archetype, chosenName) : null);
  const wantsTopic = !chosen && colors.trim().toLowerCase() === MATCH_TOPIC_COLORS.toLowerCase();
  // With no colour wish the site looks like the template the owner picked. "sama" also means
  // "and" in casual Indonesian ("merah sama hitam"), so a named or hex colour wins over these words.
  const wantsTemplate =
    !chosen && !wantsTopic && (!colors.trim() || colors.trim() === KEEP_TEMPLATE_COLORS || (/\b(template|keep|same|sama|samain|samakan)\b/i.test(colors) && !parseOwnerColours(colors)));
  const owner = !chosen && !wantsTopic && !wantsTemplate ? parseOwnerColours(colors) : null;
  const reference = opts.reference ?? null;
  const templateTokens = reference?.tokens ?? template;
  const ranking = rankMoods(archetype, tone, opts.text ?? "", opts.seed ?? "");
  // (Unless the topic was asked for: then a topic palette it is, even on a weak cue.)
  const noCue = !wantsTopic && archetype.id === "general" && !ranking.cue;
  const mood: Mood | null = chosen ?? (noCue ? null : ranking.ranked[0]);

  let mode: PalettePlan["mode"];
  let t: Tokens;
  let moodName: string;
  let why: string;
  let heading = mood?.heading ?? "Manrope";
  let body = mood?.body ?? "Inter";

  if (owner) {
    mode = "owner";
    const base = mood ?? null;
    const lum = (c: string) => luminance(hexToRgb(c) as RGB);
    if (owner.dark) {
      // On a dark page the brightest colour becomes the accent; the darkest one tints the background.
      const bright = [...owner.accents].sort((a, b) => lum(b) - lum(a))[0];
      const accent = bright;
      const accent2 = owner.accents.find((c) => c !== accent && lum(c) > 0.15) ?? base?.accent2 ?? mix(accent, "#FFFFFF", 0.35);
      const darkest = [...owner.all].sort((a, b) => lum(a) - lum(b))[0];
      const tint = darkest && lum(darkest) < 0.12 ? darkest : "#0B0D12";
      const bg = mix(tint, "#000000", 0.45);
      t = { ink: "#F4F1EA", bg, surface: mix(bg, "#FFFFFF", 0.06), muted: "#A7ADBA", border: mix(bg, "#FFFFFF", 0.14), accent, accent2 };
    } else {
      const accent = owner.accents[0];
      const accent2 = owner.accents[1] ?? (base ? base.accent2 : mix(accent, "#FFFFFF", 0.35));
      const bg = owner.cream ? "#FBF5EC" : base?.bg ?? "#FAFAF8";
      t = { ink: mix("#121212", accent, 0.12), bg, surface: "#FFFFFF", muted: mix("#5E5E5E", accent, 0.12), border: mix(bg, "#000000", 0.1), accent, accent2 };
    }
    moodName = pick(["Built from your colours", "Dibuat dari warna Anda"], lang);
    why = pick(
      [`Your colours (${colors}) become the accent and supporting tones; the neutrals around them are tinted to match so the page feels like one brand.`, `Warna Anda (${colors}) menjadi aksen dan warna pendukung; warna netral di sekitarnya disesuaikan agar halaman terasa satu merek.`],
      lang,
    );
  } else if (wantsTemplate && templateTokens) {
    mode = "template";
    t = templateTokens;
    moodName = pick(["The template's own palette", "Palet bawaan template"], lang);
    why = pick(["The site should look like the template you picked, so its colours are used, with contrast checked.", "Situs ini dibuat semirip template yang Anda pilih, jadi warnanya dipakai dengan kontras yang sudah dicek."], lang);
  } else if (mood) {
    mode = "mood";
    t = { ink: mood.ink, bg: mood.bg, surface: mood.surface, muted: mood.muted, border: mood.border, accent: mood.accent, accent2: mood.accent2 };
    moodName = pick(mood.name, lang);
    why = pick(mood.why, lang);
  } else {
    mode = "template";
    t = templateTokens ?? { ink: "#17171A", bg: "#FAFAF8", surface: "#FFFFFF", muted: "#5E5E5E", border: "#E6E6E0", accent: "#1B64D6", accent2: "#0F9E8E" };
    moodName = pick(["Neutral and clear", "Netral dan jelas"], lang);
    why = pick(["No strong cue for the colours, so the template's palette is the starting point. Swap the accent for your brand colour when you have one.", "Belum ada petunjuk kuat soal warna, jadi palet template dipakai sebagai titik awal. Ganti aksen dengan warna merek Anda bila sudah ada."], lang);
  }

  // The template's typefaces stay, whatever the colours, unless the owner picked a topic palette.
  const borrowed =
    !chosen && !wantsTopic ? { heading: reference?.heading ?? opts.fonts?.heading, body: reference?.body ?? opts.fonts?.body } : null;
  if (borrowed?.heading) heading = borrowed.heading;
  if (borrowed?.body) body = borrowed.body;
  // Otherwise the tone nudges the headline font.
  if (!borrowed?.heading && /premium|elegan|mewah|luxury/i.test(tone) && !/serif/i.test(heading)) heading = "Playfair Display";
  if (!borrowed?.heading && /playful|ceria|fun|lucu/i.test(tone) && mood === null) heading = "Fredoka";

  const done = finish(t);

  // Other palettes that would also suit the subject, so the owner is not stuck with one idea.
  const alternatives: AltPalette[] = [];
  const offer = mode === "mood" || (!owner && !colors.trim()) || (noCue && !owner && !wantsTemplate);
  if (offer) {
    const others = ranking.ranked.filter((x) => x !== mood);
    for (const x of mode === "mood" ? others.slice(0, 2) : ranking.ranked.slice(0, 2)) {
      const f = finish(moodTokens(x));
      alternatives.push({ name: pick(x.name, lang), why: pick(x.why, lang), heading: x.heading, body: x.body, ...f });
    }
  }
  return {
    mode,
    picked: Boolean(chosen && !opts.mood),
    alternatives,
    tokens: done.tokens,
    onAccent: done.onAccent,
    accentText: done.accentText,
    heading,
    body,
    borrowedFonts: Boolean(borrowed?.heading && heading === borrowed.heading),
    headingKind: fontKind(heading),
    moodName,
    why,
    checks: done.checks,
  };
}

export const round1 = (n: number): string => (Math.round(n * 10) / 10).toFixed(1);
