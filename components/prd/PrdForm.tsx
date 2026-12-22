"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLang, useOpt, useT } from "@/components/Lang";
import type { OptGroup } from "@/lib/i18n";
import { buyOpen } from "@/lib/prd/config";
import { PRD_FEATURES, PRD_PAGE_OPTIONS } from "@/lib/prd/types";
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
import { GRADE_LABEL, NEEDS, crossNeeds, labelOf, needStates, readiness, reconcile, type Grade, type NeedState } from "@/lib/prd/subject";

const input =
  "min-h-11 w-full rounded-lg border border-[#EBEBEB] bg-white px-3 py-2.5 text-sm text-[#171717] outline-none focus:border-[#171717]";
const chipBase = "min-h-9 rounded-full border px-3.5 py-1.5 text-[13px] transition-colors coarse:min-h-10";
const chipOn = "border-[#171717] bg-[#171717] text-white";
const chipOff = "border-[#EBEBEB] bg-white text-[#171717] hover:border-[hsl(0,0%,79%)]";
const primaryBtn =
  "min-h-11 rounded-lg bg-[#171717] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-85 disabled:opacity-50";
const ghostBtn =
  "min-h-11 rounded-lg border border-[#EBEBEB] bg-white px-4 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:border-[hsl(0,0%,79%)]";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="block">
      <span className="text-sm font-medium text-[#171717]">{label}</span>
      {hint && <span className="ml-2 text-xs text-neutral-500">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function Chips({
  options,
  group,
  value,
  onChange,
  suggested = [],
  suggestedLabel,
}: {
  options: readonly string[];
  group: OptGroup;
  value: string[];
  onChange: (v: string[]) => void;
  suggested?: string[];
  suggestedLabel: string;
}) {
  const opt = useOpt();
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o);
        const hint = suggested.includes(o);
        return (
          <button
            type="button"
            key={o}
            aria-pressed={on}
            title={hint ? suggestedLabel : undefined}
            onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
            className={`${chipBase} ${on ? chipOn : chipOff}`}
          >
            {hint && <span aria-hidden="true">✦ </span>}
            {opt(group, o)}
          </button>
        );
      })}
    </div>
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
  pages: string[];
  features: string[];
  touchedPages: boolean;
  touchedFeatures: boolean;
  language: string | null;
  step: number;
}

