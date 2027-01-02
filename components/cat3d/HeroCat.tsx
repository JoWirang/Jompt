"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang, useOpt, useT } from "@/components/Lang";
import type { Brain, CatSay } from "@/lib/cat3d/brain";

// The 3D cat in the middle of the home page, peeking over the search box. The drawing code and the
// model load after the page is shown; until then (and without WebGL) the flat logo stands in.
export default function HeroCat() {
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
    // While this cat is on screen the small corner cat steps back: one cat at a time.
    const sight = new IntersectionObserver(([e]) => document.body.toggleAttribute("data-hero-cat", e.isIntersecting), { rootMargin: "-80px 0px 0px 0px" });
    sight.observe(stage.current!);

    const start = async () => {
      const [{ createCatView }, { startBrain }] = await Promise.all([import("@/lib/cat3d/engine"), import("@/lib/cat3d/brain")]);
      if (stopped || !canvas.current || !stage.current) return;
      const made = createCatView(canvas.current);
      if (!made) return; // no WebGL: the flat cat stays
      view = made;
      brain.current = startBrain({
        view: made,
        stage: stage.current,
        say: setLine,
        suggest: async (query) => {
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
        },
      });
      setAlive(true);
    };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(() => void start(), { timeout: 1500 }) : window.setTimeout(() => void start(), 300);

    return () => {
      stopped = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      sight.disconnect();
      document.body.removeAttribute("data-hero-cat");
      brain.current?.stop();
      view?.destroy();
    };
  }, []);

  return (
    <div ref={stage} className="cat3d pointer-events-none relative z-10 mx-auto">
      {!alive && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/jompt-cat.svg" alt="" className="absolute bottom-[12%] left-1/2 h-[74%] -translate-x-1/2" />
      )}
      <canvas ref={canvas} className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${alive ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
      {/* Only the head takes taps; the paws hang over the search box and must not block it. */}
      <button
        type="button"
        onClick={() => {
          brain.current?.poke();
          window.dispatchEvent(new Event("jompt:cat-open"));
        }}
        aria-label={t("bot.open")}
        className="pointer-events-auto absolute left-[14%] right-[14%] top-[8%] bottom-[24%] cursor-pointer rounded-[45%]"
      />
      {line && (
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
