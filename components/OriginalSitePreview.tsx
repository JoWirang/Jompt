"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useT } from "@/components/Lang";

/**
 * OriginalSitePreview — for templates without a generated preview, the real
 * site is shown as a reference, labelled "Original site", and kept visually
 * apart from the generated previews.
 *
 * Two ways to look at the real site, both always on offer when a screenshot
 * exists: "Screenshot" (taken ahead of time, /originals/<slug>.webp) and
 * "Live site". Live site is an iframe when the site allows being framed
 * (checked ahead of time by scripts/capture-originals.mjs, or at request
 * time by /api/frame-check when that has not run yet; a frame the browser
 * refuses cannot be detected from the page, so it is also guarded with a
 * load timeout). When the site blocks framing, "Live site" opens it in a new
 * tab instead. With neither a screenshot nor a frame, a card links to the site.
 *
 * source="gallery": the template's source is a page on a gallery (for
 * example an Awwwards entry), not the real site. Only the screenshot is shown, plus a link to it.
 */
export default function OriginalSitePreview({
  slug,
  url,
  title,
  shot,
  embed,
  showLiveHint = true,
  source = "site",
  sourceName = "",
}: {
  slug: string;
  url: string;
  title: string;
  shot: string | null; // address of the screenshot, null when there is none
  embed: boolean | null; // null = not checked ahead of time
  // Standalone use (no Jompt rebuild exists): say so and point to the ones that do.
  showLiveHint?: boolean;
  source?: "site" | "gallery";
  sourceName?: string; // gallery name, for source="gallery"
}) {
  const fromGallery = source === "gallery";
  const t = useT();
  const [shotFailed, setShotFailed] = useState(false);
  const [embedOk, setEmbedOk] = useState<boolean | null>(fromGallery ? false : embed);
  // Live site first; the screenshot is the fallback when framing is not allowed or the frame does not load.
  const [view, setView] = useState<"shot" | "live">("live");
  const [liveFailed, setLiveFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hasShot = Boolean(shot) && !shotFailed;
  const host = (() => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  })();

  // Not checked ahead of time: ask the server once.
  useEffect(() => {
    if (fromGallery || embed !== null) return;
    let cancelled = false;
    fetch(`/api/frame-check/${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d: { embeddable?: boolean }) => {
        if (!cancelled) setEmbedOk(Boolean(d.embeddable));
      })
      .catch(() => {
        if (!cancelled) setEmbedOk(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug, embed, fromGallery]);

  const canLive = embedOk === true && !(liveFailed && hasShot);
  const showLive = canLive && view === "live";

  // A frame the browser refuses never reports an error, so a frame that has not
  // finished loading after a while falls back to the screenshot (when there is one).
  useEffect(() => {
    if (!showLive || loaded || !hasShot) return;
    const t = setTimeout(() => setLiveFailed(true), 12000);
    return () => clearTimeout(t);
  }, [showLive, loaded, hasShot]);
  const checking = !hasShot && embedOk === null;
  // The switch needs to know whether the site can be framed; until then the screenshot stands alone.
  const showSwitch = hasShot && !fromGallery && embedOk !== null;
  // Framing blocked: "Live site" is a link that opens the real site in a new tab.
  const liveIsTab = showSwitch && !canLive;

  return (
    <div className="tw">
      <div className="tw-bar flex-wrap justify-between gap-x-3 gap-y-2 py-2.5!">
        <div className="flex min-w-0 items-center gap-2">
          <span className="tw-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {/* Inside a rebuilt template the switch above already names it. */}
          {showLiveHint && (
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#171717] px-2.5 py-0.5 text-[11px] font-medium text-white">{fromGallery ? sourceName : t("o.badge")}</span>
          )}
          <span className="tw-url">{host}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {showSwitch && (
            <div className="flex overflow-hidden rounded-full border border-[#EBEBEB] bg-white text-xs">
              <button
                type="button"
                aria-pressed={!showLive}
                onClick={() => setView("shot")}
                className={`min-h-9 px-3.5 py-1.5 transition-colors duration-150 coarse:min-h-10 ${!showLive ? "bg-[#171717] text-white" : "text-[#171717] hover:bg-[#F4F4F5]"}`}
              >
                {t("o.shot")}
              </button>
              {liveIsTab ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-9 items-center px-3.5 py-1.5 text-[#171717] transition-colors duration-150 hover:bg-[#F4F4F5] coarse:min-h-10"
                >
                  {t("o.liveTab")}
                </a>
              ) : (
                <button
                  type="button"
                  aria-pressed={showLive}
                  onClick={() => {
                    setView("live");
                    setLoaded(false);
                  }}
                  className={`min-h-9 px-3.5 py-1.5 transition-colors duration-150 coarse:min-h-10 ${showLive ? "bg-[#171717] text-white" : "text-[#171717] hover:bg-[#F4F4F5]"}`}
                >
                  {t("o.live")}
                </button>
              )}
            </div>
          )}
          {!liveIsTab && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-9 items-center rounded-full border border-[#EBEBEB] bg-white px-3.5 py-1.5 text-xs text-[#171717] transition-colors duration-150 hover:border-[hsl(0,0%,79%)] coarse:min-h-10"
            >
              {fromGallery ? t("o.openG", { name: sourceName }) : t("o.open")}
            </a>
          )}
        </div>
      </div>

      {showLive ? (
        <div className="relative h-[75dvh] max-h-[640px] min-h-[360px] bg-white md:h-[640px]">
          {!loaded && <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">{t("o.loading")}</div>}
          <iframe
            src={url}
            title={t("o.frameTitle", { title })}
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            onLoad={() => setLoaded(true)}
            className="h-full w-full border-0"
          />
        </div>
      ) : hasShot ? (
        <div className={fromGallery ? "bg-[#F4F4F5]" : "h-[60dvh] max-h-[640px] min-h-[320px] overflow-y-auto bg-[#F4F4F5] md:h-[640px] md:overscroll-contain"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shot ?? undefined}
            alt={t("o.shotAlt", { title })}
            loading="lazy"
            onError={() => setShotFailed(true)}
            className="block w-full"
          />
        </div>
      ) : checking ? (
        <div className="flex h-[320px] items-center justify-center text-sm text-neutral-400">{t("o.checking")}</div>
      ) : (
        <div className="flex h-[320px] flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="text-sm font-medium text-[#171717]">{fromGallery ? t("o.noShotG") : t("o.cant")}</p>
          <p className="max-w-md text-xs leading-relaxed text-neutral-500">
            {fromGallery ? t("o.noShotGP", { name: sourceName }) : t("o.cantP", { host })}
          </p>
          <a href={url} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center rounded-lg bg-[#171717] px-4 py-2 text-sm font-medium text-white">
            {fromGallery ? t("o.openG", { name: sourceName }) : t("o.open")}
          </a>
        </div>
      )}
      <p className="border-t border-[#EBEBEB] bg-[#FAFAFA] px-4 py-2 text-[11px] leading-relaxed text-neutral-500">
        {fromGallery ? (
          t(hasShot ? (showLiveHint ? "o.footG" : "o.footG2") : "o.footG0", { name: sourceName })
        ) : showLiveHint ? (
          <>
            {t("o.foot")}{" "}
            <Link href="/templates?live=1" className="font-medium text-[#171717] underline underline-offset-2">
              {t("o.seeLive")}
            </Link>
          </>
        ) : (
          t("o.foot2")
        )}
      </p>
    </div>
  );
}
