"use client";
import { useLayoutEffect, useState } from "react";
import Link from "next/link";
import PromptCard from "@/components/PromptCard";
import { useT } from "@/components/Lang";
import type { PromptCardRecord } from "@/lib/prompts";
import { shuffled } from "@/lib/shuffle";
import { readBulk, saveBulk } from "@/lib/view-memory";

// A few templates drawn at random from a pool picked across the whole
// catalog. The pool is rendered with the page; the shuffle runs in the
// browser, so each visit shows a different mix at no server cost.
export default function HomeRandomCatalog({ pool, count = 3 }: { pool: PromptCardRecord[]; count?: number }) {
  const t = useT();
  const [items, setItems] = useState(() => pool.slice(0, count));
  const [round, setRound] = useState(0);
  const [fade, setFade] = useState(true); // off when the cards are coming back (Back button)

  const reshuffle = () => {
    const next = shuffled(pool).slice(0, count);
    setItems(next);
    setRound((n) => n + 1);
    saveBulk("home", "explore", next);
  };

  // A new mix on every visit; coming back to the page shows the same cards (see lib/view-memory.ts).
  useLayoutEffect(() => {
    const saved = readBulk<PromptCardRecord[]>("home", "explore");
    const back = saved && saved.length === count ? saved : null;
    const next = back ?? shuffled(pool).slice(0, count);
    setItems(next);
    if (back) setFade(false);
    saveBulk("home", "explore", next);
  }, [pool, count]);

  if (items.length === 0) return null;

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-[#171717] md:text-2xl">{t("home.explore")}</h2>
        {pool.length > count && (
          <button
            type="button"
            onClick={reshuffle}
            className="inline-flex min-h-10 shrink-0 items-center text-sm font-medium text-[#171717] underline underline-offset-4 transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-70"
          >
            {t("home.shuffle")}
          </button>
        )}
      </div>
      <div key={round} className={`${fade || round > 0 ? "fade-in-soft " : ""}grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}>
        {items.map((r) => (
          <PromptCard key={r.id} record={r} />
        ))}
      </div>
      <div className="mt-6 text-right">
        <Link
          href="/templates"
          className="inline-flex min-h-10 shrink-0 items-center text-sm font-medium text-[#171717] underline underline-offset-4 transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-70"
        >
          {t("home.viewAllTemplates")}
        </Link>
      </div>
    </section>
  );
}
