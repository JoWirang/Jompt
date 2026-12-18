"use client";
import {
  createContext,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { LOCALE, optLabel, tr, type K, type Lang, type OptGroup } from "@/lib/i18n";

// One language switcher for the whole site. English is the default; the
// visitor can switch to Indonesian from the header and the choice is
// remembered in this browser. Text comes from lib/i18n.ts (bundled for the
// browser), so switching costs the server nothing.
const STORAGE_KEY = "jompt-lang";

interface LangCtx {
  lang: Lang;
  set: (l: Lang) => void;
}
const Ctx = createContext<LangCtx>({ lang: "en", set: () => {} });

const isLang = (v: unknown): v is Lang => v === "en" || v === "id";

export function LangProvider({ children }: { children: ReactNode }) {
  // The server and the first browser render are always English, so the page
  // hydrates cleanly; the saved choice is applied right after.
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isLang(saved)) setLang(saved);
    } catch {
      // storage can be blocked; the toggle still works for this visit
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && isLang(e.newValue)) setLang(e.newValue);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const set = useCallback((l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // see above
    }
  }, []);

  const value = useMemo(() => ({ lang, set }), [lang, set]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}

// For client components: t("key", { n: 3 }) returns a string (attributes,
// placeholders, template strings).
export function useT() {
  const { lang } = useContext(Ctx);
  return useCallback((key: K, vars?: Record<string, string | number>) => tr(lang, key, vars), [lang]);
}

// Display name of a stored English value (site type, style, PRD option).
export function useOpt() {
  const { lang } = useContext(Ctx);
  return useCallback((group: OptGroup, value: string) => optLabel(lang, group, value), [lang]);
}

// For server components: <Tx k="key" /> shows the text in the current
// language. vars may hold elements, e.g. a link inside a sentence.
export function Tx({ k, vars }: { k: K; vars?: Record<string, ReactNode> }) {
  const { lang } = useContext(Ctx);
  const s = tr(lang, k);
  if (!vars) return <>{s}</>;
  const parts = s.split(/\{(\w+)\}/g); // odd entries are variable names
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <Fragment key={i}>{p in vars ? vars[p] : `{${p}}`}</Fragment> : p))}
    </>
  );
}

// <Opt group="type" value="Food & Drink" /> shows "Makanan & Minuman" in Indonesian.
export function Opt({ group, value }: { group: OptGroup; value: string }) {
  const { lang } = useContext(Ctx);
  return <>{optLabel(lang, group, value)}</>;
}

// A number grouped the way the current language writes it (1,234 / 1.234).
export function Num({ value }: { value: number }) {
  const { lang } = useContext(Ctx);
  return <>{value.toLocaleString(lang === "id" ? "id-ID" : "en-US")}</>;
}

// A date such as 8 Dec 2026 / 8 Des 2026.
export function LocalDate({ iso }: { iso: string }) {
  const { lang } = useContext(Ctx);
  return <>{new Date(iso).toLocaleDateString(LOCALE[lang], { day: "numeric", month: "short", year: "numeric" })}</>;
}

// Shows one of two versions of the same content (used by the long legal and
// pricing texts, which are written out in both languages).
export function T({ en, id }: { en: ReactNode; id: ReactNode }) {
  const { lang } = useContext(Ctx);
  return <>{lang === "id" ? id : en}</>;
}

export function LangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, set } = useContext(Ctx);
  const t = useT();
  const btn = (l: Lang, label: string, name: string) => (
    <button
      type="button"
      onClick={() => set(l)}
      aria-pressed={lang === l}
      title={name}
      className={`${compact ? "min-h-10 px-2.5 py-1.5" : "min-h-10 px-3 py-1.5"} text-xs font-medium transition-colors duration-150 ${
        lang === l ? "bg-[#171717] text-white" : "bg-white text-[#171717] hover:bg-[#FAFAFA]"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div role="group" aria-label={t("lang.label")} className="inline-flex overflow-hidden rounded-lg border border-[#EBEBEB]">
      {btn("en", "EN", "English")}
      {btn("id", "ID", "Bahasa Indonesia")}
    </div>
  );
}
