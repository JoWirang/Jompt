"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOpt, useT } from "@/components/Lang";
import type { PromptCardListResult, PromptCardRecord } from "@/lib/prompts";
import { guessSiteType, pickTemplate } from "@/lib/spec-guess";

// Site types (the same values as the templates page filter).
const TYPE_CHIPS = [
  "Tech & SaaS",
  "Agency & Studio",
  "Portfolio",
  "Mobile App",
  "Fashion & Beauty",
  "Food & Drink",
  "Finance",
];

const MAX_IDEA = 1500; // the Spec form's description limit

// The home page search box. It only searches the catalog: Enter or a site-type
// chip opens /templates with that filter. The link underneath is the other
// path: it turns the typed idea into a Spec (a paid custom plan), opening the
// Spec form with the text filled in. Everything runs in the browser, so the
// home page stays static.
export default function TemplateSearch({ pool, specEnabled, specSoon }: { pool: PromptCardRecord[]; specEnabled: boolean; specSoon: boolean }) {
  const t = useT();
  const opt = useOpt();
  const router = useRouter();
  const [text, setText] = useState("");
  const [needIdea, setNeedIdea] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement !== ref.current &&
        !(document.activeElement instanceof HTMLInputElement) &&
        !(document.activeElement instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        ref.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goSearch = (type?: string) => {
    const sp = new URLSearchParams();
    if (text.trim()) sp.set("q", text.trim());
    if (type) sp.set("type", type);
    const qs = sp.toString();
    router.push(qs ? `/templates?${qs}` : "/templates");
  };

  const makeSpec = async () => {
    const idea = text.trim().slice(0, MAX_IDEA);
    if (!idea) {
      setNeedIdea(true);
      ref.current?.focus();
      return;
    }
    if (busy) return;
    setBusy(true);
    try {
      // The Spec is built on a template. Guess a close one from the idea:
      // from the cards already on the page, or (when none of them is the
      // right site type) from a cacheable page of that type.
      const type = guessSiteType(idea);
      let pick = pickTemplate(idea, type, pool);
      if (type && pick?.siteType !== type) {
        try {
          const seed = String(Math.floor(Math.random() * 20) + 1);
          const sp = new URLSearchParams({ type, perPage: "12", sort: "random", seed });
          const res = await fetch(`/api/prompts?${sp}`);
          const json = (await res.json()) as PromptCardListResult;
          pick = pickTemplate(idea, type, json.items) ?? pick;
        } catch {
          // keep the guess from the page
        }
      }
      if (!pick) {
        router.push("/templates");
        return;
      }
      const target = `/prd/new?template=${encodeURIComponent(pick.slug)}&idea=${encodeURIComponent(idea)}`;
      let signedIn = true;
      try {
        const res = await fetch("/api/auth/session");
        const s = res.ok ? await res.json() : null;
        signedIn = Boolean(s && s.user);
      } catch {
        // if the check fails, let the Spec page ask for sign-in itself
      }
      if (signedIn) {
        router.push(target);
      } else {
        // The header owns the sign-in popup; it returns here to the Spec form.
        window.dispatchEvent(new CustomEvent("jompt:signin", { detail: { callbackUrl: target, mode: "signup" } }));
        setBusy(false);
      }
    } catch {
      setBusy(false);
    }
  };

  return (
    <div className="w-full">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          goSearch();
        }}
        className="relative flex items-center gap-2 rounded-xl border border-[#EBEBEB] bg-white p-2 pl-4 shadow-none focus-within:border-[hsl(0,0%,79%)]"
        style={{
          transitionProperty: "border-color",
          transitionDuration: "200ms",
          transitionTimingFunction: "cubic-bezier(0.31, 0.1, 0.08, 0.96)",
          willChange: "border-color",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-neutral-400" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={ref}
          type="search"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setNeedIdea(false);
          }}
          enterKeyHint="search"
          autoComplete="off"
          maxLength={MAX_IDEA}
          placeholder={t("ts.placeholder")}
          aria-label={t("home.h1")}
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#171717] outline-none placeholder:text-neutral-400"
        />
        <button
          type="submit"
          className="min-h-10 shrink-0 rounded-lg bg-[#171717] px-4 py-2 text-sm font-medium text-white coarse:min-h-11 transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-85"
        >
          {t("ts.search")}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        {TYPE_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => goSearch(chip)}
            data-cat-look
            data-cat-say={t("cat3d.chip", { type: opt("type", chip) })}
            className="min-h-9 rounded-full border border-[#EBEBEB] bg-white px-3.5 py-1.5 text-[13px] text-[#171717] transition-colors coarse:min-h-10 duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-[hsl(0,0%,79%)]"
          >
            {opt("type", chip)}
          </button>
        ))}
      </div>

      {specEnabled && (
        <p className="mt-4 text-center text-sm text-neutral-600">
          {t("ts.specLead")}{" "}
          <button
            type="button"
            onClick={makeSpec}
            disabled={busy}
            className="inline-flex min-h-8 items-center font-medium text-[#171717] underline underline-offset-4 transition-opacity duration-150 hover:opacity-70 disabled:opacity-60 coarse:min-h-10"
          >
            {busy ? t("ts.opening") : `${t("ts.spec")} →`}
          </button>
          {needIdea && (
            <span role="status" className="mt-1 block text-xs text-neutral-500">
              {t("ts.needIdea")}
            </span>
          )}
        </p>
      )}

      {specSoon && (
        <p className="mt-4 text-center text-sm text-neutral-600">
          {t("ts.specLead")}{" "}
          <Link
            href="/prd/new"
            prefetch={false}
            className="inline-flex min-h-8 items-center font-medium text-[#171717] underline underline-offset-4 transition-opacity duration-150 hover:opacity-70 coarse:min-h-10"
          >
            {t("ts.specSoon")} →
          </Link>
        </p>
      )}

      <p className="mt-3 text-center text-xs text-neutral-500 coarse:hidden">{t("ts.hint")}</p>
    </div>
  );
}
