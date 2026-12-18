"use client";
import { useEffect, useRef, useState } from "react";
import type { AdckerSiteData, PromptRecord } from "@/lib/prompts";

/**
 * AdckerPreview — a faithful live preview of https://adcker.com/, built ONLY
 * from Agot's prompt (prompt-replika-adcker-final.md) + spec.
 *
 * Ground truth notes (all from the prompt; see the fidelity table in the
 * handoff report):
 * - Palette MEASURED from the live site's CSS, 28 Nov 2026 (Moy pulled
 *   adcker.com's autoptimize CSS): bg #EFEDEA (rgb 239,237,234), ink
 *   #191919, white #FFFFFF, grey text #9ca3af. Agot's prompt recorded
 *   visual estimates (#EDEAE3 / #111111 / #6B6B6B) because the CSS
 *   download failed during his inspection — those estimates were a
 *   shade off and are kept ONLY inside the prompt text (his record),
 *   never as render values.
 * - Fonts: grotesque sans, uppercase display, MEDIUM weight. Exact font
 *   names are NOT recorded (CSS download failed); the classes font-ks,
 *   font-nhm, font-psl, font-psr were seen in the HTML but their
 *   definitions are unknown — so this uses the closest system grotesque
 *   stack and says so, instead of inventing a font name.
 * - Measured animations (INSPEKSI TERMINAL): menu links translate-y-[102%]
 *   → visible, 1000ms ease-custom-less, stagger delays 0.0667/0.1333/0.2/
 *   0.2667/0.3333s; "Showreel" label shift 700ms ease-custom-less. The
 *   exact cubic-bezier of ease-custom-less is NOT in the HTML, so the
 *   fallback is the CSS `ease` keyword (see .ease-custom-less in
 *   globals.css) — never presented as measured.
 * - Everything else in §8A is "tidak tercatat": loader percent, headline
 *   reveal, SOCIAL reveal, hero scale, section reveal, carousel, project
 *   preview all use the v0 fallback (300ms cubic-bezier(.455,.03,.515,.955)
 *   for reveals) and are labelled as fallbacks in the report.
 * - Loader: replica uses a short ~2.5s loader per the prompt's BUILD
 *   note (real duration varies 90s / 20–30s / seconds and is unverified).
 * - Hero "Showreel" media: shown as an image placeholder with an honest
 *   note (video-vs-photo unverified). The raw HTML did contain a <video>
 *   autoplay muted loop playsinline element with an .mp4 source (file
 *   name not recorded) — noted, not reproduced as a video.
 * - Photos: original photos are NOT copied. All photo areas are neutral
 *   gradient stand-ins, labelled as such.
 * - No price, no shop, no cookie banner, no pop-up, no modal, no form,
 *   no "adcker" wordmark in the loader, no separate Contact page — none
 *   are added here.
 */

const BG = "#EFEDEA";
const INK = "#191919";
const MUTED = "#9ca3af";
const WHITE = "#FFFFFF";
// Closest available grotesque stack. Exact font names unrecorded.
const DISPLAY_FONT = "Arial, 'Helvetica Neue', Helvetica, sans-serif";
const BODY_FONT = "Arial, 'Helvetica Neue', Helvetica, sans-serif";

type Page = "home" | "services" | "work" | "about" | "toty";

function useReveal(containerRef: React.RefObject<HTMLDivElement | null>, active: boolean, dep: unknown) {
  useEffect(() => {
    if (!active || !containerRef.current) return;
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
  }, [active, dep]);
}

