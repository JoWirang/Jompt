// Outline of the home usage card (components/SiteStats.tsx): ONE closed path for the card and the cat's
// head. The head and ears (lib/stats-head.ts, generated from the logo by scripts/make-stats-head.py)
// grow out of the card's top edge through wide concave fillets, so there is no overlay, no seam and
// nothing that can come apart while the card squashes and bounces. The card around it is a soft blob:
// uneven corners, a gentle hump in the top edge and a slightly sagging belly (no drips).
//
// Coordinates are centred on the cat: x runs from -w/2 to +w/2 (draw the path inside
// translate(w/2 0)), y = 0 is the card's top edge and y = h its bottom; the head is at negative y.
import { HEAD } from "@/lib/stats-head";

// How far the head reaches above the card's top edge (px): the space the page must keep free above it.
export const HEAD_RISE = HEAD.rise;
// The narrowest card the head fits on: the head's shoulders plus a short flat edge and a corner on each side.
export const MIN_CARD_W = Math.ceil(2 * (HEAD.half + 46));

const K = 0.5523; // quarter circle as a cubic curve
const f = (n: number) => n.toFixed(1);
const pt = (x: number, y: number) => `${f(x)} ${f(y)}`;

// The path of a card w x h px wide and tall, head included, plus the nose and eye holes (fill-rule evenodd).
export function blobPath(w: number, h: number): string {
  const hw = w / 2;
  const room = Math.max(8, hw - HEAD.half - 6); // flat edge available beside the shoulders
  const rTL = Math.min(30, room);
  const rTR = Math.min(22, room);
  const rBR = 34;
  const rBL = 26;
  const p: string[] = [];

  // top-left corner, the top edge (a low hump) up to the left shoulder
  p.push(`M${pt(-hw, rTL)}`);
  p.push(`C${pt(-hw, rTL * (1 - K))} ${pt(-hw + rTL * (1 - K), 0)} ${pt(-hw + rTL, 0)}`);
  const runL = hw - HEAD.half - rTL;
  p.push(`C${pt(-hw + rTL + runL * 0.35, -2.2)} ${pt(-hw + rTL + runL * 0.75, 0)} ${pt(-HEAD.half, 0)}`);
  // the head: left shoulder, ear, ear, right shoulder
  const c = HEAD.curves;
  for (let i = 0; i < c.length; i += 6) {
    p.push(`C${pt(c[i], c[i + 1])} ${pt(c[i + 2], c[i + 3])} ${pt(c[i + 4], c[i + 5])}`);
  }
  // the top edge on the right (a very low dip), top-right corner, right edge, bottom-right corner
  const runR = hw - rTR - HEAD.half;
  p.push(`C${pt(HEAD.half + runR * 0.25, 0)} ${pt(HEAD.half + runR * 0.65, 1.6)} ${pt(hw - rTR, 0)}`);
  p.push(`C${pt(hw - rTR * (1 - K), 0)} ${pt(hw, rTR * (1 - K))} ${pt(hw, rTR)}`);
  p.push(`L${pt(hw, h - rBR)}`);
  p.push(`C${pt(hw, h - rBR * (1 - K))} ${pt(hw - rBR * (1 - K), h)} ${pt(hw - rBR, h)}`);
  // the belly sags a little, more on one side, then the bottom-left corner and the left edge
  const span = w - rBR - rBL;
  p.push(`C${pt(hw - rBR - span * 0.3, h + 3.4)} ${pt(-hw + rBL + span * 0.3, h + 2.2)} ${pt(-hw + rBL, h)}`);
  p.push(`C${pt(-hw + rBL * (1 - K), h)} ${pt(-hw, h - rBL * (1 - K))} ${pt(-hw, h - rBL)}`);
  p.push("Z");
  return p.join(" ") + " " + HEAD.holes.join(" ");
}
