"use client";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import PromptCard, { SkeletonCard } from "@/components/PromptCard";
import Cat3D from "@/components/cat3d/Cat3D";
import { useOpt, useT } from "@/components/Lang";
import type { K } from "@/lib/i18n";
import type { PromptCardListResult } from "@/lib/prompts";
import { STYLES, GALLERIES } from "@/lib/prompts";
import { readBulk, readPart, replaceUrl, saveBulk, savePart, useIsClient, useScrollMemory } from "@/lib/view-memory";

type Sort = "random" | "newest" | "az";
const SORT_LABEL: Record<Sort, K> = { random: "cat.sortRandom", newest: "cat.sortNewest", az: "cat.sortAz" };

const EASE = "transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]";
const CHIP_ON = "border-[#171717] bg-[#171717] text-white";
const CHIP_OFF = "border-[#EBEBEB] bg-white text-[#171717] hover:border-[hsl(0,0%,79%)]";

const newSeed = () => Math.floor(Math.random() * 2 ** 31) + 1;
const PER_PAGE = 24;
// The API gives at most 100 cards a request: coming back to a list that had
// several "Load more" pages open, they are fetched 4 pages (96 cards) at a time.
const CHUNK_PAGES = 4;

// What is remembered when the visitor leaves the list (see lib/view-memory.ts):
// the filters, the shuffle seed and how many pages were open, so Back shows the
// same cards. The scroll position is kept by useScrollMemory.
interface ListView {
  q: string;
  gallery: string;
  type: string;
  category: string;
  style: string;
  live: boolean;
  sort: Sort | null;
  seed: number;
  pages: number;
}

// The cards on screen when the visitor left, kept so the list can be drawn again at once.
interface ListBulk {
  items: PromptCardListResult["items"];
  data: PromptCardListResult;
  counts: Record<string, number>;
  liveCount: number;
}