export default function PrdForm({
  templateSlug,
  tokens,
  siteType = null,
  initialDescription = "",
}: {
  templateSlug: string;
  tokens: number;
  siteType?: string | null;
  initialDescription?: string;
}) {
  const router = useRouter();
  const t = useT();
  const { lang: uiLang } = useLang();
  const L = (l: readonly [string, string]) => pick(l, uiLang as SpecLang);
  const storeKey = `jompt-spec-draft:${templateSlug}`;
  const topRef = useRef<HTMLDivElement>(null);

  const [f, setF] = useState<Fields>({ ...EMPTY, description: initialDescription });
  const [pages, setPages] = useState<string[]>(["Home", "About", "Contact"]);
  const [features, setFeatures] = useState<string[]>(["Contact form"]);
  const [facts, setFacts] = useState<Record<string, string>>({});
  const [touchedPages, setTouchedPages] = useState(false);
  const [touchedFeatures, setTouchedFeatures] = useState(false);
  const [languageChoice, setLanguageChoice] = useState<string | null>(null); // null = decide from the description
  const [step, setStep] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false); // the Spec is taking longer than usual
  const [error, setError] = useState<{ text: string; needTokens?: boolean } | null>(null);
  const restored = useRef(false);
  const arrivedAt = useRef(0); // when the visitor last moved to another step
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
      setPages(d.pages);
      setFeatures(d.features);
      setTouchedPages(d.touchedPages);
      setTouchedFeatures(d.touchedFeatures);
      setLanguageChoice(d.language);
      setStep(Math.min(2, Math.max(0, d.step)));
    } catch {
      // a broken or blocked draft is simply ignored
    }
  }, [initialDescription, storeKey]);
  useEffect(() => {
    if (!restored.current) return;
    try {
      const d: Draft = { f, facts, pages, features, touchedPages, touchedFeatures, language: languageChoice, step };
      sessionStorage.setItem(storeKey, JSON.stringify(d));
    } catch {
      // storage can be blocked
    }
  }, [f, facts, pages, features, touchedPages, touchedFeatures, languageChoice, step, storeKey]);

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

  // The facts this kind of site needs, how well the answers cover them, and which choices do not fit.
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
  const plan = useMemo(() => reconcile({ ...subjectIn, pages, features }, kindId, secId), [subjectIn, pages, features, kindId, secId]);
  const cross = useMemo(() => crossNeeds(subjectIn, kindId, secId), [subjectIn, kindId, secId]);
  const dropped = plan.adjustments.filter((a) => a.kind !== "add");
  const opt = useOpt();
  const nextGain = ready.missing[0];
  const meterNext = nextGain
    ? t("f.meterNext", { what: L(labelOf(kindId, nextGain.need)).toLowerCase(), n: nextGain.gain })
    : f.description.trim().split(/\s+/).length < 25
      ? t("f.meterMoreDesc")
      : t("f.meterFull");

  // Until the visitor edits pages or features themselves, keep them in step with the suggestion.
  useEffect(() => {
    if (!known) return;
    if (!touchedPages) setPages(sug.pages);
    if (!touchedFeatures) setFeatures(sug.features);
  }, [sug.archetype.id, known, touchedPages, touchedFeatures, sug.pages, sug.features]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const setVal = (k: keyof Fields, v: string) => setF((cur) => ({ ...cur, [k]: v }));

  const nameOk = f.businessName.trim().length > 0;
  const descOk = f.description.trim().length >= 10;
  const step1Ok = nameOk && descOk;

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
    setPages(p.pages);
    setFeatures(p.features);
    setTouchedPages(true);
    setTouchedFeatures(true);
    setShowErrors(false);
  }

  function go(n: number) {
    arrivedAt.current = Date.now();
    setStep(n);
    setError(null);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function next() {
    if (step === 0 && !step1Ok) {
      setShowErrors(true);
      return;
    }
    go(Math.min(2, step + 1));
  }

  async function generate(viaStepButton = false) {
    if (!step1Ok) {
      setShowErrors(true);
      go(0);
      return;
    }
    // Generating spends a token, so a double click on "Next" must not carry on into it: the click
    // that moved the visitor to the last step, and any right after it, never starts a Spec.
    if (viaStepButton && Date.now() - arrivedAt.current < 900) return;
    setBusy(true);
    setSlow(false);
    setError(null);
    emitSpecEvent({ state: "start", template: templateSlug });
    // The server stops by itself after about 200 s; this is the safety net if it does not answer.
    const stop = new AbortController();
    const giveUp = setTimeout(() => stop.abort(), 230_000);
    const slowTimer = setTimeout(() => setSlow(true), 60_000);
    try {
      const res = await fetch("/api/prd/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, language, templateSlug, pages, features, facts: factsClean }),
        signal: stop.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError({ text: data.error ?? t("f.errGeneric"), needTokens: data.needTokens });
        setBusy(false);
        // 4xx answers came before any token was taken; 5xx means an attempt that was refunded.
        emitSpecEvent({ state: "failed", template: templateSlug, charged: res.status >= 500, onPage: onPage.current });
        return;
      }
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
      setBusy(false);
      emitSpecEvent({ state: "failed", template: templateSlug, charged: true, onPage: onPage.current });
    } finally {
      clearTimeout(giveUp);
      clearTimeout(slowTimer);
      setSlow(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (step < 2) next();
    else void generate(true);
  }

  // Enter inside a text box on the last step must not spend a token; only the button does.
  function onKeyDown(e: React.KeyboardEvent<HTMLFormElement>) {
    if (e.key === "Enter" && step === 2 && (e.target as HTMLElement).tagName === "INPUT") e.preventDefault();
  }

  const toneList = f.tone ? f.tone.split(",").map((x) => x.trim()).filter(Boolean) : [];
  const toggleTone = (v: string) => {
    const on = toneList.includes(v);
    const nextList = on ? toneList.filter((x) => x !== v) : [...toneList, v].slice(-3);
    setVal("tone", nextList.join(", "));
  };

  const steps = [t("f.step1"), t("f.step2"), t("f.step3")];
  const canGenerate = !busy && tokens >= 1;

  return (
    <form onSubmit={onSubmit} onKeyDown={onKeyDown} className="space-y-6" noValidate>
      <div ref={topRef} className="scroll-mt-24">
        <ol className="flex items-center gap-2 text-xs" aria-label={t("f.stepOf", { n: step + 1 })}>
          {steps.map((label, i) => (
            <li key={label} className={`flex min-w-0 items-center gap-2 ${i === step ? "flex-[3]" : "flex-1"} sm:flex-1`}>
              <button
                type="button"
                disabled={i > 0 && !step1Ok}
                onClick={() => go(i)}
                aria-current={i === step ? "step" : undefined}
                aria-label={`${i + 1}. ${label}`}
                className={`flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                  i === step ? "border-[#171717] bg-[#171717] text-white" : i < step ? "border-[#171717] bg-white text-[#171717]" : "border-[#EBEBEB] bg-white text-neutral-500"
                }`}
              >
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${i === step ? "bg-white text-[#171717]" : i < step ? "bg-[#171717] text-white" : "bg-neutral-100"}`}>
                  {i < step ? "✓" : i + 1}
                </span>
                <span className={`truncate font-medium ${i === step ? "" : "hidden sm:inline"}`}>{label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {step === 0 && (
        <div className="space-y-6">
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
              className={`${input} ${showErrors && !nameOk ? "border-red-400" : ""}`}
              maxLength={120}
              value={f.businessName}
              onChange={set("businessName")}
              placeholder="Kopi Senja"
              aria-invalid={showErrors && !nameOk}
            />
            {showErrors && !nameOk && <p className="mt-1 text-xs text-red-600">{t("f.needName")}</p>}
          </Field>
          <Field label={t("f.what")} hint={t("f.whatHint")}>
            <textarea
              className={`${input} ${showErrors && !descOk ? "border-red-400" : ""}`}
              rows={5}
              maxLength={1500}
              value={f.description}
              onChange={set("description")}
              placeholder={t("f.whatPh")}
              aria-invalid={showErrors && !descOk}
            />
            <div className="mt-1.5 flex flex-wrap items-start justify-between gap-2 text-xs text-neutral-500">
              <span className="max-w-[34rem]">{showErrors && !descOk ? <span className="text-red-600">{t("f.needDesc")}</span> : t("f.tip")}</span>
              <span aria-hidden="true">{t("f.charsLeft", { n: f.description.length })}</span>
            </div>
            {known && (
              <p className="mt-2 rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-700">✦ {t("f.looksLike", { kind: kindShown })}</p>
            )}
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          {known && <p className="rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-700">✦ {t("f.suggestNote", { kind: kindShown })}</p>}
          <Field label={t("f.goal")} hint={t("f.goalHint")}>
            <QuickPicks options={sug.goals.map(L)} value={f.goal} onPick={(v) => setVal("goal", v)} />
            <input className={input} maxLength={400} value={f.goal} onChange={set("goal")} placeholder={known ? L(sug.goals[0]) : t("f.goalPh")} />
          </Field>
          <Field label={t("f.who")} hint={t("f.whoHint")}>
            <QuickPicks options={sug.audiences.map(L)} value={f.audience} onPick={(v) => setVal("audience", v)} />
            <input className={input} maxLength={600} value={f.audience} onChange={set("audience")} placeholder={known ? L(sug.audiences[0]) : t("f.whoPh")} />
          </Field>
          <Field label={t("f.pages")}>
            <Chips
              options={PRD_PAGE_OPTIONS}
              group="page"
              value={pages}
              onChange={(v) => {
                setTouchedPages(true);
                setPages(v);
              }}
              suggested={known ? sug.pages : []}
              suggestedLabel={t("f.suggested")}
            />
          </Field>
          <Field label={t("f.features")}>
            <Chips
              options={PRD_FEATURES}
              group="feature"
              value={features}
              onChange={(v) => {
                setTouchedFeatures(true);
                setFeatures(v);
              }}
              suggested={known ? sug.features : []}
              suggestedLabel={t("f.suggested")}
            />
          </Field>
          {dropped.length > 0 && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-900">
              <p>
                {t("f.fitNote", {
                  kind: kindShown,
                  items: dropped.map((a) => opt(a.kind === "page" ? "page" : "feature", a.item)).join(", "),
                })}
              </p>
              <button
                type="button"
                className="mt-1.5 font-medium underline underline-offset-2"
                onClick={() => {
                  setTouchedPages(true);
                  setTouchedFeatures(true);
                  setPages(plan.pages);
                  setFeatures(plan.features);
                }}
              >
                {t("f.fitApply")}
              </button>
            </div>
          )}
          <div className="space-y-4 rounded-lg border border-[#EBEBEB] p-4">
            <div>
              <p className="text-sm font-medium text-[#171717]">{t("f.detailsTitle")}</p>
              <p className="mt-0.5 text-xs text-neutral-500">{t("f.detailsHint")}</p>
            </div>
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
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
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
                  <button type="button" key={c.id} aria-pressed={on} onClick={() => setVal("colors", c.value)} className={`${chipBase} inline-flex items-center gap-1.5 ${on ? chipOn : chipOff}`}>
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
            <input className={`${input} mt-3`} maxLength={300} value={f.colors} onChange={set("colors")} placeholder={t("f.colorsPh")} />
          </Field>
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
          <details className="rounded-lg border border-[#EBEBEB] px-4 py-3">
            <summary className="cursor-pointer text-sm font-medium text-[#171717]">{t("f.more")}</summary>
            <div className="mt-4 space-y-5">
              <Field label={t("f.content")} hint={t("f.optional")}>
                <textarea className={input} rows={3} maxLength={3000} value={f.content} onChange={set("content")} placeholder={t("f.contentPh")} />
              </Field>
              <Field label={t("f.extra")} hint={t("f.optional")}>
                <textarea className={input} rows={2} maxLength={2000} value={f.extra} onChange={set("extra")} />
              </Field>
            </div>
          </details>
          <Meter score={ready.score} grade={ready.grade} gradeLabel={L(GRADE_LABEL[ready.grade])} title={t("f.meter", { n: ready.score })} next={meterNext} />
          {ready.grade !== "strong" && ready.missing.length > 0 && (
            <button type="button" onClick={() => go(1)} className="text-xs text-neutral-700 underline underline-offset-2 hover:text-[#171717]">
              {t("f.meterBack")}
            </button>
          )}
          <p className="rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-700">
            {t("f.summary", { pages: plan.pages.length || 3, features: plan.features.length, kind: kindShown })}
          </p>
        </div>
      )}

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

      {/* On phones the main buttons stay in view at the bottom of the screen while the long steps scroll. */}
      <div className="sticky bottom-0 z-10 -mx-5 mb-2 flex items-center gap-3 border-t border-[#EBEBEB] bg-white/95 px-5 py-3 backdrop-blur md:static md:mx-0 md:mb-3 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
        {step > 0 && (
          <button type="button" onClick={() => go(step - 1)} disabled={busy} className={ghostBtn}>
            {t("f.back")}
          </button>
        )}
        {step < 2 ? (
          <button key="next" type="submit" className={`${primaryBtn} flex-1 md:flex-none`}>
            {t("f.next")}
          </button>
        ) : (
          <button key="generate" type="submit" disabled={!canGenerate} className={`${primaryBtn} flex-1 md:flex-none`}>
            {busy ? t("f.busy") : t("f.submit")}
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        {step < 2 && step1Ok && (
          <button type="button" onClick={() => void generate()} disabled={!canGenerate} className="min-h-10 text-xs text-neutral-600 underline underline-offset-2 hover:text-[#171717] disabled:opacity-50">
            {busy ? t("f.busy") : t("f.skip")}
          </button>
        )}
        <span className="text-xs text-neutral-500" aria-live="polite">
          {busy ? t(slow ? "f.waitLong" : "f.wait") : t("f.have", { n: tokens, s: tokens === 1 ? "" : "s" })}
        </span>
      </div>
    </form>
  );
}