/** Headline letters slide/reveal on entry (§8A row 6; duration tidak tercatat → v0 fallback 300ms). */
function Letters({ text, started, className = "", style = {} }: { text: string; started: boolean; className?: string; style?: React.CSSProperties }) {
  const words = text.split(" ");
  let idx = -1;
  return (
    <span className={className} style={{ fontFamily: DISPLAY_FONT, ...style }}>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          {w.split("").map((ch) => {
            idx += 1;
            const i = idx;
            return (
              <span
                key={i}
                className="inline-block"
                style={{
                  opacity: started ? 1 : 0,
                  transform: started ? "translateY(0)" : "translateY(110%)",
                  transition: "opacity 300ms cubic-bezier(.455,.03,.515,.955), transform 300ms cubic-bezier(.455,.03,.515,.955)",
                  transitionDelay: `${i * 28}ms`,
                }}
              >
                {ch}
              </span>
            );
          })}
          {wi < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}

/** Neutral stand-in for an original photo (originals are not copied). */
function PhotoStandIn({ label, className = "", style = {} }: { label: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={className}
      style={{
        background: "linear-gradient(135deg, #CFC7B4 0%, #A89B7E 55%, #7E7261 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      <span className="px-2 text-center text-[10px] leading-tight" style={{ color: "rgba(25,25,25,0.65)" }}>{label}</span>
    </div>
  );
}

export default function AdckerPreview({ record }: { record: PromptRecord }) {
  const data = record.previewSite?.adcker as AdckerSiteData | undefined;
  // Fallbacks only guard the type; PreviewSite only renders this component
  // when previewSite.adcker exists. Values below mirror the prompt.
  const anim = data?.animation ?? {
    menuDurationMs: 1000,
    menuStaggerS: [0.0667, 0.1333, 0.2, 0.2667, 0.3333],
    showreelMs: 700,
    loaderSeconds: 2.5,
  };
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [page, setPage] = useState<Page>("home");
  const [loading, setLoading] = useState(true);
  const [percent, setPercent] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuEntered, setMenuEntered] = useState(false);
  const [brandIdx, setBrandIdx] = useState(0);
  const [highlighted, setHighlighted] = useState<string>("TOTY");
  const [scrollTop, setScrollTop] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pendingAnchor = useRef<string | null>(null);

  useEffect(() => {
    setMounted(true);
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useReveal(containerRef, mounted && !loading, page);

  // Loader: runs on mount and on every navigation (§8A rows 1, 4, 5).
  // Replica duration ~2.5s per the prompt's BUILD note (real: unverified).
  useEffect(() => {
    if (!loading) return;
    if (reducedMotion) {
      setPercent(100);
      setLoading(false);
      return;
    }
    const dur = anim.loaderSeconds * 1000;
    const start = performance.now();
    let raf = 0;
    let done = false;
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 2);
      setPercent(Math.floor(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        done = true;
        setPercent(100);
        window.setTimeout(() => setLoading(false), 150);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      void done;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  // After the loader finishes, scroll to a pending anchor (CONTACT → #contact).
  useEffect(() => {
    if (loading || !pendingAnchor.current) return;
    const id = pendingAnchor.current;
    pendingAnchor.current = null;
    const el = containerRef.current?.querySelector(`#${id}`);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }, [loading, reducedMotion]);

  const goTo = (p: Page, anchor?: string) => {
    setMenuOpen(false);
    setMenuEntered(false);
    pendingAnchor.current = anchor ?? null;
    setPage(p);
    containerRef.current?.scrollTo({ top: 0 });
    setScrollTop(0);
    setLoading(true);
  };

  const openMenu = () => {
    setMenuOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setMenuEntered(true)));
  };
  const closeMenu = () => {
    // Close method is NOT recorded in the prompt; toggling via the same
    // Menu button is the minimal fallback (menu links also close it by
    // navigating). Noted in the fidelity table.
    setMenuEntered(false);
    window.setTimeout(() => setMenuOpen(false), 320);
  };

  const heroProgress = Math.min(scrollTop / 360, 1);
  const socialVisible = scrollTop > 90;
  const started = mounted && !loading;

  const label = "text-[11px] font-semibold uppercase tracking-[0.22em]";

  // Hooks above must run unconditionally; the missing-data guard goes here,
  // before anything that reads `data`.
  if (!data) return null;

  const closing = (
    <>
      <section className="pv-reveal px-5 py-14 sm:px-8" style={{ maxWidth: "85%", margin: "0 auto" }}>
        <p className="text-xl font-medium leading-snug sm:text-2xl" style={{ color: INK, fontFamily: DISPLAY_FONT }}>{data.closing}</p>
        <p className="mt-8 text-sm font-medium" style={{ color: INK }}>Don&apos;t be shy, contact us now</p>
        <button
          type="button"
          onClick={() => goTo("about", "contact")}
          className="mt-1 text-sm font-medium underline underline-offset-4"
          style={{ color: INK }}
        >
          Don&apos;t be shy, contact us now →
        </button>
      </section>
      <footer id="contact" className="border-t px-5 py-8 sm:px-8" style={{ borderColor: "rgba(25,25,25,0.15)" }}>
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-6">
            <p className={label} style={{ color: MUTED }}>( Menu )</p>
            <div className="mt-2 flex flex-col items-start gap-1">
              <button type="button" onClick={() => goTo("home")} className="text-sm" style={{ color: INK }}>Index</button>
              <button type="button" onClick={() => goTo("services")} className="text-sm" style={{ color: INK }}>Services</button>
              <button type="button" onClick={() => goTo("work")} className="text-sm" style={{ color: INK }}>Our Work</button>
              <button type="button" onClick={() => goTo("about")} className="text-sm" style={{ color: INK }}>About</button>
            </div>
          </div>
          <div className="col-span-6">
            <p className={label} style={{ color: MUTED }}>( Reach out )</p>
            <div className="mt-2 flex flex-col items-start gap-1">
              <a href={`mailto:${data.contact.email}`} className="text-sm underline underline-offset-2" style={{ color: INK }}>Email</a>
              <a href={data.contact.instagram} target="_blank" rel="noreferrer" className="text-sm underline underline-offset-2" style={{ color: INK }}>Instagram</a>
            </div>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between text-xs" style={{ color: MUTED }}>
          <span>© 2025</span>
          <span>By ( Emele Collab )</span>
        </div>
      </footer>
    </>
  );

  const servicesList = (detailed: boolean) => (
    <div className="mt-6">
      {data.services.map((s) => (
        <div key={s.n} className="grid grid-cols-12 gap-2 border-t py-4" style={{ borderColor: "rgba(25,25,25,0.15)" }}>
          <span className="col-span-2 text-sm font-medium" style={{ color: MUTED }}>{s.n}</span>
          <div className="col-span-10">
            <p className="text-base font-medium uppercase sm:text-lg" style={{ color: INK, fontFamily: DISPLAY_FONT }}>{s.title}</p>
            {detailed && s.desc && <p className="mt-1 max-w-lg text-sm leading-relaxed" style={{ color: MUTED, fontFamily: BODY_FONT }}>{s.desc}</p>}
            {detailed && !s.desc && <p className="mt-1 text-xs italic" style={{ color: MUTED }}>(description not recorded in the observation report)</p>}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border border-[#e4e4e7] bg-white shadow-sm">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-[#e4e4e7] bg-[#fafafa] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e4e4e7]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e4e4e7]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e4e4e7]" />
          <span className="ml-2 hidden rounded-md bg-white px-3 py-1 text-xs text-neutral-500 sm:block">adcker.com</span>
          <span className="ml-auto hidden rounded-md bg-[#EFEDEA] px-2 py-1 text-[10px] font-medium text-[#191919] sm:block">Fidelity proof — from Agot&apos;s prompt</span>
        </div>

        <div
          ref={containerRef}
          onScroll={(e) => setScrollTop((e.target as HTMLDivElement).scrollTop)}
          className="fade-in-soft relative h-[560px] overflow-y-auto overscroll-contain sm:h-[640px]"
          style={{ background: BG, scrollBehavior: "smooth", fontFamily: BODY_FONT }}
        >
          {/* Top nav: "adcker" left, "Menu" right — nothing else (§7.2). */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8" style={{ background: BG }}>
            <button type="button" onClick={() => goTo("home")} className="text-base font-medium lowercase" style={{ color: INK, fontFamily: DISPLAY_FONT }}>adcker</button>
            <button
              type="button"
              onClick={() => (menuOpen ? closeMenu() : openMenu())}
              className="text-sm font-medium"
              style={{ color: INK }}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>

          {page === "home" && (
            <>
              {/* Hero (§7.4) */}
              <section className="px-5 pb-10 pt-4 sm:px-8">
                <div className="grid grid-cols-12">
                  <div className="col-span-12">
                    <h1 className="text-[34px] font-medium uppercase leading-[1.02] tracking-tight sm:text-[54px]" style={{ color: INK }}>
                      <Letters text="THE ART" started={started} />
                      <span className="group mt-1 flex items-center gap-3">
                        <Letters text="*" started={started} />
                        <span className="inline-flex items-center gap-2">
                          <span className="inline-block">(</span>
                          <PhotoStandIn label="Showreel — image placeholder" className="inline-block h-[34px] w-[64px] sm:h-[44px] sm:w-[84px]" />
                          <span className="inline-block">)</span>
                        </span>
                        <span className="adcker-showreel ml-1 hidden text-[13px] font-medium normal-case tracking-normal sm:inline" style={{ color: INK }}>Showreel</span>
                      </span>
                      <Letters text="OF HACKING" started={started} />
                    </h1>
                    <p className="mt-8 text-lg font-medium sm:text-xl" style={{ color: INK }}>
                      We&apos;re built for{" "}
                      <span
                        className="inline-block uppercase"
                        style={{
                          opacity: socialVisible ? 1 : 0,
                          transform: socialVisible ? "translateY(0)" : "translateY(110%)",
                          transition: "opacity 300ms cubic-bezier(.455,.03,.515,.955), transform 300ms cubic-bezier(.455,.03,.515,.955)",
                        }}
                      >
                        SOCIAL
                      </span>
                    </p>
                    {/* Hero media: small photo growing to full-screen on scroll (§8A row 8; duration tidak tercatat → v0 fallback). */}
                    <div
                      className="mt-6 w-full overflow-hidden"
                      style={{ height: `${150 + heroProgress * 260}px`, transition: "height 150ms linear", maxWidth: "100%" }}
                    >
                      <PhotoStandIn
                        label="Showreel — image placeholder (video or photo unverified; no player, controls, or audio observed)"
                        className="h-full w-full"
                      />
                    </div>
                    <p className="mt-2 text-[11px]" style={{ color: MUTED }}>Hero media grows to full-screen as you scroll. Scroll inside this frame to see it.</p>
                  </div>
                </div>
              </section>

              {/* Services teaser (§7.5) */}
              <section className="pv-reveal px-5 py-12 sm:px-8" style={{ maxWidth: "85%", margin: "0 auto" }}>
                <p className="text-xl font-medium uppercase leading-tight sm:text-3xl" style={{ color: INK, fontFamily: DISPLAY_FONT }}>LET&apos;S MAKE SOME NOISE</p>
                <p className={`${label} mt-6`} style={{ color: MUTED }}>Our Services</p>
                <p className="mt-3 text-xl font-medium uppercase leading-tight sm:text-2xl" style={{ color: INK, fontFamily: DISPLAY_FONT }}>FOR BEAUTY FASHION &amp; WELLNESS BRANDS</p>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm" style={{ borderColor: "rgba(25,25,25,0.3)", color: INK }}>
                  ( image ) Click me
                </span>
                {servicesList(false)}
              </section>

              {/* Featured Projects (§7.6) */}
              <section className="pv-reveal px-5 py-12 sm:px-8" style={{ maxWidth: "85%", margin: "0 auto" }}>
                <p className={label} style={{ color: MUTED }}>Featured Projects</p>
                <div className="mt-4 grid gap-2 md:grid-cols-4">
                  {data.projectsHome.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => goTo(p === "TOTY" ? "toty" : "work")}
                      className="pv-card border-t pt-3 text-left"
                      style={{ borderColor: "rgba(25,25,25,0.15)" }}
                    >
                      <PhotoStandIn label={`${p} — preview photo placeholder`} className="h-20 w-full" />
                      <span className="mt-2 block text-base font-medium" style={{ color: INK, fontFamily: DISPLAY_FONT }}>{p}</span>
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => goTo("work")} className="mt-6 text-sm font-medium underline underline-offset-4" style={{ color: INK }}>
                  See all our work →
                </button>
              </section>

              {/* Brands carousel (§7.7) */}
              <section className="pv-reveal px-5 py-12 sm:px-8" style={{ maxWidth: "85%", margin: "0 auto" }}>
                <p className={label} style={{ color: MUTED }}>Brands we&apos;ve worked with</p>
                <div className="mt-4 flex items-center justify-between border-t border-b py-6" style={{ borderColor: "rgba(25,25,25,0.15)" }}>
                  <button type="button" onClick={() => setBrandIdx((brandIdx + 7) % 8)} aria-label="Previous brand" className="px-2 text-lg" style={{ color: INK }}>←</button>
                  <div className="text-center">
                    <p className="text-2xl font-medium" style={{ color: INK, fontFamily: DISPLAY_FONT }}>Brand {brandIdx + 1}</p>
                    <p className="mt-1 text-xs" style={{ color: MUTED }}>{brandIdx + 1} / 8</p>
                  </div>
                  <button type="button" onClick={() => setBrandIdx((brandIdx + 1) % 8)} aria-label="Next brand" className="px-2 text-lg" style={{ color: INK }}>→</button>
                </div>
                <p className="mt-2 text-[11px]" style={{ color: MUTED }}>Brand names unverified — the originals are logo images, not text.</p>
              </section>

              {/* Testimonial (§7.8) */}
              <section className="pv-reveal px-5 py-12 sm:px-8" style={{ maxWidth: "85%", margin: "0 auto" }}>
                <p className={label} style={{ color: MUTED }}>WHAT OUR CLIENTS SAY</p>
                <blockquote className="mt-4 max-w-xl text-xl font-medium leading-snug sm:text-2xl" style={{ color: INK, fontFamily: DISPLAY_FONT }}>
                  &ldquo;{data.testimonial.quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-sm" style={{ color: INK }}>{data.testimonial.name}</p>
                <p className="text-xs" style={{ color: MUTED }}>{data.testimonial.role}</p>
              </section>
              {closing}
            </>
          )}

          {page === "services" && (
            <>
              <section className="px-5 pb-10 pt-4 sm:px-8">
                <h1 className="text-[34px] font-medium uppercase leading-[1.02] sm:text-[54px]" style={{ color: INK }}>
                  <Letters text="WHAT WE DO" started={started} />
                </h1>
                <p className="mt-4 text-sm" style={{ color: MUTED }}>In 2025</p>
                <p className="mt-2 text-lg font-medium" style={{ color: INK }}>* ( ) Showreel</p>
              </section>
              <section className="pv-reveal px-5 py-8 sm:px-8" style={{ maxWidth: "85%", margin: "0 auto" }}>
                <p className={label} style={{ color: MUTED }}>Our Services</p>
                <div className="mt-6 grid gap-4 md:grid-cols-5">
                  {data.services.map((s) => (
                    <div key={s.n} className="border-t pt-3" style={{ borderColor: "rgba(25,25,25,0.15)" }}>
                      <p className="text-xs font-medium" style={{ color: MUTED }}>{s.n}</p>
                      <p className="mt-1 text-sm font-medium uppercase leading-snug" style={{ color: INK, fontFamily: DISPLAY_FONT }}>{s.title}</p>
                      {s.desc ? (
                        <p className="mt-2 text-xs leading-relaxed" style={{ color: MUTED }}>{s.desc}</p>
                      ) : (
                        <p className="mt-2 text-xs italic" style={{ color: MUTED }}>(description not recorded)</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
              {closing}
            </>
          )}

          {page === "work" && (
            <>
              <section className="px-5 pb-10 pt-4 sm:px-8">
                <h1 className="text-[34px] font-medium uppercase leading-[1.02] sm:text-[54px]" style={{ color: INK }}>
                  <Letters text="THIS IS OUR * ( ) WORK" started={started} />
                </h1>
                <p className="mt-6 text-lg font-medium" style={{ color: INK }}>Where we shine</p>
                <p className={label + " mt-2"} style={{ color: MUTED }}>Projects</p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed" style={{ color: MUTED }}>We craft and deliver top-tier social media solutions for visionary brands.</p>
              </section>
              <section className="pv-reveal px-5 py-8 sm:px-8" style={{ maxWidth: "85%", margin: "0 auto" }}>
                <PhotoStandIn
                  label={`${highlighted} — large preview photo (placeholder; original photo not copied)`}
                  className="h-44 w-full"
                />
                <div className="mt-4">
                  {data.projectsWork.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onMouseEnter={() => setHighlighted(p)}
                      onFocus={() => setHighlighted(p)}
                      onClick={() => (p === "TOTY" ? goTo("toty") : undefined)}
                      className="flex w-full items-baseline justify-between border-t py-4 text-left"
                      style={{ borderColor: "rgba(25,25,25,0.15)", background: highlighted === p ? "rgba(25,25,25,0.04)" : "transparent" }}
                    >
                      <span className="text-xl font-medium uppercase sm:text-2xl" style={{ color: INK, fontFamily: DISPLAY_FONT }}>{p}</span>
                      <span className="text-xs" style={{ color: MUTED }}>{highlighted === p ? "● preview" : "View →"}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px]" style={{ color: MUTED }}>Hover a project to see its large preview photo, as on the original.</p>
              </section>
              {closing}
            </>
          )}

          {page === "about" && (
            <>
              <section className="px-5 pb-10 pt-4 sm:px-8">
                <h1 className="text-[34px] font-medium uppercase leading-[1.02] sm:text-[54px]" style={{ color: INK }}>
                  <Letters text="WE ARE * ( ) ADCKER" started={started} />
                </h1>
                <p className="mt-6 max-w-lg text-lg leading-relaxed" style={{ color: INK }}>
                  Our story is built on a deep understanding of beauty, fashion, and wellness.
                </p>
              </section>
              <section className="pv-reveal px-5 py-8 sm:px-8" style={{ maxWidth: "85%", margin: "0 auto" }}>
                <p className={label} style={{ color: MUTED }}>The team</p>
                <p className="mt-2 text-xl font-medium" style={{ color: INK, fontFamily: DISPLAY_FONT }}>The minds behind the magic</p>
                <div className="mt-6 grid grid-cols-12 gap-4">
                  {data.team.map((m) => (
                    <div key={m.name} className="col-span-6 border-t pt-3 sm:col-span-3" style={{ borderColor: "rgba(25,25,25,0.15)" }}>
                      <PhotoStandIn label={`${m.name} — photo placeholder`} className="h-24 w-full" />
                      <p className="mt-2 text-sm font-medium" style={{ color: INK }}>{m.name}</p>
                      {m.role ? (
                        <p className="text-xs" style={{ color: MUTED }}>{m.role}</p>
                      ) : (
                        <p className="text-xs italic" style={{ color: MUTED }}>(role not recorded)</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
              {closing}
            </>
          )}

          {page === "toty" && (
            <>
              <section className="px-5 pb-10 pt-4 sm:px-8">
                <p className={label} style={{ color: MUTED }}>TOTY — Project detail</p>
                <h1 className="mt-3 max-w-2xl text-xl font-medium leading-snug sm:text-2xl" style={{ color: INK, fontFamily: DISPLAY_FONT }}>
                  {data.toty.intro}
                </h1>
              </section>
              <section className="pv-reveal px-5 py-8 sm:px-8" style={{ maxWidth: "85%", margin: "0 auto" }}>
                <p className={label} style={{ color: MUTED }}>OUR ROLE</p>
                <p className="mt-2 text-sm italic" style={{ color: MUTED }}>(content not recorded word for word in the observation report)</p>
                <p className={`${label} mt-10`} style={{ color: MUTED }}>THE WORK AND</p>
                {data.toty.workAnd.map((w) => (
                  <p key={w} className="mt-2 max-w-xl text-sm leading-relaxed" style={{ color: INK }}>{w}</p>
                ))}
                <p className={`${label} mt-10`} style={{ color: MUTED }}>OUTCOME</p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed" style={{ color: INK }}>{data.toty.outcome}</p>
                <p className={`${label} mt-10`} style={{ color: MUTED }}>Gallery</p>
                <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4" style={{ maxWidth: "75%" }}>
                  {Array.from({ length: data.toty.galleryCount }, (_, i) => (
                    <div key={i} className="border-t pt-2" style={{ borderColor: "rgba(25,25,25,0.15)" }}>
                      <PhotoStandIn label={`Gallery image ${String(i + 1).padStart(2, "0")} — placeholder`} className="h-20 w-full" />
                      <p className="mt-1 text-xs" style={{ color: MUTED }}>Gallery ( {String(i + 1).padStart(2, "0")} )</p>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[11px]" style={{ color: MUTED }}>Gallery image contents were not recorded — only the numbering (01)–(09).</p>
                <p className={`${label} mt-10`} style={{ color: MUTED }}>Other projects you might be interested in</p>
                <div className="mt-3 flex flex-wrap gap-4">
                  {data.toty.other.map((o) => (
                    <button key={o} type="button" onClick={() => goTo("work")} className="text-base font-medium underline underline-offset-4" style={{ color: INK, fontFamily: DISPLAY_FONT }}>{o}</button>
                  ))}
                </div>
              </section>
              {closing}
            </>
          )}

          {/* Menu overlay (§7.3, §8A row 10) */}
          {menuOpen && (
            <div
              className="absolute inset-0 z-30 flex flex-col justify-center px-8"
              style={{
                background: INK,
                opacity: menuEntered ? 1 : 0,
                transition: "opacity 300ms cubic-bezier(.455,.03,.515,.955)",
              }}
            >
              {data.menu.map((m, i) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => (m.page === "contact" ? goTo("about", "contact") : goTo(m.page as Page))}
                  className="overflow-hidden py-1 text-left"
                >
                  <span
                    className="inline-block"
                    style={{
                      transform: menuEntered ? "translateY(0)" : "translateY(102%)",
                      transition: "transform 1000ms ease, opacity 1000ms ease",
                      transitionDelay: `${anim.menuStaggerS[i] ?? 0}s`,
                      opacity: menuEntered ? 1 : 0,
                    }}
                  >
                    <span className="text-2xl font-medium uppercase sm:text-3xl" style={{ color: WHITE, fontFamily: DISPLAY_FONT }}>{m.label}</span>
                    <span className="ml-3 text-sm" style={{ color: "#A1A1AA" }}>— {m.sub}</span>
                  </span>
                </button>
              ))}
              <p className="mt-8 text-sm" style={{ color: WHITE }}>* ( ) Showreel</p>
              <p className="mt-2 text-sm" style={{ color: "#A1A1AA" }}>
                ( <a href={`mailto:${data.contact.email}`} className="underline underline-offset-2">Email</a> )&nbsp;&nbsp;(&nbsp;
                <a href={data.contact.instagram} target="_blank" rel="noreferrer" className="underline underline-offset-2">Instagram</a> )
              </p>
            </div>
          )}

          {/* Loader (§7.1, §8A rows 1–5) — on every load and navigation. */}
          {loading && (
            <div className="absolute inset-0 z-40 flex flex-col items-center justify-center" style={{ background: BG }}>
              <span className="text-[64px] font-medium leading-none" style={{ color: INK, fontFamily: DISPLAY_FONT }}>*</span>
              <div className="mt-8 flex items-center gap-2">
                <span className="text-[40px] font-medium leading-none" style={{ color: INK, fontFamily: DISPLAY_FONT }}>*</span>
                <span className="text-[40px] font-medium leading-none" style={{ color: INK, fontFamily: DISPLAY_FONT }}>(</span>
                <PhotoStandIn label="photo" className="h-[52px] w-[76px]" />
                <span className="text-[40px] font-medium leading-none" style={{ color: INK, fontFamily: DISPLAY_FONT }}>)</span>
                <span className="ml-3 text-sm font-medium" style={{ color: INK }}>{percent}%</span>
              </div>
              <p className="mt-10 text-[11px]" style={{ color: MUTED }}>Loader — 2–3s in this replica (real duration varies and is unverified)</p>
            </div>
          )}
        </div>
      </div>
      <p className="mt-2 text-xs text-neutral-400">
        Live preview — Adcker rebuilt from Agot&apos;s full prompt: loader, menu overlay, hero, services, projects,
        brands carousel, testimonial, About, and the TOTY detail. Scroll inside the frame; use Menu to switch pages
        (the loader runs on every navigation, as on the original). Photos are neutral stand-ins — the original
        photos were not copied.
      </p>
    </div>
  );
}
