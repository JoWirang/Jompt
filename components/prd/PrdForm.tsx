"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLang, useOpt, useT } from "@/components/Lang";
import type { K, OptGroup } from "@/lib/i18n";
import { buyOpen } from "@/lib/prd/config";
import {
  BUILDERS,
  DESCRIPTION_MAX,
  FEATURE_NAME_MAX,
  FORMATS,
  MAX_CUSTOM_FEATURES,
  MAX_PAGES,
  PAGE_NAME_MAX,
  PRD_FEATURES,
  PRD_PAGE_OPTIONS,
  cleanName,
  type BuilderId,
  type SiteFormat,
} from "@/lib/prd/types";
import {
  COLOR_CHOICES,
  LANGUAGE_CHOICES,
  PALETTE_PREFIX,
  PRESETS,
  TONES,
  isBilingual,
  looksIndonesian,
  pick,
  rankMoods,
  suggestFor,
  type Preset,
  type SpecLang,
} from "@/lib/prd/suggest";
import { emitSpecEvent } from "@/lib/spec-events";
import { GRADE_LABEL, NEEDS, crossNeeds, labelOf, needStates, readiness, type Grade, type NeedState } from "@/lib/prd/subject";

const input =
  "min-h-11 w-full rounded-lg border border-[#EBEBEB] bg-white px-3 py-2.5 text-base text-[#171717] outline-none focus:border-[#171717] sm:text-sm";
const chipBase = "min-h-9 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors coarse:min-h-10";
const chipOn = "border-[#171717] bg-[#171717] text-white";
const chipOff = "border-[#EBEBEB] bg-white text-[#171717] hover:border-[hsl(0,0%,79%)]";
const primaryBtn =
  "min-h-11 rounded-lg bg-[#171717] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-85 disabled:opacity-50";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="block">
      <span className="text-sm font-medium text-[#171717]">{label}</span>
      {hint && <span className="ml-2 text-xs text-neutral-500">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

// A pick of one among a few, shown as joined buttons.
function Segmented<V extends string>({ label, options, value, onChange }: { label: string; options: [V, string][]; value: V; onChange: (v: V) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(([v, text]) => (
        <button type="button" key={v} aria-pressed={value === v} onClick={() => onChange(v)} className={`${chipBase} ${value === v ? chipOn : chipOff}`}>
          {text}
        </button>
      ))}
    </div>
  );
}

// The standard choices as chips, then the visitor's own, with a small field to add one.
function Chooser({
  options,
  group,
  value,
  onChange,
  suggested,
  nameMax,
  ownMax,
  total,
  addLabel,
  addPlaceholder,
}: {
  options: readonly string[];
  group: OptGroup;
  value: string[];
  onChange: (v: string[]) => void;
  suggested: string[];
  nameMax: number;
  ownMax: number;
  total: number;
  addLabel: string;
  addPlaceholder: string;
}) {
  const t = useT();
  const opt = useOpt();
  const [draft, setDraft] = useState("");
  const own = value.filter((v) => !options.includes(v));
  const full = value.length >= total;
  const add = () => {
    const name = cleanName(draft, nameMax);
    if (name.length < 2) return;
    const known = options.find((o) => o.toLowerCase() === name.toLowerCase());
    if (!value.some((v) => v.toLowerCase() === (known ?? name).toLowerCase()) && !full && (known || own.length < ownMax)) onChange([...value, known ?? name]);
    setDraft("");
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          const hint = suggested.includes(o);
          return (
            <button
              type="button"
              key={o}
              aria-pressed={on}
              disabled={!on && full}
              title={hint ? t("f.suggested") : undefined}
              onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
              className={`${chipBase} ${on ? chipOn : chipOff} disabled:opacity-40`}
            >
              {hint && <span aria-hidden="true">✦ </span>}
              {opt(group, o)}
            </button>
          );
        })}
        {own.map((o) => (
          <button type="button" key={o} aria-label={t("f.remove", { name: o })} onClick={() => onChange(value.filter((x) => x !== o))} className={`${chipBase} ${chipOn} max-w-full break-words`}>
            {o} <span aria-hidden="true">×</span>
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input
          className={input}
          value={draft}
          maxLength={nameMax}
          aria-label={addLabel}
          placeholder={addPlaceholder}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault(); // adds the name; it must never submit the form
            add();
          }}
        />
        <button type="button" onClick={add} disabled={full} className="min-h-11 shrink-0 rounded-lg border border-[#EBEBEB] bg-white px-4 text-sm font-medium text-[#171717] hover:border-[hsl(0,0%,79%)] disabled:opacity-40">
          {t("f.add")}
        </button>
      </div>
    </div>
  );
}

