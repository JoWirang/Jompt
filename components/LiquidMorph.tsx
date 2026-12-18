"use client";
import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";

// The liquid that carries the chat panel in and out. A black blob starts exactly as the cat button
// (a circle), stretches up and out like a drop of liquid until it is the panel's white rectangle, and
// the panel's content fades in on top of it. Closing is the same blob pulling back into the button.
//
// How it is drawn: one SVG path in a fixed full-screen layer, rewritten on every animation frame.
// The outline is a rounded rectangle sampled in 28 points. Each edge of the rectangle moves from the
// button's box to the panel's box with its own delay and a small overshoot, which is what makes the
// drop stretch before it settles; a slow wobble along the outline makes the edge wavy while it
// moves. No blur or SVG filter (those are slow on phones), only one path, so it stays at 60 fps.
// With "reduce motion" nothing is drawn and the panel just appears.

export type MorphPhase = "closed" | "opening" | "open" | "closing";

const OPEN_MS = 760;
const CLOSE_MS = 520;
// Each edge starts moving at this fraction of the way, so the drop stretches before it settles.
// Opening: the top shoots up first, the bottom lifts off the button last. Closing: the far edges
// (left, top) fall back first and the part next to the button is the last to be pulled in.
const DELAY = { l: 0.1, t: 0, r: 0.02, b: 0.2 } as const;
const DELAY_CLOSE = { l: 0, t: 0.02, r: 0.12, b: 0.16 } as const;
const BACK = 1.1; // overshoot of each edge (about 4%)
const REVEAL_AT = 0.58; // the panel's content starts to fade in at this point of the way

