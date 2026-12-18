"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import AdckerPreview from "@/components/AdckerPreview";
import { useT } from "@/components/Lang";
import type { PreviewSection, PromptRecord } from "@/lib/prompts";

/**
 * PreviewSite — a REAL scrollable mini-website, not a static image.
 * Renders the record's previewSite sections (built from the full prompt:
 * same brand, palette, sections, copy) inside a browser-chrome frame with
 * a fixed-height viewport and its own scroll. Motion follows the v0
 * measurements: scroll reveal 300ms cubic-bezier(.455,.03,.515,.955),
 * hover 150ms cubic-bezier(.4,0,.2,1), accordion 200ms ease-out,
 * marquee 30s linear infinite, chart bars 700ms cubic-bezier(.22,1,.36,1).
 * The WebP thumbnail is only a loading poster until this mounts.
 */

const FALLBACK_PALETTE = {
  accent: "#2563EB", accent2: "#1E40AF", bg: "#FFFFFF", ink: "#171717",
  muted: "#52525B", surface: "#F4F4F5", chip: "#EFF6FF",
};

function domainFor(brand: string) {
  const d = brand.toLowerCase().replace(/[^a-z0-9]+/g, "");
  return (d || "mysite") + ".example";
}

function isDarkHex(hex: string) {
  const h = hex.replace("#", "").trim();
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  if (full.length !== 6) return false;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) < 128;
}

function useReveal(containerRef: React.RefObject<HTMLDivElement | null>, mounted: boolean, dep: unknown) {
  useEffect(() => {
    if (!mounted || !containerRef.current) return;
    const root = containerRef.current;
    const els = root.querySelectorAll<HTMLElement>(".pv-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) (e.target as HTMLElement).classList.add("pv-reveal-visible");
        }
      },
      { root, threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, dep]);
}

export type PreviewDevice = "desktop" | "mobile";

type FrameBox = { w: number; h: number } | null;

// Widths the generated site is laid out at inside the frame. Desktop is at
// least 1024 px wide and is scaled down to fit narrower screens (a laptop
// frame is already wider, so it stays 1:1). Mobile is a phone-sized column.
const DESKTOP_MIN_WIDTH = 1024;
const MOBILE_WIDTH = 390;

// Where the iframe sits inside its box. Until the box is measured (and for
// the first paint) it simply fills it, which is also how phones look.
// `column` is true when a phone-sized column is centred with space around it.
function frameLayout(device: PreviewDevice | null, box: FrameBox): { style: React.CSSProperties; column: boolean } {
  const fill = { style: { left: 0, width: "100%", height: "100%" } as React.CSSProperties, column: false };
  if (!device || !box || box.w === 0) return fill;
  if (device === "mobile") {
    // On a phone the frame is already phone-sized, so fill it; wider screens get a centred column.
    if (box.w <= 430) return fill;
    return { style: { left: (box.w - MOBILE_WIDTH) / 2, width: MOBILE_WIDTH, height: "100%" }, column: true };
  }
  const width = Math.max(box.w, DESKTOP_MIN_WIDTH);
  const scale = box.w / width;
  if (scale >= 1) return fill;
  return {
    style: { left: 0, width, height: box.h / scale, transform: `scale(${scale})`, transformOrigin: "0 0" },
    column: false,
  };
}

