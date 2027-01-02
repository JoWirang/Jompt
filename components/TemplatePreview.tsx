"use client";
import { useEffect, useState } from "react";
import OriginalSitePreview from "@/components/OriginalSitePreview";
import PreviewSite, { type PreviewDevice } from "@/components/PreviewSite";
import { useT } from "@/components/Lang";
import type { PromptRecord } from "@/lib/prompts";

/**
 * TemplatePreview — detail-page preview for a template Jompt has rebuilt.
 * Opens on the REAL site (screenshot / live site) whenever there is one to
 * show; the rebuilt live site is one click away on the switch. When the real
 * site cannot be shown (no screenshot yet, or the capture failed and the site
 * blocks framing) it opens on the rebuilt site instead. A Desktop / Mobile
 * switch sets the screen size the rebuilt site is laid out at (phones open on
 * Mobile, everything else on Desktop). "Open live preview" opens the
 * rebuilt site on its own page, full screen.
 */

function Segmented<V extends string>({
  options,
  value,
  onChange,
  label,
  className = "",
}: {
  options: { value: V; label: string }[];
  value: V | null;
  onChange: (v: V) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={`flex overflow-hidden rounded-full border border-[#EBEBEB] bg-white text-sm ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`flex min-h-11 flex-1 items-center justify-center gap-2 px-3.5 py-2 transition-colors duration-150 sm:flex-none ${value === o.value ? "bg-[#171717] text-white" : "text-[#171717] hover:bg-[#F4F4F5]"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function TemplatePreview({
  record,
  siteSrc,
  liveUrl,
  original,
}: {
  record: PromptRecord;
  siteSrc: string | null;
  liveUrl: string | null;
  // source "gallery": the original is a screen on a gallery (an Awwwards entry), not a real site.
  original: { url: string; shot: string | null; embed: boolean | null; source?: "site" | "gallery"; sourceName?: string } | null;
}) {
  const t = useT();
  // The real site first when it can be shown: a screenshot exists, or the site is known to allow framing.
  // With neither (capture not done yet or failed), the rebuild is the better first view.
  const [view, setView] = useState<"live" | "original">(original && (original.shot || original.embed === true) ? "original" : "live");
  // null until the browser says which screen this is, so the first paint matches the server.
  const [device, setDevice] = useState<PreviewDevice | null>(null);
  const [frameShown, setFrameShown] = useState(Boolean(siteSrc));

  useEffect(() => {
    setDevice(window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop");
  }, []);

  return (
    <div>
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        {original ? (
          <Segmented
            label={t("d.viewAria")}
            value={view}
            onChange={setView}
            className="sm:w-auto"
            options={[
              { value: "original", label: original.source === "gallery" ? original.sourceName || t("o.badge") : t("o.badge") },
              { value: "live", label: t("tag.live") },
            ]}
          />
        ) : (
          <span className="flex items-center gap-2 text-sm font-medium text-[#171717]">
            {t("tag.live")}
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {view === "live" && frameShown && (
            <Segmented
              label={t("d.deviceAria")}
              value={device}
              onChange={setDevice}
              className="grow shrink-0 sm:grow-0"
              options={[
                { value: "desktop", label: t("d.desktop") },
                { value: "mobile", label: t("d.mobile") },
              ]}
            />
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 grow items-center justify-center whitespace-nowrap rounded-full border border-[#EBEBEB] bg-white px-3.5 py-2 text-sm font-medium text-[#171717] transition-colors duration-150 hover:border-[hsl(0,0%,79%)] sm:grow-0"
            >
              {t("d.openLive")}
            </a>
          )}
        </div>
      </div>
      {view === "original" && original ? (
        <OriginalSitePreview
          slug={record.slug}
          url={original.url}
          title={record.title}
          shot={original.shot}
          embed={original.embed}
          showLiveHint={false}
          source={original.source}
          sourceName={original.sourceName}
        />
      ) : (
        <PreviewSite record={record} siteSrc={siteSrc} device={device} onFrameShown={setFrameShown} />
      )}
    </div>
  );
}