interface Box {
  l: number;
  t: number;
  r: number;
  b: number;
  rad: number;
}
interface Pt {
  x: number;
  y: number;
  nx: number;
  ny: number;
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (x: number) => x * x * (3 - 2 * x);
const easeOutBack = (x: number) => {
  const y = x - 1;
  return 1 + (BACK + 1) * y * y * y + BACK * y * y;
};
const easeInOutQuad = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
// Opening: each edge eases in (the drop swells), speeds up, overshoots a little and settles.
const edgeOpen = (prog: number, delay: number) => easeOutBack(smooth(clamp01((prog - delay) / (1 - delay))));
// Closing: no overshoot, a plain ease so the liquid starts to fall back at once.
const edgeClose = (prog: number, delay: number) => 1 - smooth(clamp01((1 - prog - delay) / (1 - delay)));
const f = (n: number) => n.toFixed(1);

type Edges = { l: number; t: number; r: number; b: number };
function box(prog: number, a: Box, b: Box, closing: boolean): Box {
  const d: Edges = closing ? DELAY_CLOSE : DELAY;
  const e = (k: keyof Edges) => (closing ? edgeClose(prog, d[k]) : edgeOpen(prog, d[k]));
  const l = lerp(a.l, b.l, e("l"));
  const t = lerp(a.t, b.t, e("t"));
  const r = Math.max(l + 2, lerp(a.r, b.r, e("r")));
  const bt = Math.max(t + 2, lerp(a.b, b.b, e("b")));
  // Rounder than either end while it moves: a blob, not a box.
  const half = Math.min(r - l, bt - t) / 2;
  const blob = Math.pow(Math.sin(Math.PI * clamp01(prog)), 1.5) * 0.6 * half;
  const rad = Math.min(lerp(a.rad, b.rad, smooth(clamp01(prog * 1.2))) + blob, half);
  return { l, t, r, b: bt, rad };
}

// A rounded rectangle as points with their outward normals, clockwise from the top-left corner.
function outline({ l, t, r, b, rad }: Box): Pt[] {
  const pts: Pt[] = [];
  const arc = (cx: number, cy: number, a0: number) => {
    if (rad < 0.5) {
      pts.push({ x: cx, y: cy, nx: Math.cos(a0 + Math.PI / 4), ny: Math.sin(a0 + Math.PI / 4) });
      return;
    }
    for (let i = 0; i <= 4; i++) {
      const a = a0 + (Math.PI / 2) * (i / 4);
      pts.push({ x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad, nx: Math.cos(a), ny: Math.sin(a) });
    }
  };
  const side = (x0: number, y0: number, x1: number, y1: number, nx: number, ny: number) => {
    for (const k of [1 / 3, 2 / 3]) pts.push({ x: lerp(x0, x1, k), y: lerp(y0, y1, k), nx, ny });
  };
  arc(l + rad, t + rad, Math.PI);
  side(l + rad, t, r - rad, t, 0, -1);
  arc(r - rad, t + rad, 1.5 * Math.PI);
  side(r, t + rad, r, b - rad, 1, 0);
  arc(r - rad, b - rad, 0);
  side(r - rad, b, l + rad, b, 0, 1);
  arc(l + rad, b - rad, 0.5 * Math.PI);
  side(l, b - rad, l, t + rad, -1, 0);
  return pts;
}

// A smooth closed curve through the points (Catmull-Rom turned into cubic Beziers).
function curve(pts: Pt[]): string {
  const n = pts.length;
  let d = `M${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    d += `C${f(p1.x + (p2.x - p0.x) / 6)} ${f(p1.y + (p2.y - p0.y) / 6)} ${f(p2.x - (p3.x - p1.x) / 6)} ${f(p2.y - (p3.y - p1.y) / 6)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return `${d}Z`;
}

export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function LiquidMorph({
  phase,
  panel,
  anchor,
  onArrive,
  onReveal,
}: {
  phase: MorphPhase;
  panel: RefObject<HTMLElement | null>; // the chat panel (its box is where the liquid ends up)
  anchor: () => DOMRect | null; // the cat button (where it starts)
  onArrive: (to: "open" | "closed") => void;
  onReveal: () => void; // the liquid is nearly full: fade the panel's content in
}) {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const prog = useRef(0); // 0 = the button, 1 = the panel
  const boxes = useRef<{ from: Box; to: Box } | null>(null);
  const cb = useRef({ onArrive, onReveal, anchor });
  cb.current = { onArrive, onReveal, anchor };

  const show = (on: boolean) => {
    if (svg.current) svg.current.style.display = on ? "block" : "none";
  };

  const draw = (p: number, now: number, closing: boolean) => {
    const bx = boxes.current;
    const el = path.current;
    if (!bx || !el) return;
    const cur = box(p, bx.from, bx.to, closing);
    const pts = outline(cur);
    // A slow wobble along the edge while it moves; none when it is at rest at either end.
    const amp = Math.min(14, Math.max(1.5, 0.06 * Math.min(cur.r - cur.l, cur.b - cur.t))) * Math.pow(Math.sin(Math.PI * clamp01(p)), 1.2);
    const ph = now / 160;
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const th = (i / n) * Math.PI * 2;
      const d = amp * (0.55 * Math.sin(3 * th + ph) + 0.45 * Math.sin(5 * th - 1.4 * ph + 1.7));
      pts[i].x += pts[i].nx * d;
      pts[i].y += pts[i].ny * d;
    }
    el.setAttribute("d", curve(pts));
    // Black like the button, turning white like the panel as it fills.
    const k = smooth(clamp01((p - 0.18) / 0.45));
    const c = Math.round(lerp(23, 255, k));
    el.setAttribute("fill", `rgb(${c},${c},${c})`);
    el.setAttribute("stroke-opacity", String(smooth(clamp01((p - 0.55) / 0.4))));
  };

  // Measure where the liquid starts and ends. The panel is measured only while it is on screen.
  const measure = () => {
    const a = cb.current.anchor();
    const el = panel.current;
    const prev = boxes.current;
    let to = prev?.to ?? null;
    if (el && el.getClientRects().length > 0) {
      const r = el.getBoundingClientRect();
      to = { l: r.left, t: r.top, r: r.right, b: r.bottom, rad: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0 };
    }
    let from = prev?.from ?? null;
    if (a) {
      const size = Math.min(a.width, a.height);
      const cx = a.left + a.width / 2;
      const cy = a.top + a.height / 2;
      from = { l: cx - size / 2, t: cy - size / 2, r: cx + size / 2, b: cy + size / 2, rad: size / 2 };
    }
    boxes.current = from && to ? { from, to } : null;
  };

  useLayoutEffect(() => {
    if (phase === "open" || phase === "closed") {
      prog.current = phase === "open" ? 1 : 0;
      if (phase === "closed") show(false);
      // Let the panel's own white background take over, then remove the liquid under it.
      if (phase === "open") {
        const t = setTimeout(() => show(false), 260);
        return () => clearTimeout(t);
      }
      return;
    }
    const goal = phase === "opening" ? 1 : 0;
    measure();
    if (!boxes.current || reducedMotion()) {
      prog.current = goal;
      show(false);
      cb.current.onArrive(goal ? "open" : "closed");
      return;
    }
    const p0 = prog.current;
    const dist = Math.abs(goal - p0);
    const dur = (goal ? OPEN_MS : CLOSE_MS) * Math.max(dist, 0.3);
    const start = performance.now();
    let raf = 0;
    let revealed = false;
    show(true);
    draw(p0, start, !goal);
    const frame = (now: number) => {
      const x = clamp01((now - start) / dur);
      const s = easeInOutQuad(x);
      prog.current = lerp(p0, goal, s);
      draw(prog.current, now, !goal);
      if (goal && !revealed && prog.current >= REVEAL_AT) {
        revealed = true;
        cb.current.onReveal();
      }
      if (x < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        prog.current = goal;
        if (!goal) show(false);
        cb.current.onArrive(goal ? "open" : "closed");
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // The window changed shape while the panel is open (a phone turned around): measure again next time.
  useEffect(() => {
    const onResize = () => {
      boxes.current = null;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <svg ref={svg} aria-hidden="true" focusable="false" className="pointer-events-none fixed inset-0 z-[54] h-full w-full print:hidden" style={{ display: "none" }}>
      <path ref={path} fill="#171717" stroke="#EBEBEB" strokeOpacity="0" strokeWidth="1" />
    </svg>
  );
}
