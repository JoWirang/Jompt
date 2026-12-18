"use client";
import { useLayoutEffect, useState } from "react";
import Link from "next/link";
import TemplateSearch from "@/components/TemplateSearch";
import SiteStats from "@/components/SiteStats";
import PromptCard from "@/components/PromptCard";
import { useT } from "@/components/Lang";
import type { PromptCardRecord } from "@/lib/prompts";
import { shuffled } from "@/lib/shuffle";
import { readBulk, saveBulk } from "@/lib/view-memory";

const PER_PAGE = 9;

// Search box plus "Start from a template": a random mix from the whole
// catalog. The pool comes with the page and is shuffled in the browser, so
// visits differ without extra requests. The box and its chips open /templates.
export default function HomeHeroCatalog({ pool, specEnabled, specSoon }: { pool: PromptCardRecord[]; specEnabled: boolean; specSoon: boolean }) {
  const t = useT();
  const [items, setItems] = useState<PromptCardRecord[]>(() => pool.slice(0, PER_PAGE));
  // False when the cards are coming back (Back button): they appear as they were, without the fade-in.
  const [fade, setFade] = useState(true);

  // A new mix on every visit. Coming back (Back button, or the "Home" crumb on a
  // detail page) shows the cards that were there, so the page looks the same. The
  // cards themselves are kept, not just their ids: the pool can differ after a new build.
  useLayoutEffect(() => {
    const saved = readBulk<PromptCardRecord[]>("home", "hero");
    const back = saved && saved.length > 0 ? saved : null;
    const next = back ?? shuffled(pool).slice(0, PER_PAGE);
    setItems(next);
    if (back) setFade(false);
    saveBulk("home", "hero", next);
  }, [pool]);

  return (
    <>
      {/* Hero + template search */}
      <section className="pt-6 md:pt-10">
        <h1 className="text-center text-2xl leading-[32px] font-bold text-[#171717] text-balance md:text-[32px] md:leading-[40px]">
          {t("home.h1")}
        </h1>
        <div className="mt-6">
          <TemplateSearch pool={pool} specEnabled={specEnabled} specSoon={specSoon} />
        </div>
        <SiteStats />
      </section>

      {/* Template grid */}
      <section>
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-[#171717] md:text-2xl">{t("home.start")}</h2>
          <Link
            href="/templates"
            className="inline-flex min-h-10 shrink-0 items-center text-sm font-medium text-[#171717] underline underline-offset-4 transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-70"
          >
            {t("home.viewAll")}
          </Link>
        </div>
        <div className={`${fade ? "fade-in-soft " : ""}grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}>
          {items.map((r) => (
            <PromptCard key={r.id} record={r} />
          ))}
        </div>
      </section>
    </>
  );
}
