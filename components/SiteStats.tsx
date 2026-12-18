"use client";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import localFont from "next/font/local";
import { useLang, useT } from "@/components/Lang";
import { LOCALE } from "@/lib/i18n";
import { blobPath, HEAD_RISE, MIN_CARD_W } from "@/lib/stats-blob";
import { HEAD } from "@/lib/stats-head";
import { COPY_COUNTED_EVENT } from "@/lib/track";

// The numbers use Bagel Fat One, cut down to the digits (app/fonts/README.md): its fat, round
// shapes and small counters are the closest match to the wordmark. Our own file, no other site.
const digitFont = localFont({
  src: "../app/fonts/bagel-fat-one-digits.woff2",
  weight: "400",
  display: "swap",
  fallback: ["ui-rounded", "system-ui", "sans-serif"],
});

interface Totals {
  specs: number;
  copies: number;
}

// A change in a total: `id` restarts its animation, `n` is how many were added.
interface Pulse {
  id: number;
  n: number;
}

// How the card stays live: ask for the totals every POLL_MS while the tab is visible, for at most
// MAX_POLLS asks per visit (a tab left open does not keep the database awake all day). Coming
// back to the tab asks at once and starts counting again.
const POLL_MS = 10_000;
const MAX_POLLS = 60;
// A copy by this visitor is shown at once; if the server has not counted it after this long
// (the request failed or was limited), it is dropped from the number again.
const LOCAL_COPY_TTL_MS = 30_000;

// Counts up to `target` (and from the shown value to a new one), so the numbers feel alive.
// With "reduce motion" on, it jumps straight to the number.
function useCountUp(target: number): number {
  const [shown, setShown] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = target;
      setShown(target);
      return;
    }
    const duration = Math.min(1100, 350 + Math.abs(target - start) * 6);
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      const value = k === 1 ? target : Math.round(start + (target - start) * eased);
      from.current = value;
      setShown(value);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Frames do not run in a background tab or a hidden pane: land on the number anyway.
    const done = setTimeout(() => {
      cancelAnimationFrame(raf);
      from.current = target;
      setShown(target);
    }, duration + 300);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, [target]);
  return shown;
}

