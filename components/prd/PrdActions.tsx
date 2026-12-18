"use client";
import { useState } from "react";
import { useT } from "@/components/Lang";
import { copyText } from "@/lib/clipboard";
import { trackCopy } from "@/lib/track";

// Copy the whole PRD or only the build prompt (the first fenced block under "## Build prompt").
export default function PrdActions({ id, markdown }: { id: string; markdown: string }) {
  const t = useT();
  const [copied, setCopied] = useState<string | null>(null);
  const prompt = (() => {
    const at = markdown.search(/^##\s+Build prompt/im);
    const m = (at >= 0 ? markdown.slice(at) : "").match(/```[a-z]*\n([\s\S]*?)```/);
    return m ? m[1].trim() : null;
  })();
  const copy = async (label: string, text: string) => {
    if (!(await copyText(text))) return;
    if (label === "prompt") trackCopy(`spec:${id}`); // only the build prompt counts as a prompt copy
    setCopied(label);
    setTimeout(() => setCopied(null), 1500);
  };
  const btn =
    "inline-flex min-h-11 items-center justify-center rounded-lg border border-[#EBEBEB] bg-white px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:border-[hsl(0,0%,79%)]";
  return (
    <div className="flex w-full flex-wrap gap-2 sm:w-auto">
      {prompt && (
        <button onClick={() => copy("prompt", prompt)} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#171717] px-4 py-2 text-sm font-medium text-white hover:opacity-85">
          {copied === "prompt" ? t("r.copied") : t("r.copyBuild")}
        </button>
      )}
      <button onClick={() => copy("all", markdown)} className={btn}>
        {copied === "all" ? t("r.copied") : t("r.copyPrd")}
      </button>
      <a href={`/api/prd/${id}/download`} className={btn}>
        {t("r.download")}
      </a>
    </div>
  );
}