function TemplatesCatalog() {
  const t = useT();
  const opt = useOpt();
  const searchParams = useSearchParams();
  // Coming back with Back (or the "Templates" crumb on a detail page): the list as it was.
  const [back] = useState(() => readPart<ListView>("templates", "list") ?? null);
  const [kept] = useState(() => {
    const b = back ? readBulk<ListBulk>("templates", "items") : undefined;
    return b && b.items.length > 0 ? b : null;
  });
  const initQ = back ? back.q : searchParams.get("q") ?? "";

  const [q, setQ] = useState(initQ);
  const [query, setQuery] = useState(initQ);
  const [gallery, setGallery] = useState(back ? back.gallery : searchParams.get("gallery") ?? "");
  // Site type ("Food & Drink", "Music, Film & Entertainment"...) is the main
  // filter. category is the older gallery taxonomy, still accepted from links
  // such as the home page's "View all".
  const [siteType, setSiteType] = useState(back ? back.type : searchParams.get("type") ?? "");
  const [category, setCategory] = useState(back ? back.category : searchParams.get("category") ?? "");
  const [style, setStyle] = useState(back ? back.style : searchParams.get("style") ?? "");
  // Only templates Jompt has rebuilt as a live site (the "Live preview" tag).
  const [live, setLive] = useState(back ? back.live : searchParams.get("live") === "1");
  // null = automatic: shuffled on every visit, newest first once a filter,
  // category or search is picked. A sort chosen from the menu always wins.
  const [sortChoice, setSortChoice] = useState<Sort | null>(back ? back.sort : null);
  const [seed, setSeed] = useState(() => back?.seed ?? newSeed());
  const [showFilters, setShowFilters] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [data, setData] = useState<PromptCardListResult | null>(kept?.data ?? null);
  const [counts, setCounts] = useState<Record<string, number>>(kept?.counts ?? {});
  const [liveCount, setLiveCount] = useState(kept?.liveCount ?? 0);
  const [items, setItems] = useState<PromptCardListResult["items"]>(kept?.items ?? []);
  const [page, setPage] = useState(back?.pages ?? 1);
  const [loading, setLoading] = useState(!kept);
  // What the cards on screen were loaded with (set together with them); this is what is remembered.
  const [loaded, setLoaded] = useState<ListView | null>(kept ? back : null);
  const sortChoiceRef = useRef(sortChoice);
  sortChoiceRef.current = sortChoice;
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reqId = useRef(0);
  const toolbar = useRef<HTMLDivElement>(null);

  const filtered = Boolean(query || gallery || category || siteType || style || live);
  // The count, once the cards for the current filters are on screen.
  const settled = !loading && loaded && loaded.q === query && loaded.type === siteType && loaded.style === style && loaded.gallery === gallery && loaded.live === live;
  const said = filtered && settled && data ? t(data.total ? "cat3d.count" : "cat3d.nomatch", { n: data.total }) : null;
  const sort: Sort = sortChoice ?? (filtered ? "newest" : "random");
  const activeCount = [gallery, category, siteType, style, live].filter(Boolean).length;

  // Fetches pages `from`..`to` (one page for "Load more", several to bring
  // back a list that had been opened further). reset replaces the cards shown.
  const fetchPage = useCallback(
    async (from: number, reset: boolean, to = from) => {
      const id = ++reqId.current;
      setLoading(true);
      const request = (p: number, perPage: number) => {
        const sp = new URLSearchParams({ page: String(p), perPage: String(perPage), sort });
        if (sort === "random") sp.set("seed", String(seed));
        if (query) sp.set("q", query);
        if (gallery) sp.set("gallery", gallery);
        if (category) sp.set("category", category);
        if (siteType) sp.set("type", siteType);
        if (style) sp.set("style", style);
        if (live) sp.set("live", "1");
        return fetch(`/api/prompts?${sp}`).then((res) => res.json() as Promise<PromptCardListResult>);
      };
      let json: PromptCardListResult;
      let fresh: PromptCardListResult["items"];
      if (to === from) {
        json = await request(from, PER_PAGE);
        fresh = json.items;
      } else {
        const reqs: Promise<PromptCardListResult>[] = [];
        for (let c = 1; (c - 1) * CHUNK_PAGES < to; c++) reqs.push(request(c, PER_PAGE * CHUNK_PAGES));
        const parts = await Promise.all(reqs);
        const last = parts[parts.length - 1];
        fresh = parts.flatMap((r) => r.items).slice(0, to * PER_PAGE);
        json = { ...last, page: to, perPage: PER_PAGE, totalPages: Math.max(1, Math.ceil(last.total / PER_PAGE)) };
      }
      if (id !== reqId.current) return; // a newer filter change won
      setData(json);
      if (json.typeCounts) setCounts(json.typeCounts);
      if (typeof json.liveCount === "number") setLiveCount(json.liveCount);
      setItems((prev) => (reset ? fresh : [...prev, ...fresh]));
      setLoaded({ q: query, gallery, type: siteType, category, style, live, sort: sortChoiceRef.current, seed, pages: to });
      setLoading(false);
    },
    [query, gallery, category, siteType, style, live, sort, seed]
  );

  // The first load of a list that is coming back: the saved cards are already on screen, so there is
  // nothing to fetch. Without them (storage was full or cleared) all the pages it had open are read.
  const firstFetch = useRef<typeof fetchPage | null>(null);
  useEffect(() => {
    if (!firstFetch.current) firstFetch.current = fetchPage;
    const first = fetchPage === firstFetch.current;
    if (first && kept) return;
    const pages = first && back ? Math.max(1, back.pages) : 1;
    setPage(pages);
    fetchPage(1, true, pages);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchPage]);

  // Scroll: put the saved position back once the cards are on screen, and keep it up to date.
  useScrollMemory("templates", !loading && items.length > 0);
  // Remember the view (filters, seed, pages, cards) each time new cards have loaded, so Back brings it again.
  useEffect(() => {
    if (!loaded || !data) return;
    savePart("templates", "list", loaded);
    saveBulk("templates", "items", { items, data, counts, liveCount } satisfies ListBulk);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  // Keep the address bar in step with the filters, so a filtered view can
  // be shared or bookmarked. The shuffled order is left out on purpose.
  useEffect(() => {
    const sp = new URLSearchParams();
    if (query) sp.set("q", query);
    if (siteType) sp.set("type", siteType);
    if (category) sp.set("category", category);
    if (style) sp.set("style", style);
    if (gallery) sp.set("gallery", gallery);
    if (live) sp.set("live", "1");
    const qs = sp.toString();
    replaceUrl(qs ? `?${qs}` : window.location.pathname);
  }, [query, siteType, category, style, gallery, live]);

  // Close the dropdowns on a click outside them or on Escape.
  useEffect(() => {
    if (!showFilters && !showSort) return;
    const onDown = (e: MouseEvent) => {
      if (toolbar.current && !toolbar.current.contains(e.target as Node)) {
        setShowFilters(false);
        setShowSort(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowFilters(false);
        setShowSort(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [showFilters, showSort]);

  // On phones the filters open as a sheet over the page: keep the page behind it still.
  useEffect(() => {
    if (!showFilters || !window.matchMedia("(max-width: 639px)").matches) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showFilters]);

  const onSearch = (v: string) => {
    setQ(v);
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(() => setQuery(v), 400);
  };

  const clearAll = () => {
    setSiteType("");
    setCategory("");
    setStyle("");
    setGallery("");
    setLive(false);
  };

  // Site types that have templates for the current search/style/gallery,
  // biggest first. The selected one stays visible even at zero.
  const types = Object.entries(counts)
    .filter(([ty, n]) => n > 0 || ty === siteType)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  if (siteType && !(siteType in counts)) types.unshift([siteType, 0]);
  const allCount = Object.values(counts).reduce((a, b) => a + b, 0);

  const galleryName = (key: string) => GALLERIES.find((g) => g.key === key)?.name ?? key;
  const pills: { label: string; clear: () => void }[] = [];
  if (siteType) pills.push({ label: opt("type", siteType), clear: () => setSiteType("") });
  if (category) pills.push({ label: category, clear: () => setCategory("") });
  if (style) pills.push({ label: opt("style", style), clear: () => setStyle("") });
  if (gallery) pills.push({ label: galleryName(gallery), clear: () => setGallery("") });
  if (live) pills.push({ label: t("tag.live"), clear: () => setLive(false) });

  return (
    <div className="mx-auto max-w-[1264px] 2xl:max-w-[1480px] px-4 py-10 md:px-6">
      <h1 className="text-2xl leading-[32px] font-bold text-[#171717] md:text-[32px] md:leading-[40px]">
        {t("cat.title")}
      </h1>
      <p className="mt-1 text-sm text-neutral-500 max-sm:pr-28">{t("cat.sub")}</p>

      <div ref={toolbar} className="mt-6 flex flex-wrap items-center gap-2">
        {/* The cat sits on the search box and says how many match what is picked. */}
        <div className="relative w-full max-w-[700px] sm:w-[700px]">
          <Cat3D variant="perch" message={said} />
        <input
          value={q}
          onChange={(e) => onSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") setQuery(q);
          }}
          placeholder={t("cat.search")}
          aria-label={t("cat.searchAria")}
          data-cat-type
          className="prompt-box min-h-11 w-full rounded-xl border border-[#EBEBEB] bg-white px-4 py-2.5 text-sm text-[#171717] outline-none focus:border-[hsl(0,0%,79%)]"
        />
        </div>
        <div className="relative">
          <button
            type="button"
            aria-expanded={showFilters}
            onClick={() => {
              setShowFilters((v) => !v);
              setShowSort(false);
            }}
            className={`flex min-h-11 items-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium ${EASE} ${
              activeCount ? "border-[#171717] bg-white text-[#171717]" : "border-[#EBEBEB] bg-white text-[#171717] hover:border-[hsl(0,0%,79%)]"
            }`}
          >
            {t("cat.filters")}
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#171717] px-1.5 text-[11px] text-white">
                {activeCount}
              </span>
            )}
          </button>
          {showFilters && (
            <>
            <div className="fixed inset-0 z-40 bg-neutral-900/40 sm:hidden" onClick={() => setShowFilters(false)} aria-hidden="true" />
            <div
              role="dialog"
              aria-label={t("cat.filters")}
              className="dropdown-anim fixed inset-x-0 bottom-0 z-50 flex max-h-[88dvh] flex-col rounded-t-2xl border border-[#EBEBEB] bg-white shadow-2xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:z-20 sm:mt-2 sm:block sm:max-h-none sm:w-[min(92vw,700px)] sm:rounded-xl sm:shadow-lg lg:left-auto lg:right-0"
            >
              <div className="flex items-center justify-between border-b border-[#EBEBEB] px-4 py-2 sm:hidden">
                <p className="text-base font-semibold text-[#171717]">{t("cat.filters")}</p>
                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  aria-label={t("cat.filtersClose")}
                  className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-neutral-600 hover:bg-[#FAFAFA]"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 overflow-y-auto overscroll-contain p-4 sm:max-h-[70vh] sm:flex-none sm:grid-cols-[1.6fr_1fr_1fr]">
                <section>
                  <p className="mb-2 text-xs font-semibold tracking-wide text-neutral-500">{t("cat.siteType")}</p>
                  <div className="flex flex-col">
                    {types.map(([ty, n]) => (
                      <FilterOption
                        key={ty}
                        label={opt("type", ty)}
                        count={n}
                        checked={siteType === ty}
                        onClick={() => setSiteType(siteType === ty ? "" : ty)}
                      />
                    ))}
                  </div>
                </section>
                <section>
                  <p className="mb-2 text-xs font-semibold tracking-wide text-neutral-500">{t("cat.style")}</p>
                  {STYLES.map((s) => (
                    <FilterOption key={s} label={opt("style", s)} checked={style === s} onClick={() => setStyle(style === s ? "" : s)} />
                  ))}
                </section>
                <section>
                  <p className="mb-2 text-xs font-semibold tracking-wide text-neutral-500">{t("cat.gallery")}</p>
                  {GALLERIES.map((g) => (
                    <FilterOption
                      key={g.key}
                      label={g.name}
                      checked={gallery === g.key}
                      onClick={() => setGallery(gallery === g.key ? "" : g.key)}
                    />
                  ))}
                  <p className="mb-2 mt-5 text-xs font-semibold tracking-wide text-neutral-500">{t("cat.preview")}</p>
                  <FilterOption label={t("cat.liveOnly")} count={liveCount} checked={live} onClick={() => setLive(!live)} />
                </section>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#EBEBEB] px-4 py-3">
                <button
                  type="button"
                  onClick={clearAll}
                  disabled={!activeCount}
                  className="min-h-11 text-sm text-neutral-500 underline-offset-2 hover:text-[#171717] hover:underline disabled:opacity-40 disabled:hover:no-underline"
                >
                  {t("cat.clearAll")}
                </button>
                <button
                  type="button"
                  onClick={() => setShowFilters(false)}
                  className="min-h-11 rounded-lg bg-[#171717] px-5 py-2 text-sm font-medium text-white"
                >
                  {t("cat.show", { n: data?.total ?? 0 })}
                </button>
              </div>
            </div>
            </>
          )}
        </div>
        <div className="relative">
          <button
            type="button"
            aria-expanded={showSort}
            onClick={() => {
              setShowSort((v) => !v);
              setShowFilters(false);
            }}
            className={`min-h-11 rounded-lg border border-[#EBEBEB] bg-white px-3.5 py-2.5 text-sm font-medium text-[#171717] ${EASE} hover:border-[hsl(0,0%,79%)]`}
          >
            {t(SORT_LABEL[sort])} ⌄
          </button>
          {showSort && (
            <div className="dropdown-anim absolute left-0 z-20 mt-2 w-44 rounded-xl border border-[#EBEBEB] bg-white p-2 shadow-lg">
              {(["random", "newest", "az"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    if (s === "random") setSeed(newSeed());
                    setSortChoice(s);
                    setShowSort(false);
                  }}
                  className={`block min-h-11 w-full rounded-lg px-3 py-2 text-left text-sm ${EASE} hover:bg-[#FAFAFA] ${
                    sort === s ? "font-semibold text-[#171717]" : "text-neutral-500"
                  }`}
                >
                  {s === "random" && sort === "random" ? t("cat.sortRandomAgain") : t(SORT_LABEL[s])}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Site type carousel: real site types with counts, biggest first */}
      <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
        <button
          type="button"
          data-cat-look
          onClick={() => setSiteType("")}
          className={`shrink-0 min-h-9 rounded-full border px-3.5 py-1.5 text-[13px] coarse:min-h-10 ${EASE} ${!siteType ? CHIP_ON : CHIP_OFF}`}
        >
          {t("cat.all")}{allCount ? ` · ${allCount}` : ""}
        </button>
        {(liveCount > 0 || live) && (
          <button
            type="button"
            onClick={() => setLive(!live)}
            className={`flex shrink-0 min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] coarse:min-h-10 ${EASE} ${live ? CHIP_ON : CHIP_OFF}`}
          >
            {t("tag.live")} <span className={live ? "text-white/60" : "text-neutral-400"}>{liveCount}</span>
          </button>
        )}
        {types.map(([ty, n]) => (
          <button
            key={ty}
            type="button"
            data-cat-look
            onClick={() => setSiteType(siteType === ty ? "" : ty)}
            className={`shrink-0 min-h-9 rounded-full border px-3.5 py-1.5 text-[13px] coarse:min-h-10 ${EASE} ${siteType === ty ? CHIP_ON : CHIP_OFF}`}
          >
            {opt("type", ty)} <span className={siteType === ty ? "text-white/60" : "text-neutral-400"}>{n}</span>
          </button>
        ))}
      </div>

      {pills.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {pills.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={p.clear}
              aria-label={t("cat.remove", { label: p.label })}
              className={`flex min-h-9 items-center gap-1.5 rounded-full border border-[#EBEBEB] bg-[#FAFAFA] px-3.5 py-1 text-xs text-[#171717] ${EASE} hover:border-[hsl(0,0%,79%)]`}
            >
              {p.label} <span aria-hidden className="text-neutral-400">✕</span>
            </button>
          ))}
          <button type="button" onClick={clearAll} className="min-h-9 px-1 text-xs text-neutral-500 hover:text-[#171717] hover:underline">
            {t("cat.clearAll")}
          </button>
        </div>
      )}

      {loading && items.length === 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <>
          <p className="mt-8 text-sm text-neutral-500">
            {t(sort === "random" ? "cat.foundRandom" : "cat.found", { n: data?.total ?? 0 })}
          </p>
          <div className={`${back ? "" : "fade-in-soft "}mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4`}>
            {items.map((r) => (
              <PromptCard key={r.id} record={r} />
            ))}
          </div>
          {items.length === 0 && (
            <p className="mt-8 text-sm text-neutral-500">{t("cat.noMatch")}</p>
          )}
          {data && page < data.totalPages && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => {
                  const p = page + 1;
                  setPage(p);
                  fetchPage(p, false);
                }}
                disabled={loading}
                className={`min-h-11 rounded-lg border border-[#EBEBEB] bg-white px-6 py-2.5 text-sm font-medium text-[#171717] ${EASE} hover:border-[hsl(0,0%,79%)] disabled:opacity-50`}
              >
                {loading ? t("cat.loading") : t("cat.loadMore")}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function FilterOption({
  label,
  count,
  checked,
  onClick,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onClick: () => void;
}) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-1 py-1 text-sm text-[#171717] hover:bg-[#FAFAFA] sm:min-h-8 sm:gap-2">
      <input type="checkbox" checked={checked} onChange={onClick} className="h-5 w-5 shrink-0 accent-[#171717] sm:h-4 sm:w-4" />
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-xs text-neutral-400">{count}</span>}
    </label>
  );
}

const CATALOG_FALLBACK = (
  <div className="mx-auto max-w-[1264px] 2xl:max-w-[1480px] px-4 py-10 md:px-6">
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  </div>
);

export default function TemplatesCatalogPage() {
  // The catalog reads the view saved when the visitor left (see lib/view-memory.ts), so it is only
  // mounted on the client: a page load hydrates the same skeleton the server sent, and a visit by a
  // link or Back draws the saved cards in the first frame.
  const client = useIsClient();
  return <Suspense fallback={CATALOG_FALLBACK}>{client ? <TemplatesCatalog /> : CATALOG_FALLBACK}</Suspense>;
}
