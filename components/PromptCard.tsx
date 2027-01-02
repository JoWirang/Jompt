"use client";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOpt, useT } from "@/components/Lang";
import type { PromptCardRecord } from "@/lib/prompts";
import { trackCopy } from "@/lib/track";

// Pictures this visit has already shown. When a card comes back (Back button) they are drawn
// in the same frame instead of fading in grey, which would look like a reload. That takes both
// eager and sync: a lazy picture is only asked for after the first paint, even when it is cached,
// and Safari then shows empty boxes for a moment after a swipe back.
const shownPictures = new Set<string>();

function CardImg({ src, alt, width, height, className }: { src: string; alt: string; width: number; height: number; className: string }) {
  const seen = shownPictures.has(src);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={seen ? "eager" : "lazy"}
      decoding={seen ? "sync" : "async"}
      onLoad={() => shownPictures.add(src)}
      className={className}
    />
  );
}

// A link that leaves its page alone until the mouse is over it (a tap just opens it). Next's <Link> loads
// every page whose link is on screen by itself: a grid of 24 cards asked the server for 24 pages nobody had
// opened, and those loads were most of the site's requests.
function QuietLink({ href, ...props }: { href: string } & Omit<ComponentProps<typeof Link>, "href">) {
  const router = useRouter();
  return <Link {...props} href={href} prefetch={false} onMouseEnter={() => router.prefetch(href)} />;
}

export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#EBEBEB] bg-white">
      <div className="skeleton aspect-[16/10] w-full" />
      <div className="space-y-2 p-4">
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
      </div>
    </div>
  );
}

