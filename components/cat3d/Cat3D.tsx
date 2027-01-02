"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang, useOpt, useT } from "@/components/Lang";
import type { Brain, CatMove, CatSay } from "@/lib/cat3d/brain";
import type { K } from "@/lib/i18n";

// The 3D Jompt cat. One character, three places:
//   hero   large, peeking over the search box on the home page
//   perch  small, on the search box of the templates list
//   corner the floating helper button on the other pages (see CatHelper)
// The drawing code and the model load after the page is shown; until then (and without WebGL) the
// flat logo stands in, or nothing when the caller draws its own stand-in (`onAlive`).
export default function Cat3D({
  variant,
  mood = "idle",
  message = null,
  paused = false,
  onAlive,
}: {
  variant: "hero" | "perch" | "corner";
  mood?: CatMove;
  message?: string | null; // said whenever it changes
  paused?: boolean;
  onAlive?: (alive: boolean) => void;
}) {
  const t = useT();
  const opt = useOpt();
  const { lang } = useLang();
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const brain = useRef<Brain | null>(null);
  const [alive, setAlive] = useState(false);
  const [line, setLine] = useState<CatSay>(null);
  // The brain outlives a language switch, so it reads the words through a ref.
  const words = useRef({ t, opt, lang });
  words.current = { t, opt, lang };

  useEffect(() => {
    let stopped = false;
    let view: { destroy(): void } | null = null;
    const el = stage.current!;
    // While the big cat is on screen the corner cat steps back: one cat at a time.
    const big = variant !== "corner";
    const tellCorner = (visible: boolean) => {
      document.body.toggleAttribute("data-hero-cat", visible);
      window.dispatchEvent(new CustomEvent("jompt:hero-cat", { detail: visible }));
    };
    const sight = big ? new IntersectionObserver(([e]) => tellCorner(e.isIntersecting), { rootMargin: "-80px 0px 0px 0px" }) : null;
    sight?.observe(el);

    const start = async () => {
      const [{ createCatView }, { startBrain }] = await Promise.all([import("@/lib/cat3d/engine"), import("@/lib/cat3d/brain")]);
      if (stopped || !canvas.current) return;
      const made = createCatView(canvas.current);
      if (!made) return; // no WebGL: the flat cat stays
      view = made;
      brain.current = startBrain({
        view: made,
        stage: el,
        say: setLine,
        copied: () => ({ text: words.current.t("cat3d.copied") }),
        words: (v) => (v.startsWith("cat3d.") ? words.current.t(v as K) : v),
        // Only the home page asks the search for a count; the templates list passes its own.
        suggest:
          variant === "hero"
            ? async (query) => {
                try {
                  const res = await fetch(`/api/helper/search?q=${encodeURIComponent(query)}&limit=1`);
                  if (!res.ok) return null;
                  const found = (await res.json()) as { total: number; href: string | null; hrefTotal: number | null };
                  if (!found.total) return { text: words.current.t("cat3d.none"), href: "/templates" };
                  const count = found.hrefTotal ?? found.total;
                  return { text: words.current.t("cat3d.found", { n: count }), href: found.href ?? `/templates?q=${encodeURIComponent(query)}` };
                } catch {
                  return null;
                }
              }
            : undefined,
      });
      setAlive(true);
    };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(() => void start(), { timeout: 1500 }) : window.setTimeout(() => void start(), 300);

    return () => {
      stopped = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      sight?.disconnect();
      if (big) tellCorner(false);
      brain.current?.stop();
      brain.current = null;
      view?.destroy();
    };
  }, [variant]);

  useEffect(() => onAlive?.(alive), [alive, onAlive]);
  useEffect(() => brain.current?.move(mood), [mood, alive]);
  useEffect(() => brain.current?.pause(paused), [paused, alive]);
  useEffect(() => {
    if (message) brain.current?.tell({ text: message });
  }, [message, alive]);

  return (
    <div ref={stage} className={`cat3d cat3d-${variant} pointer-events-none`}>
      {!alive && variant === "hero" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/jompt-cat.svg" alt="" className="absolute bottom-[12%] left-1/2 h-[74%] -translate-x-1/2" />
      )}
      <canvas ref={canvas} className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${alive ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
      {/* Only the head takes taps; the paws hang over the search box and must not block it.
          (The corner cat is inside the helper's own button.) */}
      {variant !== "corner" && (
        <button
          type="button"
          onClick={() => {
            brain.current?.poke();
            window.dispatchEvent(new Event("jompt:cat-open"));
          }}
          aria-label={t("bot.open")}
          className="pointer-events-auto absolute left-[14%] right-[14%] top-[8%] bottom-[24%] cursor-pointer rounded-[45%]"
        />
      )}
      {line && !paused && (
        <div className="cat3d-tag pop-in pointer-events-auto absolute" role="status" key={line.text}>
          {line.href ? (
            <Link href={line.href} prefetch={false}>
              {line.text} <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <span>{line.text}</span>
          )}
        </div>
      )}
    </div>
  );
}
