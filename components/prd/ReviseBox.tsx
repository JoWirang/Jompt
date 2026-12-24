"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/components/Lang";
import type { K } from "@/lib/i18n";

const MAX = 600;
const CHIPS: K[] = ["r.chip1", "r.chip2", "r.chip3", "r.chip4", "r.chip5"];
// What the server's `code` means, in the visitor's language.
const ERRORS: Record<string, K> = { short: "r.errShort", limit: "r.errLimit", full: "r.errFull", slow: "r.errSlow", failed: "r.errFailed", off: "r.errOff" };

// Asks for a free revision of the Spec on screen and opens the new version when it is ready.
export default function ReviseBox({ id, version, left, max }: { id: string; version: number; left: number; max: number }) {
  const t = useT();
  const router = useRouter();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sending = useRef(false); // a double tap must not spend two revisions

  if (left <= 0) {
    return <p className="mt-6 rounded-xl border border-[#EBEBEB] bg-white p-4 text-sm text-neutral-600">{t("r.reviseNone", { max })}</p>;
  }

  const send = async () => {
    if (sending.current) return;
    if (text.trim().length < 5) {
      setError(t("r.errShort"));
      return;
    }
    sending.current = true;
    setBusy(true);
    setError(null);
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 230_000);
    try {
      const res = await fetch(`/api/prd/${id}/revise`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ instruction: text.trim() }), signal: stop.signal });
      const data = (await res.json().catch(() => ({}))) as { id?: string; code?: string; error?: string };
      if (res.ok && data.id) {
        setText("");
        router.push(`/prd/${data.id}`);
        router.refresh();
        return; // the new page replaces this one
      }
      setError(data.code && ERRORS[data.code] ? t(ERRORS[data.code]) : (data.error ?? t("r.errFailed")));
    } catch {
      setError(stop.signal.aborted ? t("r.errSlow") : t("f.errNet"));
    } finally {
      clearTimeout(timer);
    }
    sending.current = false;
    setBusy(false);
  };

  const add = (chip: string) => setText((now) => `${now.trim()}${now.trim() ? ". " : ""}${chip}`.slice(0, MAX));

  return (
    <section aria-labelledby="revise-title" className="mt-6 rounded-xl border border-[#EBEBEB] bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 id="revise-title" className="text-base font-semibold text-[#171717]">
          {t("r.reviseTitle")}
        </h2>
        <span className="rounded-full border border-[#EBEBEB] px-2.5 py-0.5 text-xs font-medium text-neutral-600">{t("r.reviseLeft", { n: left, max })}</span>
      </div>
      <p className="mt-1 text-sm leading-relaxed text-neutral-600">{t("r.reviseHint")}</p>
      <label htmlFor="revise-text" className="mt-3 block text-sm font-medium text-[#171717]">
        {t("r.reviseLabel")}
      </label>
      <textarea
        id="revise-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={MAX}
        rows={3}
        disabled={busy}
        placeholder={t("r.revisePh")}
        className="mt-1.5 w-full rounded-lg border border-[#EBEBEB] bg-white px-3 py-2.5 text-base leading-relaxed text-[#171717] outline-none focus:border-[#171717] disabled:opacity-60 sm:text-sm"
      />
      <div className="mt-2 flex flex-wrap gap-2">
        {CHIPS.map((k) => (
          <button
            key={k}
            type="button"
            disabled={busy}
            onClick={() => add(t(k))}
            className="min-h-9 rounded-full border border-[#EBEBEB] px-3 py-1 text-xs text-neutral-700 hover:border-[hsl(0,0%,79%)] hover:text-[#171717] disabled:opacity-50 coarse:min-h-10"
          >
            {t(k)}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {error}
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={send}
          disabled={busy}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#171717] px-4 py-2 text-sm font-medium text-white hover:opacity-85 disabled:opacity-60 sm:w-auto"
        >
          {busy ? t("r.reviseBusy") : t("r.reviseBtn")}
        </button>
        <p className="text-xs text-neutral-500" role="status">
          {busy ? t("r.reviseWait") : t("r.reviseFrom", { n: version })}
        </p>
      </div>
    </section>
  );
}