// An optional part of the form, folded until wanted. The note says what is in it now.
function Panel({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-lg border border-[#EBEBEB]">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 text-sm font-medium text-[#171717]">{title}</span>
        <span className="flex shrink-0 items-center gap-2 text-xs text-neutral-500">
          {note}
          <span aria-hidden="true" className="transition-transform group-open:rotate-180">
            ⌄
          </span>
        </span>
      </summary>
      <div className="space-y-5 border-t border-[#EBEBEB] p-4">{children}</div>
    </details>
  );
}

// One-tap choices that fill a text field (a goal, an audience).
function QuickPicks({ options, value, onPick }: { options: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <div className="mb-2 flex flex-wrap gap-2">
      {options.map((o) => (
        <button type="button" key={o} aria-pressed={value === o} onClick={() => onPick(value === o ? "" : o)} className={`${chipBase} ${value === o ? chipOn : chipOff}`}>
          {o}
        </button>
      ))}
    </div>
  );
}

function NeedField({
  st,
  kind,
  value,
  onChange,
  L,
  doneLabel,
}: {
  st: NeedState;
  kind: Parameters<typeof labelOf>[0];
  value: string;
  onChange: (v: string) => void;
  L: (l: readonly [string, string]) => string;
  doneLabel: string;
}) {
  const n = st.need;
  const id = `need-${n.key}`;
  const common = { id, maxLength: 400, value, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value), placeholder: L(n.ph) };
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-[#171717]">
        {L(labelOf(kind, n))}
        {st.have && <span className="ml-2 text-xs font-normal text-emerald-700">✓ {doneLabel}</span>}
      </label>
      <p className="mt-0.5 text-xs text-neutral-500">{L(n.ask)}</p>
      <div className="mt-1.5">{n.long ? <textarea className={input} rows={3} {...common} /> : <input className={input} {...common} />}</div>
    </div>
  );
}

const GRADE_STYLE: Record<Grade, string> = { thin: "bg-amber-500", fair: "bg-sky-600", strong: "bg-emerald-600" };

// How well the answers so far cover what this kind of site needs, and the one thing that would help most.
function Meter({ score, grade, gradeLabel, title, next }: { score: number; grade: Grade; gradeLabel: string; title: string; next: string }) {
  return (
    <div className="rounded-lg border border-[#EBEBEB] bg-white px-4 py-3" role="status" aria-live="polite">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="font-medium text-[#171717]">{title}</span>
        <span className="text-xs text-neutral-600">{gradeLabel}</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-100" aria-hidden="true">
        <div className={`h-full rounded-full transition-all duration-300 ${GRADE_STYLE[grade]}`} style={{ width: `${Math.max(4, score)}%` }} />
      </div>
      <p className="mt-2 text-xs text-neutral-600">{next}</p>
    </div>
  );
}

interface Fields {
  businessName: string;
  description: string;
  audience: string;
  goal: string;
  colors: string;
  tone: string;
  content: string;
  extra: string;
}
const EMPTY: Fields = { businessName: "", description: "", audience: "", goal: "", colors: "", tone: "", content: "", extra: "" };

interface Draft {
  f: Fields;
  facts?: Record<string, string>;
  format: SiteFormat;
  builder: BuilderId;
  pages: string[] | null; // null = the AI decides
  features: string[] | null;
  language: string | null;
}

const FORMAT_LABEL: Record<SiteFormat, K> = { auto: "f.aiPick", "one-page": "f.formatOne", "multi-page": "f.formatMulti" };