function MiniSiteThumb({ record }: { record: PromptCardRecord }) {
  const opt = useOpt();
  const site = record.thumb!;
  const pal = site.palette;
  return (
    <div
      className="flex h-full w-full flex-col justify-between p-4 transition-transform duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.02]"
      style={{ background: pal.bg, color: pal.ink }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-tight" style={{ color: pal.ink }}>
          {site.brand}
        </span>
        <div className="flex gap-1">
          {site.nav.map((n) => (
            <span
              key={n}
              className="rounded px-1.5 py-0.5 text-[9px]"
              style={{ background: pal.surface, color: pal.muted }}
            >
              {n}
            </span>
          ))}
        </div>
      </div>

      <div className="my-auto py-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: pal.accent }}>
          {record.siteType ? opt("type", record.siteType) : record.category}
        </p>
        <p className="mt-1 line-clamp-2 text-sm font-bold leading-snug" style={{ color: pal.ink }}>
          {site.heading}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        <div className="h-6 rounded-md" style={{ background: pal.surface }} />
        <div className="h-6 rounded-md" style={{ background: pal.chip }} />
        <div className="h-6 rounded-md" style={{ background: pal.accent }} />
      </div>
    </div>
  );
}

// Neutral card for templates that have neither a generated site nor a
// screenshot of the real site. No made-up page content.
function NoPreviewThumb({ record }: { record: PromptCardRecord }) {
  const t = useT();
  const opt = useOpt();
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[#F4F4F5] px-6 text-center transition-transform duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.02]">
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        {record.siteType ? opt("type", record.siteType) : record.category}
      </span>
      <span className="text-sm font-medium text-neutral-600">{record.host ?? record.sourceGallery}</span>
      <span className="text-[11px] text-neutral-400">{t("card.soon")}</span>
    </div>
  );
}

function LiveHtmlThumb({ record }: { record: PromptCardRecord }) {
  const t = useT();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        // Mount the live thumbnail only while the card is on or near the
        // screen, and drop it again once it scrolls far away, so a long
        // "Load more" grid never keeps dozens of full sites alive at once.
        setNearViewport(entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);

    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1280);
    };
    updateScale();

    const ro = new ResizeObserver(updateScale);
    ro.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!nearViewport) setLoaded(false);
  }, [nearViewport]);

  const showIframe = nearViewport && !errored && record.gallery && record.slug;

  return (
    <div ref={wrapRef} className="relative h-full w-full overflow-hidden">
      {record.thumb ? (
        <MiniSiteThumb record={record} />
      ) : (
        <div className="flex h-full w-full flex-col justify-between bg-[#FAFAFA] p-4 transition-transform duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.02]">
          <span className="text-[11px] font-medium text-neutral-400">{record.sourceGallery}</span>
          <p className="line-clamp-2 text-sm font-semibold text-[#171717]">{record.title}</p>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-5 rounded bg-[#EBEBEB]" />
            <div className="h-5 rounded bg-[#f4f4f5]" />
            <div className="h-5 rounded bg-[#171717]" />
          </div>
        </div>
      )}
      {showIframe && (
        <iframe
          src={`/api/site-preview/${encodeURIComponent(record.gallery)}/${encodeURIComponent(record.slug)}?thumb=1`}
          title={t("card.thumb", { title: record.title })}
          sandbox="allow-scripts"
          tabIndex={-1}
          aria-hidden="true"
          loading="lazy"
          scrolling="no"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`pointer-events-none absolute left-0 top-0 h-[800px] w-[1280px] border-0 bg-white transition-opacity duration-200 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        />
      )}
    </div>
  );
}

export default function PromptCard({ record }: { record: PromptCardRecord }) {
  const t = useT();
  const opt = useOpt();
  const [copied, setCopied] = useState(false);

  const copyPrompt = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // The card does not carry the prompt text (it can be 60+ KB); fetch it
    // on click. Safari only allows clipboard writes inside the click, so
    // hand it a ClipboardItem whose content is the pending fetch.
    const url = `/api/prompts/${encodeURIComponent(record.slug)}/prompt`;
    const text = () =>
      fetch(url).then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      });
    const done = () => {
      trackCopy(`tpl:${record.slug}`);
      window.dispatchEvent(new Event("jompt:copied"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    try {
      if (typeof ClipboardItem === "undefined" || !navigator.clipboard.write) throw new Error("no ClipboardItem");
      await navigator.clipboard.write([
        new ClipboardItem({ "text/plain": text().then((t) => new Blob([t], { type: "text/plain" })) }),
      ]);
      done();
    } catch {
      try {
        await navigator.clipboard.writeText(await text());
        done();
      } catch {
        /* clipboard unavailable — user can copy from the detail page */
      }
    }
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#EBEBEB] bg-white v0-hover" data-cat-look>
      <QuietLink href={`/templates/${record.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-[#f4f4f5]">
        {record.orig ? (
          // The real site comes first, also for templates Jompt has rebuilt (the rebuild is one click away on the template page).
          <CardImg
            src={record.orig}
            alt={t("card.altShot", { host: record.host ?? record.title })}
            width={960}
            height={600}
            className="h-full w-full object-cover object-top transition-transform duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.02]"
          />
        ) : record.shot ? (
          // No screenshot of the real site (yet): a static screenshot of the rebuilt site. Shows at once,
          // no live site to boot. Plain <img> (already a small WebP, cached forever).
          <CardImg
            src={record.shot}
            alt={t("card.altPreview", { title: record.title })}
            width={640}
            height={400}
            className="h-full w-full object-cover object-top transition-transform duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.02]"
          />
        ) : record.built && record.preview ? (
          <Image
            src={record.preview}
            alt={record.title}
            width={800}
            height={500}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.02]"
          />
        ) : record.built ? (
          <LiveHtmlThumb record={record} />
        ) : (
          <NoPreviewThumb record={record} />
        )}
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-[#EBEBEB] bg-white/95 px-2.5 py-1 text-xs font-medium text-[#171717]">
          {record.sourceGallery}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-[#171717]/85 px-2.5 py-1 text-xs font-medium text-white">
          {opt("style", record.style)}
        </span>
        {record.built && (
          // Tag for templates Jompt has rebuilt: besides the real site, they have a working live rebuild one click away.
          <span className="pointer-events-none absolute bottom-3 left-3 z-10 flex items-center gap-1.5 rounded-full border border-[#EBEBEB] bg-white/95 px-2.5 py-1 text-xs font-medium text-[#171717]"
          >
            {t("tag.live")}
          </span>
        )}
      </QuietLink>

      <div className="flex flex-1 flex-col p-4">
        <QuietLink href={`/templates/${record.slug}`} className="hover:underline hover:underline-offset-4">
          <h3 className="text-base font-semibold leading-snug text-[#171717]">{record.title}</h3>
        </QuietLink>
        <p className="mt-1 text-xs text-neutral-500">
          {record.sourceGallery} · {record.siteType ? opt("type", record.siteType) : record.category}
        </p>
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EBEBEB] pt-3">
            <span className="text-xs font-semibold text-[#171717]">{t("card.free")}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={copyPrompt}
                className="inline-flex min-h-9 items-center rounded-lg bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-white transition-opacity coarse:min-h-11 coarse:text-[13px] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-85"
              >
                {copied ? t("copy.done") : t("copy.prompt")}
              </button>
              <QuietLink
                href={`/templates/${record.slug}`}
                className="inline-flex min-h-9 items-center rounded-lg border border-[#EBEBEB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#171717] transition-colors coarse:min-h-11 coarse:text-[13px] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-[hsl(0,0%,79%)]"
              >
                {t("card.view")}
              </QuietLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