export default function PreviewSite({
  record,
  siteSrc = null,
  device = null,
  onFrameShown,
}: {
  record: PromptRecord;
  siteSrc?: string | null;
  /** Screen size to lay the live site out at. null = fill the frame (before the page knows the screen). */
  device?: PreviewDevice | null;
  /** Tells the parent whether the live-site frame (not the structured view) is showing. */
  onFrameShown?: (shown: boolean) => void;
}) {
  const t = useT();
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<"html" | "structured">(siteSrc ? "html" : "structured");
  const frameRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<{ w: number; h: number } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [cart, setCart] = useState(0);
  const [subscribed, setSubscribed] = useState(false);
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const [copiedCode, setCopiedCode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const site = record.previewSite ?? {
    brand: record.title.split(" — ")[0],
    palette: FALLBACK_PALETTE,
    nav: ["Home", "About", "Work", "Contact"],
    sections: [
      { type: "hero", title: record.title, text: record.promptExcerpt, button: "Get started" } as PreviewSection,
      { type: "features", title: "What you get", items: record.tags.slice(0, 4).map((t) => ({ title: t, text: "One plain sentence about " + t + "." })) } as PreviewSection,
      { type: "cta", title: record.title, text: record.promptExcerpt, button: "Get started" } as PreviewSection,
    ],
  };
  const pal = site.palette;
  const isDark = isDarkHex(pal.bg);
  const lineBorder = isDark ? "rgba(255,255,255,0.14)" : "#EBEBEB";
  const cardBg = isDark ? pal.surface : "#FFFFFF";
  const sections = site.sections;

  useEffect(() => {
    setMounted(true);
  }, []);
  useReveal(containerRef, mounted, record.slug);

  const frameShown = Boolean(siteSrc) && mode === "html";
  const layout = frameLayout(device, frame);
  useEffect(() => {
    onFrameShown?.(frameShown);
  }, [frameShown, onFrameShown]);

  // Size of the frame box, so Desktop can be scaled to fit it.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const read = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      setFrame((prev) => (prev && prev.w === w && prev.h === h ? prev : { w, h }));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [frameShown]);

  const flip = (i: number) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };

  const section = (s: PreviewSection, key: number) => {
    const wrap = "pv-reveal px-5 py-8 sm:px-8";
    switch (s.type) {
      case "hero":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: pal.accent }}>{site.brand}</p>
            <h3 className="mt-2 text-[26px] font-bold leading-tight sm:text-[32px]" style={{ color: pal.ink }}>{s.title}</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed" style={{ color: pal.muted }}>{s.text}</p>
            <div className="mt-4 flex gap-2">
              <span className="rounded-lg px-4 py-2 text-sm font-medium text-white" style={{ background: pal.accent }}>{s.button}</span>
              <span className="rounded-lg border px-4 py-2 text-sm font-medium" style={{ borderColor: lineBorder, color: pal.ink, background: pal.bg }}>Learn more</span>
            </div>
          </div>
        );
      case "features":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {s.items.map((it, i) => (
                <div key={i} className="pv-card rounded-xl border p-4" style={{ borderColor: lineBorder, background: pal.surface }}>
                  <p className="text-sm font-semibold" style={{ color: pal.ink }}>{it.title}</p>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: pal.muted }}>{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case "stats":
        return (
          <div key={key} className={wrap} style={{ background: pal.surface }}>
            <div className="grid grid-cols-3 gap-3">
              {s.items.map((it, i) => (
                <div key={i} className="rounded-xl border p-4 text-center" style={{ borderColor: lineBorder, background: cardBg }}>
                  <p className="text-lg font-bold" style={{ color: pal.ink }}>{it.value}</p>
                  <p className="mt-0.5 text-[11px]" style={{ color: pal.muted }}>{it.label}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case "products":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {s.items.map((it, i) => (
                <div key={i} className="pv-card overflow-hidden rounded-xl border" style={{ borderColor: lineBorder, background: pal.bg }}>
                  <div className="flex h-20 items-center justify-center text-2xl" style={{ background: pal.chip }}>{it.name.charAt(0)}</div>
                  <div className="p-3">
                    <p className="text-sm font-semibold" style={{ color: pal.ink }}>{it.name}</p>
                    <p className="mt-0.5 text-xs" style={{ color: pal.muted }}>{it.price}</p>
                    <button type="button" onClick={() => setCart((c) => c + 1)} className="mt-2 w-full rounded-lg py-1.5 text-xs font-medium text-white" style={{ background: pal.accent }}>Add to cart</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "chart":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 flex h-32 items-end gap-2 rounded-xl border p-4" style={{ borderColor: lineBorder, background: pal.surface }}>
              {s.bars.map((b, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <div className="pv-bar w-full rounded-t" style={{ height: `${b.value}%`, background: pal.accent }} />
                  <span className="text-[10px]" style={{ color: pal.muted }}>{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "table":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 overflow-hidden rounded-xl border" style={{ borderColor: lineBorder }}>
              {s.rows.map((row, i) => (
                <div key={i} className="pv-row flex items-center justify-between px-4 py-2.5 text-sm" style={{ background: i % 2 ? pal.surface : pal.bg }}>
                  <span style={{ color: pal.ink }}>{row[0]}</span>
                  <span className="text-xs" style={{ color: pal.muted }}>{row[1]}</span>
                  <span className="font-semibold" style={{ color: pal.ink }}>{row[2]}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "testimonials":
        return (
          <div key={key} className={wrap} style={{ background: pal.surface }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {s.items.map((it, i) => (
                <figure key={i} className="rounded-xl border p-4" style={{ borderColor: lineBorder, background: cardBg }}>
                  <blockquote className="text-sm leading-relaxed" style={{ color: pal.ink }}>&ldquo;{it.quote}&rdquo;</blockquote>
                  <figcaption className="mt-2 text-xs" style={{ color: pal.muted }}>{it.name} — {it.role}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        );
      case "pricing":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {s.items.map((it, i) => (
                <div key={i} className="pv-card rounded-xl border p-4" style={{ borderColor: i === 1 ? pal.accent : lineBorder, background: i === 1 ? pal.chip : pal.bg }}>
                  <p className="text-sm font-semibold" style={{ color: pal.ink }}>{it.name}</p>
                  <p className="mt-1 text-xl font-bold" style={{ color: pal.ink }}>{it.price}</p>
                  <ul className="mt-2 space-y-1">
                    {it.features.map((f, j) => <li key={j} className="text-xs" style={{ color: pal.muted }}>✓ {f}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      case "faq":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 space-y-2">
              {s.items.map((it, i) => {
                const open = openFaq === i;
                return (
                  <div key={i} className="overflow-hidden rounded-xl border" style={{ borderColor: lineBorder, background: pal.surface }}>
                    <button type="button" onClick={() => setOpenFaq(open ? null : i)} className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium" style={{ color: pal.ink }}>
                      {it.q}
                      <span className="pv-chevron text-lg leading-none" style={{ transform: open ? "rotate(45deg)" : "none" }}>+</span>
                    </button>
                    <div className="accordion-panel grid" style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}>
                      <div className="overflow-hidden"><p className="px-4 pb-3 text-sm" style={{ color: pal.muted }}>{it.a}</p></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case "showcase":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 flex h-44 items-center justify-center rounded-xl text-4xl font-bold" style={{ background: pal.chip, color: pal.accent }}>{s.title.charAt(0)}</div>
            <p className="mt-3 text-sm" style={{ color: pal.muted }}>{s.text}</p>
          </div>
        );
      case "grid":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {s.items.map((it, i) => (
                <div key={i} className="pv-card overflow-hidden rounded-xl border" style={{ borderColor: lineBorder, background: pal.bg }}>
                  <div className="flex h-24 items-center justify-center text-xl font-bold" style={{ background: i % 2 ? pal.surface : pal.chip, color: pal.accent }}>{it.title.charAt(0)}</div>
                  <div className="flex items-center justify-between p-3">
                    <p className="text-sm font-semibold" style={{ color: pal.ink }}>{it.title}</p>
                    <span className="text-xs" style={{ color: pal.accent }}>{it.meta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "steps":
        return (
          <div key={key} className={wrap} style={{ background: pal.surface }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <ol className="mt-4 space-y-3">
              {s.items.map((it) => (
                <li key={it.n} className="flex gap-3 rounded-xl border p-4" style={{ borderColor: lineBorder, background: cardBg }}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: pal.accent }}>{it.n}</span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: pal.ink }}>{it.title}</p>
                    <p className="mt-0.5 text-xs" style={{ color: pal.muted }}>{it.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        );
      case "marquee":
        return (
          <div key={key} className="pv-reveal overflow-hidden border-y py-4" style={{ borderColor: lineBorder, background: pal.bg }}>
            <div className="pv-marquee flex w-max gap-10 whitespace-nowrap">
              {[...s.items, ...s.items].map((n, i) => (
                <span key={i} className="text-sm font-semibold tracking-wide" style={{ color: pal.muted }}>{n}</span>
              ))}
            </div>
          </div>
        );
      case "newsletter":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <p className="mt-1 text-sm" style={{ color: pal.muted }}>{s.text}</p>
            {subscribed ? (
              <p className="mt-3 rounded-lg px-4 py-2.5 text-sm font-medium" style={{ background: pal.chip, color: pal.ink }}>You are subscribed. Welcome aboard.</p>
            ) : (
              <div className="mt-3 flex gap-2">
                <input type="email" placeholder="you@example.com" aria-label="Email address" className="prompt-box min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm outline-none" style={{ borderColor: lineBorder, background: cardBg, color: pal.ink }} />
                <button type="button" onClick={() => setSubscribed(true)} className="rounded-lg px-4 py-2 text-sm font-medium text-white" style={{ background: pal.accent }}>Subscribe</button>
              </div>
            )}
          </div>
        );
      case "cta":
        return (
          <div key={key} className={wrap} style={{ background: pal.surface }}>
            <div className="rounded-xl p-6 text-center" style={{ background: pal.ink }}>
              <h4 className="text-xl font-bold text-white">{s.title}</h4>
              <p className="mx-auto mt-2 max-w-md text-sm text-neutral-300">{s.text}</p>
              <span className="mt-4 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-medium" style={{ color: pal.ink }}>{s.button}</span>
            </div>
          </div>
        );
      case "list":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 overflow-hidden rounded-xl border" style={{ borderColor: lineBorder }}>
              {s.items.map((it, i) => (
                <div key={i} className="pv-row flex items-center justify-between border-b px-4 py-3 text-sm last:border-0" style={{ borderColor: lineBorder, background: pal.bg }}>
                  <span style={{ color: pal.ink }}>{it.title}</span>
                  <span className="flex items-center gap-2 text-xs" style={{ color: pal.muted }}>{it.meta} <span>›</span></span>
                </div>
              ))}
            </div>
          </div>
        );
      case "bars":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 space-y-3">
              {s.items.map((it, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs" style={{ color: pal.muted }}><span>{it.label}</span><span>{it.value}%</span></div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full" style={{ background: pal.surface }}>
                    <div className="pv-bar-h h-full rounded-full" style={{ width: `${it.value}%`, background: pal.accent }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "about":
        return (
          <div key={key} className={wrap} style={{ background: pal.surface }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <p className="mt-2 max-w-lg text-sm leading-relaxed" style={{ color: pal.muted }}>{s.text}</p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed" style={{ color: pal.muted }}>Two short paragraphs. Plain, direct, no hype — the work speaks first, the bio second.</p>
          </div>
        );
      case "game":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {s.tiles.map((t, i) => (
                <button key={i} type="button" onClick={() => flip(i)} className="pv-card flex h-14 items-center justify-center rounded-xl border text-lg font-bold" style={{ borderColor: lineBorder, background: flipped.has(i) ? pal.accent : pal.surface, color: flipped.has(i) ? "#fff" : pal.ink }}>
                  {flipped.has(i) ? t : "?"}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs" style={{ color: pal.muted }}>Tap a tile to flip it. Match pairs to clear the board.</p>
          </div>
        );
      case "phone":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <div className="mx-auto w-[280px] overflow-hidden rounded-[2rem] border-4 border-[#171717] bg-white shadow-lg">
              <div className="flex justify-between px-4 pt-3 text-[10px] text-neutral-500"><span>9:41</span><span>●●● ▮</span></div>
              <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: pal.accent }}>{site.brand}</p>
                <h4 className="mt-1 text-lg font-bold leading-tight" style={{ color: pal.ink }}>{s.title}</h4>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: pal.muted }}>{s.text}</p>
                <div className="mt-3 space-y-2">
                  {s.items.map((it, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg px-3 py-2 text-xs" style={{ background: pal.surface, color: pal.ink }}>
                      <span>{it}</span><span>›</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-around border-t px-2 py-2.5 text-[10px]" style={{ borderColor: lineBorder, color: pal.muted }}>
                <span className="font-semibold" style={{ color: pal.accent }}>Home</span><span>Search</span><span>Saved</span><span>Profile</span>
              </div>
            </div>
          </div>
        );
      case "tokens":
        return (
          <div key={key} className={wrap} style={{ background: pal.bg }}>
            <h4 className="text-lg font-semibold" style={{ color: pal.ink }}>{s.title}</h4>
            <div className="mt-4 flex gap-3">
              {s.items.map((it, i) => (
                <div key={i} className="flex-1 rounded-xl border p-3" style={{ borderColor: lineBorder, background: pal.bg }}>
                  <div className="h-10 rounded-lg border" style={{ background: it.value, borderColor: lineBorder }} />
                  <p className="mt-2 text-xs font-semibold" style={{ color: pal.ink }}>{it.label}</p>
                  <p className="text-[11px]" style={{ color: pal.muted }}>{it.value}</p>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Faithful one-off renderer (after all hooks — hooks must run in the
  // same order every render): the real Adcker prompt is reproduced 1:1
  // from its own data in components/AdckerPreview. Everything else uses
  // the generic per-category renderers below.
  if (record.previewSite?.kind === "adcker" && record.previewSite.adcker) {
    return <AdckerPreview record={record} />;
  }

  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-[#EBEBEB] bg-white shadow-sm">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-[#EBEBEB] bg-[#FAFAFA] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EBEBEB]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EBEBEB]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EBEBEB]" />
          <span className="ml-2 hidden rounded-md bg-white px-3 py-1 text-xs text-neutral-500 sm:block">{domainFor(site.brand)}</span>
          <div className="ml-auto flex items-center gap-1.5">
            {cart > 0 && (
              <span className="rounded-full bg-[#171717] px-2.5 py-0.5 text-xs font-medium text-white">{t("pv.cart", { n: cart })}</span>
            )}
            {siteSrc && (
              <>
                <button
                  type="button"
                  onClick={() => setMode("html")}
                  className={`min-h-8 rounded-md border px-3 py-1 text-xs font-medium transition-colors coarse:min-h-10 duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    mode === "html"
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-[#EBEBEB] bg-white text-[#171717] hover:border-[hsl(0,0%,79%)]"
                  }`}
                >
                  {t("pv.liveHtml")}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("structured")}
                  className={`min-h-8 rounded-md border px-3 py-1 text-xs font-medium transition-colors coarse:min-h-10 duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    mode === "structured"
                      ? "border-[#171717] bg-[#171717] text-white"
                      : "border-[#EBEBEB] bg-white text-[#171717] hover:border-[hsl(0,0%,79%)]"
                  }`}
                >
                  {t("pv.structured")}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Scrollable live site — iframe HTML when available, else poster + structured preview */}
        {siteSrc && mode === "html" ? (
          <div
            ref={frameRef}
            className={`relative h-[72dvh] max-h-[640px] min-h-[380px] w-full overflow-hidden sm:h-[640px] ${layout.column ? "bg-[#F4F4F5]" : "bg-white"}`}
          >
            <iframe
              title={t("pv.title", { title: record.title })}
              src={siteSrc}
              sandbox="allow-scripts"
              className={`absolute top-0 bg-white ${layout.column ? "border-x border-[#EBEBEB]" : "border-0"}`}
              style={layout.style}
            />
          </div>
        ) : !mounted && record.preview ? (
          <div className="relative h-[72dvh] max-h-[640px] min-h-[380px] sm:h-[640px]">
            <Image src={record.preview} alt={t("card.altPreview", { title: record.title })} fill className="object-cover" priority={false} />
            <div className="shimmer absolute inset-0 bg-white/40" />
          </div>
        ) : (
          <div ref={containerRef} className="fade-in-soft relative h-[72dvh] max-h-[640px] min-h-[380px] overflow-y-auto overscroll-contain sm:h-[640px]" style={{ background: pal.bg, scrollBehavior: "smooth" }}>
            {/* Mini nav, sticky inside the preview viewport */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b px-5 py-3 backdrop-blur sm:px-8" style={{ borderColor: lineBorder, background: pal.bg + "F2" }}>
              <span className="text-sm font-bold" style={{ color: pal.ink }}>{site.brand}</span>
              <nav className="hidden items-center gap-4 text-xs sm:flex" style={{ color: pal.muted }}>
                {site.nav.map((n) => <span key={n} className="pv-link cursor-pointer">{n}</span>)}
              </nav>
              <span className="rounded-lg px-3 py-1.5 text-xs font-medium text-white" style={{ background: pal.accent }}>Get started</span>
            </div>
            {sections.map((s, i) => section(s, i))}
            <footer className="border-t px-5 py-6 sm:px-8" style={{ borderColor: lineBorder, background: pal.surface }}>
              <p className="text-sm font-semibold" style={{ color: pal.ink }}>{site.brand}</p>
              <p className="mt-1 text-xs" style={{ color: pal.muted }}>© 2026 {site.brand}. All rights reserved. · Privacy · Terms</p>
            </footer>
          </div>
        )}
      </div>
      <p className="mt-2 text-xs text-neutral-400">
        {t("pv.foot")}
      </p>
    </div>
  );
}
