"use client";
import { useState } from "react";
import { useT } from "@/components/Lang";
import { copyText } from "@/lib/clipboard";
import { buildSteps } from "@/lib/prd/steps";

// The Build prompt cut into one message per page, for builders that do better with small requests.
export default function BuildSteps({ markdown }: { markdown: string }) {
  const t = useT();
  const [copied, setCopied] = useState<number | null>(null);
  const steps = buildSteps(markdown);
  if (steps.length < 3) return null; // a base step and a single page is just the whole prompt
  return (
    <details className="mt-6 rounded-xl border border-[#EBEBEB] bg-white p-4 sm:p-5">
      <summary className="min-h-9 cursor-pointer text-base font-semibold text-[#171717] coarse:min-h-10">{t("r.steps")}</summary>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t("r.stepsHint")}</p>
      <ol className="mt-3 flex flex-col gap-2">
        {steps.map((s, i) => (
          <li key={i} className="flex items-center justify-between gap-3 rounded-lg border border-[#EBEBEB] px-3 py-2">
            <span className="min-w-0 break-words text-sm text-[#171717]">
              {i + 1}. {s.page ?? t("r.stepBase")}
            </span>
            <button
              type="button"
              onClick={async () => {
                if (!(await copyText(s.text))) return;
                setCopied(i);
                setTimeout(() => setCopied(null), 1500);
              }}
              className="min-h-9 shrink-0 rounded-md border border-[#EBEBEB] bg-white px-3 py-1 text-xs font-medium text-[#171717] hover:border-[hsl(0,0%,79%)] coarse:min-h-10"
            >
              {copied === i ? t("r.copied") : t("r.copyBlock")}
            </button>
          </li>
        ))}
      </ol>
    </details>
  );
}