export default function PrdForm({
  templateSlug,
  tokens,
  siteType = null,
  initialDescription = "",
  revisions = 0,
}: {
  templateSlug: string;
  tokens: number;
  siteType?: string | null;
  initialDescription?: string;
  revisions?: number; // free revisions each Spec gets (0 = none to mention)
}) {
  const router = useRouter();
  const t = useT();
  const { lang: uiLang } = useLang();
  const L = (l: readonly [string, string]) => pick(l, uiLang as SpecLang);
  const storeKey = `jompt-spec-draft2:${templateSlug}`;

  const [f, setF] = useState<Fields>({ ...EMPTY, description: initialDescription });
  const [format, setFormat] = useState<SiteFormat>("auto");
  const [builder, setBuilder] = useState<BuilderId>("any");
  const [pages, setPages] = useState<string[] | null>(null);
  const [features, setFeatures] = useState<string[] | null>(null);
  const [facts, setFacts] = useState<Record<string, string>>({});
  const [languageChoice, setLanguageChoice] = useState<string | null>(null); // null = decide from the description
  const [showErrors, setShowErrors] = useState(false);
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false); // the Spec is taking longer than usual
  const [error, setError] = useState<{ text: string; needTokens?: boolean } | null>(null);
  const restored = useRef(false);
  const sending = useRef(false); // a double tap must not spend two tokens
  const nameRef = useRef<HTMLInputElement>(null);
  const briefRef = useRef<HTMLTextAreaElement>(null);
  // False once the visitor has left this page while a Spec is still being written: the result is
  // then announced by the cat helper instead of pulling them back here.
  const onPage = useRef(true);
  useEffect(() => {
    onPage.current = true;
    return () => {
      onPage.current = false;
    };
  }, []);

  // Bring back what was typed before a refresh or a failed attempt.
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    if (initialDescription) return;
    try {
      const raw = sessionStorage.getItem(storeKey);
      if (!raw) return;
      const d = JSON.parse(raw) as Draft;
      setF({ ...EMPTY, ...d.f });
      setFacts(d.facts ?? {});
      setFormat(d.format ?? "auto");
      setBuilder(d.builder ?? "any");
      setPages(d.pages ?? null);
      setFeatures(d.features ?? null);
      setLanguageChoice(d.language);
    } catch {
      // a broken or blocked draft is simply ignored
    }
  }, [initialDescription, storeKey]);
  useEffect(() => {
    if (!restored.current) return;
    try {
      const d: Draft = { f, facts, format, builder, pages, features, language: languageChoice };
      sessionStorage.setItem(storeKey, JSON.stringify(d));
    } catch {
      // storage can be blocked
    }
  }, [f, facts, format, builder, pages, features, languageChoice, storeKey]);

  // What the words typed so far suggest. Pure functions, so this costs the server nothing.
  const sug = useMemo(() => suggestFor(`${f.businessName} ${f.description} ${f.goal}`, siteType), [f.businessName, f.description, f.goal, siteType]);
  // Palettes that suit what was typed (the same ranking the Spec writers use), best first.
  const moodRow = useMemo(
    () => (f.description.trim().length >= 15 ? rankMoods(sug.archetype, f.tone, `${f.businessName} ${f.description} ${f.goal}`, f.businessName.trim()).ranked.slice(0, 3) : []),
    [sug.archetype, f.tone, f.businessName, f.description, f.goal],
  );
  const indonesian = looksIndonesian(`${f.businessName} ${f.description}`);
  const autoLanguage = LANGUAGE_CHOICES[indonesian || uiLang === "id" ? 1 : 0].value;
  const language = languageChoice ?? autoLanguage;
  const kindShown = L(sug.archetype.label).toLowerCase();
  const known = sug.archetype.id !== "general" && f.description.trim().length >= 15;

  // The facts this kind of site needs, and how well the answers cover them.
  const kindId = sug.archetype.id;
  const secId = sug.secondary?.id ?? null; // a second kind the description also names
  const factsClean = useMemo(() => {
    const keys = new Set([...(NEEDS[kindId] ?? []), ...(secId ? NEEDS[secId] ?? [] : [])].map((n) => n.key));
    return Object.fromEntries(Object.entries(facts).filter(([k, v]) => keys.has(k) && v.trim()));
  }, [facts, kindId, secId]);
  const subjectIn = useMemo(
    () => ({ businessName: f.businessName, description: f.description, audience: f.audience, goal: f.goal, content: f.content, extra: f.extra, facts: factsClean }),
    [f.businessName, f.description, f.audience, f.goal, f.content, f.extra, factsClean],
  );
  const ready = useMemo(() => readiness(subjectIn, kindId), [subjectIn, kindId]);
  const states = useMemo<NeedState[]>(() => [...needStates(subjectIn, kindId)].sort((a, b) => b.need.weight - a.need.weight), [subjectIn, kindId]);
  const cross = useMemo(() => crossNeeds(subjectIn, kindId, secId), [subjectIn, kindId, secId]);
  const nextGain = ready.missing[0];
  const meterNext = nextGain
    ? t("f.meterNext", { what: L(labelOf(kindId, nextGain.need)).toLowerCase(), n: nextGain.gain })
    : f.description.trim().split(/\s+/).length < 25
      ? t("f.meterMoreDesc")
      : t("f.meterFull");

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const setVal = (k: keyof Fields, v: string) => setF((cur) => ({ ...cur, [k]: v }));

  const nameOk = f.businessName.trim().length > 0;
  const descOk = f.description.trim().length >= 10;

  function applyPreset(p: Preset) {
    setF({
      ...EMPTY,
      businessName: L(p.businessName),
      description: L(p.description),
      audience: L(p.audience),
      goal: L(p.goal),
      tone: p.tone,
    });
    setFacts({});
    setFormat("auto");
    setPages(null);
    setFeatures(null);
    setShowErrors(false);
  }

  async function generate() {
    if (sending.current) return;
    if (!nameOk || !descOk) {
      setShowErrors(true);
      const bad = !nameOk ? nameRef.current : briefRef.current;
      bad?.scrollIntoView({ behavior: "smooth", block: "center" });
      bad?.focus({ preventScroll: true });
      return;
    }
    sending.current = true;
    setBusy(true);
    setSlow(false);
    setError(null);
    emitSpecEvent({ state: "start", template: templateSlug });
    // The server stops by itself after about 200 s; this is the safety net if it does not answer.
    const stop = new AbortController();
    const giveUp = setTimeout(() => stop.abort(), 230_000);
    const slowTimer = setTimeout(() => setSlow(true), 90_000);
    let done = false;
    try {
      const res = await fetch("/api/prd/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...f,
          language,
          templateSlug,
          format,
          builder,
          pages: pages ?? [],
          ownPages: Boolean(pages?.length),
          features: features ?? [],
          ownFeatures: features !== null,
          facts: factsClean,
        }),
        signal: stop.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError({ text: data.error ?? t("f.errGeneric"), needTokens: data.needTokens });
        // 4xx answers came before any token was taken; 5xx means an attempt that was refunded.
        emitSpecEvent({ state: "failed", template: templateSlug, charged: res.status >= 500, onPage: onPage.current });
        return;
      }
      done = true;
      try {
        sessionStorage.removeItem(storeKey);
      } catch {
        // see above
      }
      const handoff = onPage.current;
      emitSpecEvent({ state: "done", id: data.id, template: templateSlug, handoff });
      if (handoff) router.push(`/prd/${data.id}`);
    } catch {
      setError({ text: stop.signal.aborted ? t("f.errTimeout") : t("f.errNet") });
      emitSpecEvent({ state: "failed", template: templateSlug, charged: true, onPage: onPage.current });
    } finally {
      clearTimeout(giveUp);
      clearTimeout(slowTimer);
      setSlow(false);
      // After a success the button stays busy until the new page takes over.
      if (!done) {
        sending.current = false;
        setBusy(false);
      }
    }
  }

  // Enter in a one-line field must not spend a token; only the button does.
  function onKeyDown(e: React.KeyboardEvent<HTMLFormElement>) {
    if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") e.preventDefault();
  }

  const toneList = f.tone ? f.tone.split(",").map((x) => x.trim()).filter(Boolean) : [];
  const toggleTone = (v: string) => {
    const on = toneList.includes(v);
    const nextList = on ? toneList.filter((x) => x !== v) : [...toneList, v].slice(-3);
    setVal("tone", nextList.join(", "));
  };

  const ai = t("f.aiPick");
  const who = (own: boolean) => (own ? "own" : "ai");
  const choose: [("ai" | "own"), string][] = [["ai", ai], ["own", t("f.iPick")]];
  const lookCount = toneList.length + (f.colors.trim() ? 1 : 0);
  const goalCount = [f.goal, f.audience].filter((x) => x.trim()).length;
  const factCount = Object.keys(factsClean).length;
  const canGenerate = !busy && tokens >= 1;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void generate();
      }}
      onKeyDown={onKeyDown}
      className="space-y-6"
      noValidate
    >
      <div>
        <p className="mb-2 text-xs text-neutral-500">{t("f.tryExample")}</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button type="button" key={p.id} onClick={() => applyPreset(p)} className={`${chipBase} ${chipOff}`}>
              {L(p.label)}
            </button>
          ))}
        </div>
      </div>
      <Field label={t("f.business")}>
        <input
          ref={nameRef}
          className={`${input} ${showErrors && !nameOk ? "border-red-400" : ""}`}
          maxLength={120}
          value={f.businessName}
          onChange={set("businessName")}
          placeholder="Kopi Senja"
          aria-label={t("f.business")}
          aria-invalid={showErrors && !nameOk}
        />
        {showErrors && !nameOk && <p className="mt-1 text-xs text-red-600">{t("f.needName")}</p>}
      </Field>
      <Field label={t("f.briefLabel")}>
        <p className="mb-2 text-xs leading-relaxed text-neutral-500">{t("f.briefHint")}</p>
        <textarea
          ref={briefRef}
          className={`${input} leading-relaxed ${showErrors && !descOk ? "border-red-400" : ""}`}
          rows={8}
          maxLength={DESCRIPTION_MAX}
          value={f.description}
          onChange={set("description")}
          placeholder={t("f.briefPh")}
          aria-label={t("f.briefLabel")}
          aria-invalid={showErrors && !descOk}
        />
        <div className="mt-1.5 flex flex-wrap items-start justify-between gap-2 text-xs text-neutral-500">
          <span className="max-w-[34rem]">{showErrors && !descOk ? <span className="text-red-600">{t("f.needDesc")}</span> : known ? `✦ ${t("f.looksLike", { kind: kindShown })}` : ""}</span>
          <span aria-hidden="true">{f.description.length}/{DESCRIPTION_MAX}</span>
        </div>
      </Field>

      <Field label={t("f.format")}>
        <Segmented label={t("f.format")} value={format} onChange={setFormat} options={FORMATS.map((v): [SiteFormat, string] => [v, t(FORMAT_LABEL[v])])} />
      </Field>

      <div className="space-y-3">
        <p className="text-xs text-neutral-500">{t("f.optionalAll")}</p>

        <Panel title={t("f.secPages")} note={pages === null && features === null ? ai : t("f.chosen", { n: (pages?.length ?? 0) + (features?.length ?? 0) })}>
          <Field label={t("f.pages")}>
            <Segmented label={t("f.pages")} value={who(pages !== null)} onChange={(v) => setPages(v === "own" ? sug.pages : null)} options={choose} />
            <div className="mt-3">
              {pages === null ? (
                <p className="text-xs text-neutral-500">{t("f.aiPages")}</p>
              ) : (
                <Chooser options={PRD_PAGE_OPTIONS} group="page" value={pages} onChange={setPages} suggested={known ? sug.pages : []} nameMax={PAGE_NAME_MAX} ownMax={MAX_PAGES} total={MAX_PAGES} addLabel={t("f.addPage")} addPlaceholder={t("f.addPagePh")} />
              )}
            </div>
          </Field>
          <Field label={t("f.features")}>
            <Segmented label={t("f.features")} value={who(features !== null)} onChange={(v) => setFeatures(v === "own" ? sug.features : null)} options={choose} />
            <div className="mt-3">
              {features === null ? (
                <p className="text-xs text-neutral-500">{t("f.aiFeatures")}</p>
              ) : (
                <Chooser options={PRD_FEATURES} group="feature" value={features} onChange={setFeatures} suggested={known ? sug.features : []} nameMax={FEATURE_NAME_MAX} ownMax={MAX_CUSTOM_FEATURES} total={PRD_FEATURES.length + MAX_CUSTOM_FEATURES} addLabel={t("f.addFeature")} addPlaceholder={t("f.addFeaturePh")} />
              )}
            </div>
          </Field>
        </Panel>

        <Panel title={t("f.secGoal")} note={goalCount ? t("f.filled", { n: goalCount }) : ai}>
          <Field label={t("f.goal")} hint={t("f.goalHint")}>
            <QuickPicks options={sug.goals.map(L)} value={f.goal} onPick={(v) => setVal("goal", v)} />
            <input className={input} maxLength={400} value={f.goal} onChange={set("goal")} aria-label={t("f.goal")} placeholder={known ? L(sug.goals[0]) : t("f.goalPh")} />
          </Field>
          <Field label={t("f.who")} hint={t("f.whoHint")}>
            <QuickPicks options={sug.audiences.map(L)} value={f.audience} onPick={(v) => setVal("audience", v)} />
            <input className={input} maxLength={600} value={f.audience} onChange={set("audience")} aria-label={t("f.who")} placeholder={known ? L(sug.audiences[0]) : t("f.whoPh")} />
          </Field>
        </Panel>

        <Panel title={t("f.secLook")} note={lookCount ? t("f.filled", { n: lookCount }) : ai}>
          <Field label={t("f.tone")} hint={t("f.toneHint")}>
            <div className="flex flex-wrap gap-2">
              {TONES.map((o) => {
                const on = toneList.includes(o.value);
                const hint = known && sug.tones.includes(o.value);
                return (
                  <button type="button" key={o.value} aria-pressed={on} onClick={() => toggleTone(o.value)} className={`${chipBase} ${on ? chipOn : chipOff}`}>
                    {hint && <span aria-hidden="true">✦ </span>}
                    {L(o.label)}
                  </button>
                );
              })}
            </div>
          </Field>
          <Field label={t("f.colors")} hint={t("f.colorsHint")}>
            <div className="flex flex-wrap gap-2">
              {COLOR_CHOICES.map((c) => {
                const on = f.colors === c.value;
                return (
                  <button type="button" key={c.id} aria-pressed={on} onClick={() => setVal("colors", on ? "" : c.value)} className={`${chipBase} inline-flex items-center gap-1.5 ${on ? chipOn : chipOff}`}>
                    {c.swatch.length > 0 && (
                      <span aria-hidden="true" className="inline-flex">
                        {c.swatch.map((s) => (
                          <span key={s} className="-ml-1 h-3.5 w-3.5 rounded-full border border-black/10 first:ml-0" style={{ background: s }} />
                        ))}
                      </span>
                    )}
                    {c.id === "match" && known ? "✦ " : ""}
                    {L(c.label)}
                  </button>
                );
              })}
            </div>
            {moodRow.length > 0 && (
              <div className="mt-3">
                <p className="mb-1.5 text-xs text-neutral-500">{t("f.moodSuggest")}</p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {moodRow.map((mo, i) => {
                    const value = `${PALETTE_PREFIX}${mo.name[0]}`;
                    const on = f.colors === value;
                    return (
                      <button
                        type="button"
                        key={mo.name[0]}
                        aria-pressed={on}
                        onClick={() => setVal("colors", on ? "" : value)}
                        className={`flex min-w-0 items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors ${on ? "border-[#171717] bg-neutral-50" : "border-[#EBEBEB] bg-white hover:border-[hsl(0,0%,79%)]"}`}
                      >
                        <span aria-hidden="true" className="flex h-9 w-12 shrink-0 flex-col justify-between overflow-hidden rounded-md border border-black/10 p-1" style={{ background: mo.bg }}>
                          <span className="h-1.5 w-7 rounded-full" style={{ background: mo.ink }} />
                          <span className="flex gap-0.5">
                            <span className="h-2.5 w-4 rounded-sm" style={{ background: mo.accent }} />
                            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: mo.accent2 }} />
                          </span>
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-medium text-[#171717]">{L(mo.name)}</span>
                          {i === 0 && <span className="block text-[11px] text-neutral-500">{t("f.moodBest")}</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <input className={`${input} mt-3`} maxLength={300} value={f.colors} onChange={set("colors")} aria-label={t("f.colors")} placeholder={t("f.colorsPh")} />
          </Field>
        </Panel>

        <Panel title={t("f.secFacts")} note={factCount ? t("f.filled", { n: factCount }) : t("f.optional")}>
          <p className="text-xs text-neutral-500">{t("f.detailsHint")}</p>
          <Meter score={ready.score} grade={ready.grade} gradeLabel={L(GRADE_LABEL[ready.grade])} title={t("f.meter", { n: ready.score })} next={meterNext} />
          {states.slice(0, 4).map((st) => (
            <NeedField key={st.need.key} st={st} kind={kindId} value={facts[st.need.key] ?? ""} onChange={(v) => setFacts((cur) => ({ ...cur, [st.need.key]: v }))} L={L} doneLabel={t("f.detailsDone")} />
          ))}
          {sug.secondary && cross.length > 0 && (
            <div className="space-y-4 border-t border-[#EBEBEB] pt-4">
              <p className="text-xs font-medium text-neutral-600">{t("f.alsoTitle", { kind: L(sug.secondary.label).toLowerCase() })}</p>
              {cross.map((st) => (
                <NeedField key={st.need.key} st={st} kind={sug.secondary!.id} value={facts[st.need.key] ?? ""} onChange={(v) => setFacts((cur) => ({ ...cur, [st.need.key]: v }))} L={L} doneLabel={t("f.detailsDone")} />
              ))}
            </div>
          )}
          {states.length > 4 && (
            <details>
              <summary className="flex min-h-10 cursor-pointer items-center text-xs font-medium text-[#171717]">{t("f.moreDetails", { n: states.length - 4 })}</summary>
              <div className="mt-3 space-y-4">
                {states.slice(4).map((st) => (
                  <NeedField key={st.need.key} st={st} kind={kindId} value={facts[st.need.key] ?? ""} onChange={(v) => setFacts((cur) => ({ ...cur, [st.need.key]: v }))} L={L} doneLabel={t("f.detailsDone")} />
                ))}
              </div>
            </details>
          )}
        </Panel>

        <Panel title={t("f.secOther")} note={L(LANGUAGE_CHOICES.find((o) => o.value === language)?.label ?? LANGUAGE_CHOICES[0].label)}>
          <Field label={t("f.lang")}>
            <div className="flex flex-wrap gap-2">
              {LANGUAGE_CHOICES.map((o) => (
                <button type="button" key={o.value} aria-pressed={language === o.value} onClick={() => setLanguageChoice(o.value)} className={`${chipBase} ${language === o.value ? chipOn : chipOff}`}>
                  {L(o.label)}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-neutral-500">
              {isBilingual(language)
                ? t("f.langNoteBoth")
                : t("f.langNote", { lang: L(LANGUAGE_CHOICES.find((o) => o.value === language)?.label ?? LANGUAGE_CHOICES[0].label) })}
              {languageChoice === null && indonesian ? ` ${t("f.langAuto")}` : ""}
            </p>
          </Field>
          <Field label={t("f.content")} hint={t("f.optional")}>
            <textarea className={input} rows={3} maxLength={3000} value={f.content} onChange={set("content")} aria-label={t("f.content")} placeholder={t("f.contentPh")} />
          </Field>
          <Field label={t("f.extra")} hint={t("f.optional")}>
            <textarea className={input} rows={2} maxLength={2000} value={f.extra} onChange={set("extra")} aria-label={t("f.extra")} />
          </Field>
        </Panel>
      </div>

      <Field label={t("f.builder")} hint={t("f.builderHint")}>
        <Segmented label={t("f.builder")} value={builder} onChange={setBuilder} options={BUILDERS.map((b): [BuilderId, string] => [b.id, L(b.label)])} />
      </Field>

      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error.text}{" "}
          {error.needTokens && (
            <Link href="/account#buy" className="font-medium underline">
              {t(buyOpen() ? "n.getMore" : "n.getFree")}
            </Link>
          )}
        </p>
      )}

      {/* On phones the main button stays in view at the bottom of the screen while the form scrolls. */}
      <div className="sticky bottom-0 z-10 -mx-5 mb-2 flex items-center gap-3 border-t border-[#EBEBEB] bg-white/95 px-5 py-3 backdrop-blur md:static md:mx-0 md:mb-3 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
        <button type="submit" disabled={!canGenerate} className={`${primaryBtn} flex-1 md:flex-none`}>
          {busy ? t("f.busy") : t("f.submit")}
        </button>
      </div>
      <p className="text-xs leading-relaxed text-neutral-500" aria-live="polite">
        {busy ? t(slow ? "f.waitLong" : "f.wait") : `${t("f.have", { n: tokens, s: tokens === 1 ? "" : "s" })}${revisions > 0 ? ` ${t("f.after", { n: revisions })}` : ""}`}
      </p>
    </form>
  );
}