// Size of an element, kept up to date (the card grows with its numbers and its language). The first
// read uses whole pixels (the card is still scaling in); the observer then gives the exact, fractional
// box, which is not affected by transforms, so the drawn outline lines up with the row to the pixel.
function useBoxSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = (w: number, h: number) =>
      setSize((s) => (s && Math.abs(s.w - w) < 0.05 && Math.abs(s.h - h) < 0.05 ? s : { w, h }));
    set(el.offsetWidth, el.offsetHeight);
    const ro = new ResizeObserver((entries) => {
      const box = entries[0]?.borderBoxSize?.[0];
      if (box) set(box.inlineSize, box.blockSize);
      else set(el.offsetWidth, el.offsetHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

// A number in the logo's lettering. The font's digits have different widths, so each character gets
// a fixed-width cell: the card does not change width while the number counts up.
function BrandNumber({ text }: { text: string }) {
  const chars = [...text];
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={`${digitFont.className} inline-flex justify-center`}>
        {chars.map((ch, i) => (
          <span key={chars.length - i} className={`inline-block text-center ${/\d/.test(ch) ? "w-[0.68em]" : "w-[0.3em]"}`}>
            {ch}
          </span>
        ))}
      </span>
    </>
  );
}

// Number sizes (phone / wider screens): long numbers get smaller so both always fit the card.
const NUMBER_SIZE = [
  "text-[30px] leading-9 sm:text-[38px] sm:leading-[44px]",
  "text-[26px] leading-8 sm:text-[32px] sm:leading-10",
  "text-[21px] leading-7 sm:text-[27px] sm:leading-9",
];

function Stat({
  value,
  label,
  locale,
  pulse,
  size,
}: {
  value: number;
  label: string;
  locale: string;
  pulse: Pulse | null;
  size: number;
}) {
  const shown = useCountUp(value);
  return (
    <div className="relative min-w-0 px-4 text-center sm:px-7">
      <div
        key={pulse ? `pop${pulse.id}` : "still"}
        className={`font-normal ${NUMBER_SIZE[size]} ${pulse ? "stat-pop" : ""}`}
      >
        <BrandNumber text={shown.toLocaleString(locale)} />
      </div>
      <div className="mt-0.5 whitespace-nowrap text-xs text-white/70">{label}</div>
      {pulse && (
        <span
          key={`plus${pulse.id}`}
          className={`stat-plus pointer-events-none absolute left-1/2 top-0.5 rounded-full bg-emerald-400 px-2 py-px text-[12px] leading-4 text-[#171717] ${digitFont.className}`}
          aria-hidden="true"
        >
          +{pulse.n.toLocaleString(locale)}
        </span>
      )}
    </div>
  );
}

// Four-point sparkles that fly out of the cat's head when a Spec is generated (--sx/--sy: where they end).
// They start inside the head and stay below the space the page keeps free above it.
const SPARKS = [
  { x: -62, y: -14, size: 15, delay: 0 },
  { x: 64, y: -20, size: 17, delay: 60 },
  { x: -42, y: -34, size: 12, delay: 120 },
  { x: 46, y: -38, size: 13, delay: 180 },
];

// The card is one jelly: the whole thing (head, ears, numbers) squashes and stretches from its base.
// A prompt copied makes a small hop; a Spec generated makes a bigger, wobblier one. Played with the
// Web Animations API so every event restarts it without re-mounting the numbers (they keep counting).
const JELLY: Record<"copy" | "spec", { frames: Keyframe[]; ms: number }> = {
  copy: {
    ms: 680,
    frames: [
      { transform: "translateY(0) scale(1, 1)" },
      { transform: "translateY(0) scale(1.04, .94)", offset: 0.18 },
      { transform: "translateY(-6px) scale(.97, 1.05)", offset: 0.42 },
      { transform: "translateY(0) scale(1.03, .96)", offset: 0.66 },
      { transform: "translateY(0) scale(.994, 1.012)", offset: 0.84 },
      { transform: "translateY(0) scale(1, 1)" },
    ],
  },
  spec: {
    ms: 1000,
    frames: [
      { transform: "translateY(0) scale(1, 1) rotate(0deg)" },
      { transform: "translateY(0) scale(1.05, .93) rotate(0deg)", offset: 0.15 },
      { transform: "translateY(-10px) scale(.96, 1.08) rotate(-1.4deg)", offset: 0.35 },
      { transform: "translateY(-2px) scale(1.04, .96) rotate(1.4deg)", offset: 0.55 },
      { transform: "translateY(-6px) scale(.985, 1.03) rotate(-.8deg)", offset: 0.74 },
      { transform: "translateY(0) scale(1.008, .99) rotate(.3deg)", offset: 0.9 },
      { transform: "translateY(0) scale(1, 1) rotate(0deg)" },
    ],
  },
};

// The card itself: the stats in a row, with ONE black shape (lib/stats-blob.ts: the card and the cat's
// head and ears as a single outline) drawn behind them at their measured size. The eyes and nose are
// holes in it; the eyelids blink over them.
function BlobCard({ happy, children }: { happy: number; children: ReactNode }) {
  const [ref, size] = useBoxSize<HTMLDivElement>();
  return (
    <>
      {size && (
        <svg
          className="pointer-events-none absolute left-0 top-0 overflow-visible"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          aria-hidden="true"
          focusable="false"
        >
          <g transform={`translate(${size.w / 2} 0)`}>
            <path d={blobPath(size.w, size.h)} fill="#171717" fillRule="evenodd" />
            {/* Same black as the shape, so a closed lid hides the hole. After a Spec the eyes squint happily. */}
            <g key={happy} className={happy ? "stats-happy" : undefined}>
              {HEAD.lids.map((l, i) => (
                <ellipse key={i} className="cat-eyelid" cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill="#171717" />
              ))}
            </g>
          </g>
        </svg>
      )}
      <span className="pointer-events-none absolute right-[18px] top-2.5 flex h-2 w-2" aria-hidden="true">
        <span className="live-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <div
        ref={ref}
        style={{ minWidth: MIN_CARD_W }}
        className="relative flex items-stretch justify-center divide-x divide-white/15 px-2 pb-5 pt-5 text-white sm:px-4"
      >
        {children}
      </div>
    </>
  );
}

// The home page's usage card: real totals from /api/stats ("Specs generated", "prompts copied"),
// kept live by polling. It is drawn like the logo: one solid black blob whose top edge grows into the
// Jompt cat's head and ears (a single outline, lib/stats-blob.ts), with the eyes and nose showing the
// page colour through. Both totals always show, even at 0 (the numbers are never invented), and the
// card is gone if they cannot be loaded. The space is held while loading, so the page does not jump.
//
// Every change has its own animation, whoever caused it: a prompt copied (by this visitor or
// anyone else) makes the whole card hop like jelly and floats "+1" up from "Prompts copied"; a Spec
// generated makes it jump higher, wobble, squint its eyes and throw sparkles, with "+1" floating up
// from "Specs generated". At rest it breathes slowly and blinks (see globals.css).
export default function SiteStats() {
  const t = useT();
  const { lang } = useLang();
  const [totals, setTotals] = useState<Totals | null>(null);
  const [failed, setFailed] = useState(false);
  const [specPulse, setSpecPulse] = useState<Pulse | null>(null);
  const [copyPulse, setCopyPulse] = useState<Pulse | null>(null);
  const [move, setMove] = useState<{ id: number; kind: "copy" | "spec" } | null>(null);
  const jelly = useRef<HTMLDivElement>(null);
  const server = useRef<Totals | null>(null); // the last totals the server gave
  const local = useRef<number[]>([]); // times of this visitor's copies the server has not counted yet
  const ids = useRef(0);

  useEffect(() => {
    let alive = true;
    let busy = false;
    let polls = 0;

    const fire = (kind: "copy" | "spec", n: number) => {
      const id = ++ids.current;
      (kind === "copy" ? setCopyPulse : setSpecPulse)({ id, n });
      setMove({ id, kind });
    };

    const apply = (j: Totals) => {
      const prev = server.current;
      server.current = j;
      const now = Date.now();
      local.current = local.current.filter((at) => now - at < LOCAL_COPY_TTL_MS);
      if (prev) {
        const newSpecs = j.specs - prev.specs;
        let newCopies = j.copies - prev.copies;
        if (newCopies > 0) {
          // This visitor's own copies are already on screen: only the rest is news.
          const own = Math.min(local.current.length, newCopies);
          local.current.splice(0, own);
          newCopies -= own;
        }
        if (newSpecs > 0) fire("spec", newSpecs);
        if (newCopies > 0) fire("copy", newCopies);
      }
      setTotals({ specs: j.specs, copies: j.copies + local.current.length });
    };

    const load = () => {
      if (busy) return;
      busy = true;
      fetch("/api/stats", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((j: Partial<Totals> | null) => {
          if (!alive) return;
          if (j && Number.isFinite(j.specs) && Number.isFinite(j.copies)) {
            apply({ specs: Number(j.specs), copies: Number(j.copies) });
          } else if (!server.current) {
            setFailed(true); // a later failed poll just keeps the numbers already shown
          }
        })
        .catch(() => alive && !server.current && setFailed(true))
        .finally(() => {
          busy = false;
        });
    };

    load();
    const timer = setInterval(() => {
      if (document.visibilityState === "visible" && polls < MAX_POLLS) {
        polls++;
        load();
      }
    }, POLL_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        polls = 0;
        load();
      }
    };
    document.addEventListener("visibilitychange", onVisible);

    // This visitor just copied a prompt: show it without waiting for the next poll.
    const onCopy = () => {
      if (!server.current) return;
      local.current.push(Date.now());
      setTotals((s) => (s ? { ...s, copies: s.copies + 1 } : s));
      fire("copy", 1);
    };
    window.addEventListener(COPY_COUNTED_EVENT, onCopy);

    return () => {
      alive = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener(COPY_COUNTED_EVENT, onCopy);
    };
  }, []);

  // Play the jelly for each new event (restarts if one is still running).
  useEffect(() => {
    const el = jelly.current;
    if (!move || !el || typeof el.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { frames, ms } = JELLY[move.kind];
    el.animate(frames, { duration: ms, easing: "cubic-bezier(.3, .7, .4, 1)" });
  }, [move]);

  if (failed) return null;

  const locale = LOCALE[lang];
  const specsLabel = totals ? t(totals.specs === 1 ? "stats.specsOne" : "stats.specsMany") : "";
  const copiesLabel = totals ? t(totals.copies === 1 ? "stats.copiesOne" : "stats.copiesMany") : "";
  // Both numbers share one size, chosen by how many characters they have together.
  const chars = totals ? totals.specs.toLocaleString(locale).length + totals.copies.toLocaleString(locale).length : 0;
  const size = chars <= 10 ? 0 : chars <= 13 ? 1 : 2;
  // The head rises HEAD_RISE px above the card: keep that space free (plus a little air) so nothing jumps.
  const headSpace = Math.ceil(HEAD_RISE) + 8;
  const happy = move?.kind === "spec" ? move.id : 0;

  return (
    <div className="mt-4 flex min-h-[183px] justify-center sm:min-h-[192px]" style={{ paddingTop: headSpace }}>
      {totals && (
        <div className="stats-rise relative h-fit max-w-full">
          <span className="sr-only">{t("stats.live")}</span>
          <div ref={jelly} className="origin-bottom will-change-transform">
            <div className="stats-breathe relative">
              <BlobCard happy={happy}>
                <Stat value={totals.specs} label={specsLabel} locale={locale} pulse={specPulse} size={size} />
                <Stat value={totals.copies} label={copiesLabel} locale={locale} pulse={copyPulse} size={size} />
              </BlobCard>
            </div>
          </div>
          {move?.kind === "spec" &&
            SPARKS.map((sp, i) => (
              <svg
                key={`${move.id}-${i}`}
                viewBox="0 0 24 24"
                className="cat-spark pointer-events-none absolute left-1/2"
                style={
                  {
                    top: -Math.round(HEAD_RISE * 0.55),
                    "--sx": `${sp.x}px`,
                    "--sy": `${sp.y}px`,
                    width: sp.size,
                    height: sp.size,
                    marginLeft: -sp.size / 2,
                    animationDelay: `${sp.delay}ms`,
                  } as React.CSSProperties
                }
                aria-hidden="true"
                focusable="false"
              >
                <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" fill="#171717" />
              </svg>
            ))}
        </div>
      )}
    </div>
  );
}
