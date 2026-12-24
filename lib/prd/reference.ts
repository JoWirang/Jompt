// What makes a finished site look like the chosen template, and what makes it look machine-made.

// The reference's own colours and typefaces, as the planning model reads them from the template prompt.
export interface ReferenceLook {
  tokens: { ink: string; bg: string; surface: string; muted: string; border: string; accent: string; accent2: string };
  heading?: string;
  body?: string;
}

const HEX = /^#[0-9a-f]{6}$/i;
const FONT = /^[A-Za-z][A-Za-z0-9 ]{1,38}$/;
// Generic families are not Google Fonts names.
const NOT_A_FONT = /^(sans|serif|sans serif|monospace|system|system ui|default|inherit)$/i;

const blend = (a: string, b: string, t: number): string =>
  `#${[1, 3, 5]
    .map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t))
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("")}`.toUpperCase();

// Reads the palette and fonts of a plan. Without a usable background and text colour there is no palette.
export function parseLook(palette: unknown, fonts: unknown): ReferenceLook | undefined {
  const p = (palette && typeof palette === "object" ? palette : {}) as Record<string, unknown>;
  const f = (fonts && typeof fonts === "object" ? fonts : {}) as Record<string, unknown>;
  const hex = (v: unknown) => (typeof v === "string" && HEX.test(v.trim()) ? v.trim().toUpperCase() : "");
  const font = (v: unknown) => {
    const name = typeof v === "string" ? v.trim().replace(/^["']|["']$/g, "") : "";
    return FONT.test(name) && !NOT_A_FONT.test(name) ? name : undefined;
  };
  const bg = hex(p.background) || hex(p.bg);
  const ink = hex(p.ink) || hex(p.text);
  if (!bg || !ink || bg === ink) return undefined;
  const accent = hex(p.accent) || ink;
  return {
    tokens: {
      ink,
      bg,
      surface: hex(p.surface) || blend(bg, ink, 0.04),
      muted: hex(p.muted) || blend(ink, bg, 0.3),
      border: hex(p.border) || blend(bg, ink, 0.12),
      accent,
      accent2: hex(p.accent2) || accent,
    },
    heading: font(f.heading),
    body: font(f.body),
  };
}

export const NO_AI_TELLS =
  "Never add the decorations that make a site look machine-made: no small label (eyebrow or kicker) above a heading, no square or dot marker beside text, no words joined with “·”, no oversized step numbers, no accent line under the logo or a heading, no gradient text or decorative blobs, no emoji, and no run of slogan headlines built on the same pattern.";

// Wording that orders one of those decorations.
const TELL = new RegExp(
  [
    String.raw`\beyebrows?\b|\bkickers?\b|\boverlines?\b`,
    String.raw`(?:uppercase|all[- ]caps|small[- ]caps|letter-?spaced|tracked)[^.;\n]{0,30}\b(?:labels?|tags?)\b`,
    String.raw`\b(?:labels?|tags?)\b[^.;\n]{0,30}\b(?:above|over)\b[^.;\n]{0,24}\b(?:titles?|headlines?|headings?)\b`,
    String.raw`\b(?:square|dot|diamond|amber|accent|colou?red)[- ]markers?\b`,
    String.raw`\b(?:oversized|big|large|giant|huge)\b[^.;\n]{0,20}\bnumerals?\b`,
    String.raw`\bnumerals?\b[^.;\n]{0,24}\d{2,3}\b`,
    String.raw`\b(?:accent|thin|short)\b[^.;\n]{0,20}\b(?:rule|line|bar)\b[^.;\n]{0,12}\b(?:under|below|beneath)\b[^.;\n]{0,20}\b(?:wordmark|logo|title|heading|headline)`,
    String.raw`label kecil|angka besar`,
  ].join("|"),
  "i",
);

// Takes the orders for those decorations out of text a model wrote, clause by clause. Tables stay whole.
export function dropAiTells(text: string): string {
  return text
    .split("\n")
    .map((line) => {
      if (!TELL.test(line) || line.trim().startsWith("|")) return line;
      const kept = line
        .split(/(?<=[.;!?])\s+/)
        .filter((clause) => !TELL.test(clause))
        .join(" ")
        .replace(/;\s*$/, ".");
      // Nothing left but a bullet and a bold label: drop the line.
      return /^\s*(?:[-*]|\d+\.)?\s*(?:\*\*[^*]*\*\*:?)?\s*$/.test(kept) ? null : kept;
    })
    .filter((line) => line !== null)
    .join("\n");
}

// A fact written as sentences is something to know, not a string to paste on the page.
export const isProse = (value: string): boolean => {
  const s = value.trim();
  return !s.includes("\n") && s.length > 110 && (/[.!?]\s+\p{L}{2,}/u.test(s) || s.length > 160);
};
