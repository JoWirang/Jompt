// Reads the colours and typefaces a template prompt states, for templates without a preview palette
// and for the writer that works without AI. Prompts are prose, not data ("- Paper #FFFFFF: light
// surface ground"), so this reads the words around each colour and only answers when a page ground
// and a readable text colour are both named.
import { hexToRgb, luminance } from "./palette";
import { parseLook, type ReferenceLook } from "./reference";

interface Swatch {
  hex: string;
  name: string; // the words before the colour
  said: string; // the whole clause about it
  at: number; // order of appearance
}

const HEX = /#(?:[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z])/gi;
const full = (h: string): string => (h.length === 4 ? `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}` : h).toUpperCase();
const lum = (h: string) => luminance(hexToRgb(h) as [number, number, number]);
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const saturation = (h: string) => {
  const c = hexToRgb(h) as number[];
  const max = Math.max(...c);
  return max ? (max - Math.min(...c)) / max : 0;
};

// The prompt's lines with the heading each one sits under.
function linesOf(prompt: string): { head: string; line: string }[] {
  let head = "";
  return prompt.split("\n").map((line) => {
    if (/^\s*#{1,6}\s/.test(line)) head = line;
    return { head, line };
  });
}

function swatches(lines: string[]): Swatch[] {
  const out: Swatch[] = [];
  for (const line of lines) {
    if (!line.match(HEX)) continue;
    // "Name: #HEX. This is the page background." - a sentence without a colour is about the one before it.
    const sentences: string[] = [];
    for (const sentence of line.split(/(?<=[.;])\s+/)) {
      const last = sentences.length - 1;
      if (last >= 0 && !sentence.match(HEX) && /^(this|it|used?)\b/i.test(sentence)) sentences[last] += ` ${sentence}`;
      else sentences.push(sentence);
    }
    for (const sentence of sentences) {
      const found = sentence.match(HEX);
      if (!found) continue;
      // Several colours in one sentence: each comma part with words of its own speaks for its colour.
      const parts = found.length > 1 ? sentence.split(/,\s*|\s+and\s+/) : [sentence];
      let said = "";
      for (const part of parts) {
        const hexes = part.match(HEX) ?? [];
        const words = part.replace(HEX, "").replace(/[^\p{L}]+/gu, "").length;
        if (words >= 3 || !said) said = part;
        // "never for body text or buttons" says where the colour does not go.
        const aside = /\b(decorative|subordinate)\b/i.test(sentence) ? " decorative" : "";
        const does = said.replace(/\b(never|not)\s[^;]*/gi, "") + aside;
        for (const h of hexes) out.push({ hex: full(h), name: said.slice(0, Math.max(0, said.indexOf(h))), said: does, at: out.length });
      }
    }
  }
  return out;
}

type Rule = [RegExp, number];
const points = (s: Swatch, said: Rule[], named: Rule[] = []) =>
  said.reduce((n, [re, p]) => n + (re.test(s.said) ? p : 0), 0) + named.reduce((n, [re, p]) => n + (re.test(s.name) ? p : 0), 0);

const PARTS = /\b(cards?|panels?|footer|sections?|bands?|tiles?|buttons?|chips?|fields?|hover|placeholders?|dropdowns?|modals?|menus?|overlays?|badges?|pills?|inputs?)\b/i;
const bgPoints = (s: Swatch) =>
  points(
    s,
    [[/\b(page|home ?page|site|body|main|dominant|default|base)[- ](background|ground|canvas|colou?r)\b|\bbackground of the page\b/i, 6], [/\bthe page\b/i, 3], [/\b(background|ground|canvas)\b/i, 2], [/\b(alternat\w*|secondary|selection)\b|\b404\b|\b(other|inner|contact|about) pages?\b/i, -4], [/\bcontrasting\b|\bevent page\b/i, -6]],
    [[/\b(background|ground|paper|canvas|page)\b/i, 4]],
  ) - (PARTS.test(s.said) && !/\bpage\b/i.test(s.said) ? 3 : 0);
const inkPoints = (s: Swatch) =>
  points(
    s,
    [
      [/\b(primary|body|main|default|base)[- ](text|copy|ink|type)\b|\btext colou?r\b|\bheadings? and body\b/i, 6],
      [/\b(text|headings?|headlines?|type|ink)\b/i, 2],
      [/\b(secondary|muted|captions?|tertiary|disabled|placeholder|small print|meta|labels?)\b/i, -4],
      [/\b(on|over|inside) (the )?(dark|black|accent|photo\w*|buttons?|footer|bands?)\b|\brevers\w+\b|\binverted\b|\bselection\b|\bbutton (label|text)\b/i, -3],
    ],
    [[/\b(ink|text|foreground|type)\b/i, 4]],
  );
const accentPoints = (s: Swatch) =>
  points(
    s,
    [
    [/\b(primary|main|brand|single|signature)[- ](accent|calls?[- ]to[- ]action|action|colou?r|button)s?\b/i, 6],
    [/\baccents?\b/i, 4],
    [/\b(buttons?|ctas?|calls?.to.action|links?|highlights?|brand)\b/i, 3],
    [/["“][^"”]+["”] (button|pill)\b/i, 3], // the colour of a named button
    [/\b(placeholders?|photos?|photograph\w*|illustrations?|artwork|reserved|not used|stars|variants?|dots?)\b/i, -6],
    [/\b(hover|deeper|deep|pale|soft|tints?|muted|secondary|gradient)\b/i, -2],
    [/\bsecondary (buttons?|accents?|actions?)\b/i, -3],
    [/\b(decorative|subordinate|supporting|minor|tiny|favicon\w*)\b/i, -3],
  ],
    [[/\b(accent|action|cta)\b/i, 3]],
  );

const best = (list: Swatch[], score: (s: Swatch) => number, min: number): Swatch | undefined =>
  list
    .map((s) => ({ s, n: score(s) }))
    .filter((x) => x.n >= min)
    .sort((a, b) => b.n - a.n || a.s.at - b.s.at)[0]?.s;

export function coloursFromPrompt(prompt: string): ReferenceLook["tokens"] | undefined {
  const lines = linesOf(prompt);
  const palette = swatches(lines.filter((l) => /palette|colou?r|tokens/i.test(l.head)).map((l) => l.line));
  const all = palette.length >= 3 ? palette : swatches(lines.map((l) => l.line));
  const bg = best(all, bgPoints, 2);
  if (!bg) return undefined;
  const readable = all.filter((s) => contrast(s.hex, bg.hex) >= 4.5);
  const ink = best(readable, inkPoints, 2) ?? best(readable.filter((s) => contrast(s.hex, bg.hex) >= 7), (s) => contrast(s.hex, bg.hex) - (inkPoints(s) < 0 ? 100 : 0), 0);
  if (!ink) return undefined;

  const others = all.filter((s) => s.hex !== bg.hex && s.hex !== ink.hex && contrast(s.hex, bg.hex) >= 1.3);
  const accent =
    best(others, (s) => accentPoints(s) + saturation(s.hex) * 3, 3.5) ??
    best(others.filter((s) => saturation(s.hex) > 0.5), (s) => accentPoints(s) + saturation(s.hex) * 3, 0);
  const second = accent && best(others.filter((s) => s.hex !== accent.hex && saturation(s.hex) > 0.3), accentPoints, 3);
  const near = (s: Swatch) => s.hex !== bg.hex && contrast(s.hex, bg.hex) < 1.6 && contrast(s.hex, ink.hex) >= 4.5;
  const surface = best(all.filter(near), (s) => points(s, [[/\b(cards?|panels?|surfaces?|raised|tiles?|fills?)\b/i, 4], [/\b(placeholders?|borders?|hairlines?|dividers?)\b/i, -5]]), 4);
  const muted = best(others.filter((s) => contrast(s.hex, bg.hex) >= 3), (s) => points(s, [[/\b(muted|secondary) (text|copy|type)\b|\bcaptions?\b|\bmid[- ]?gr[ae]y\b|\bmuted\b/i, 5], [/\b(accents?|buttons?|bands?|footer)\b/i, -5]]), 5);
  const border = best(all.filter((s) => s.hex !== bg.hex), (s) => points(s, [[/\b(borders?|hairlines?|dividers?)\b/i, 5]]), 5);

  return parseLook(
    { bg: bg.hex, ink: ink.hex, accent: accent?.hex ?? ink.hex, accent2: second?.hex, surface: surface?.hex, muted: muted?.hex, border: border?.hex },
    {},
  )?.tokens;
}

// ---------- typefaces ----------

// Name in a prompt -> the free Google Font to use, and how sure that is: 2 the font itself,
// 1 the closest free face to a paid one, 0 a system font that is often only a fallback.
const FONTS: Record<string, [string, number]> = Object.fromEntries([
  ...[
    "Inter Tight", "Inter", "Geist", "Archivo Black", "Archivo", "Poppins", "Manrope", "Fraunces", "Playfair Display", "DM Sans", "DM Serif Display",
    "Space Grotesk", "Roboto Condensed", "Roboto", "Instrument Serif", "Instrument Sans", "Montserrat", "Oswald", "Open Sans", "Public Sans", "Work Sans",
    "Nunito Sans", "Nunito", "Lato", "Raleway", "Syne", "Outfit", "Plus Jakarta Sans", "Sora", "Figtree", "Urbanist", "Lexend", "Bebas Neue", "Anton",
    "Cormorant Garamond", "EB Garamond", "Libre Baskerville", "Lora", "Merriweather", "Crimson Pro", "Newsreader", "Bricolage Grotesque", "Unbounded",
    "Rubik", "Karla", "Source Sans 3", "Source Serif 4", "IBM Plex Sans", "IBM Plex Serif", "Barlow Condensed", "Barlow", "Hanken Grotesk", "Onest",
    "Schibsted Grotesk", "Mulish", "Quicksand", "Josefin Sans", "Jost", "Albert Sans", "Kanit", "Big Shoulders Display", "Young Serif", "Cinzel",
    "Caveat", "Fredoka", "Chakra Petch", "Orbitron", "Rajdhani",
  ].map((n) => [n, [n, 2]] as const),
  ...Object.entries({
    "Neue Haas": "Inter", "Helvetica Neue": "Inter", "Helvetica Now": "Inter", Suisse: "Inter", "Söhne": "Inter", Sohne: "Inter", Graphik: "Inter",
    "Untitled Sans": "Inter", "Aktiv Grotesk": "Inter", Akkurat: "Inter", "SF Pro": "Inter", Switzer: "Inter", "GT America": "Inter", Diatype: "Inter",
    Haffer: "Inter", "Founders Grotesk": "Inter", "Neue Montreal": "Inter Tight", Whyte: "Inter Tight", Aeonik: "Manrope", Satoshi: "Manrope",
    "General Sans": "Plus Jakarta Sans", Favorit: "Space Grotesk", Circular: "Figtree", Gilroy: "Figtree", "Proxima Nova": "Figtree", "GT Walsheim": "Figtree",
    Gotham: "Montserrat", Avenir: "Nunito Sans", Futura: "Jost", "Monument Extended": "Unbounded", "Monument Grotesk": "Schibsted Grotesk",
    "Clash Display": "Syne", "Cabinet Grotesk": "Bricolage Grotesque", Canela: "Fraunces", Recoleta: "Fraunces", Ogg: "Fraunces", Tiempos: "Newsreader",
    "GT Sectra": "Newsreader", Reckless: "Newsreader", "Editorial New": "Instrument Serif", Druk: "Anton", Garamond: "EB Garamond",
  }).map(([n, g]) => [n, [g, 1]] as const),
  ...Object.entries({ Helvetica: "Inter", Arial: "Arimo", Georgia: "Gelasio", "Times New Roman": "Tinos" }).map(([n, g]) => [n, [g, 0]] as const),
]);
// Longest names first, so "Inter Tight" is not read as "Inter".
const FONT_RE = new RegExp(`(?<![\\p{L}-])(${Object.keys(FONTS).sort((a, b) => b.length - a.length).join("|")})(?![\\p{L}])`, "gu");
const TYPE_LINE = /font|typeface|typograph|sans|serif|headline|heading|display|weight|family|grotesk|\btype\b/i;
const HEADING = /head(line|ing)s?\b|\bdisplay\b|\btitles?\b|\bh[12]\b|\bhero\b|\bwordmark\b/i;
const BODY = /\bbody\b|\bparagraphs?\b|\btext\b|\bcopy\b|\bui\b|\binterface\b|\beverything\b|\bthroughout\b/i;
const REFUSED = /\b(not|no|never|avoid|don't|without|instead of|rather than|replac\w+)\b[^.;,]{0,20}$/i;

export function fontsFromPrompt(prompt: string): { heading?: string; body?: string } {
  const found: { font: string; sure: number; heading: boolean; body: boolean; at: number }[] = [];
  for (const { head, line } of linesOf(prompt)) {
    if (!TYPE_LINE.test(line)) continue;
    const typeSection = /typograph|\btype\b|fonts?\b|build/i.test(head) ? 0.5 : 0;
    for (const clause of line.split(/[;,|+]|(?<=\.)\s+/)) {
      for (const m of clause.matchAll(FONT_RE)) {
        if (REFUSED.test(clause.slice(0, m.index))) continue;
        const [font, sure] = FONTS[m[1]];
        // "Playfair Display" must not read as a display face just because of its own name.
        const around = clause.replace(FONT_RE, " ");
        found.push({ font, sure: sure + typeSection, heading: HEADING.test(around), body: BODY.test(around), at: found.length });
      }
    }
  }
  const pick = (mine: "heading" | "body", other: "heading" | "body"): string | undefined => {
    // A face named for this job first, then one named for no job, then whatever there is.
    const rank = (f: (typeof found)[number]) => (f[mine] ? 2 : f[other] ? 0 : 1) * 10 + f.sure;
    return [...found].sort((a, b) => rank(b) - rank(a) || a.at - b.at)[0]?.font;
  };
  return { heading: pick("heading", "body"), body: pick("body", "heading") };
}

export interface PromptLook {
  tokens?: ReferenceLook["tokens"];
  heading?: string;
  body?: string;
}

// One Spec reads its template's prompt several times; keep the last answer.
let last: { prompt: string; look: PromptLook } | null = null;
export function lookFromPrompt(prompt: string): PromptLook {
  if (last?.prompt !== prompt) last = { prompt, look: { tokens: coloursFromPrompt(prompt), ...fontsFromPrompt(prompt) } };
  return last.look;
}
