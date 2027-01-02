"use client";
import { useState } from "react";
import { useT } from "@/components/Lang";
import { copyText } from "@/lib/clipboard";
import { trackCopy } from "@/lib/track";
import type { K } from "@/lib/i18n";

// Copies `text`, or the text content of the element with id `targetId`.
// Pass targetId for long text that is already on the page (the full prompt),
// so it is not sent to the browser a second time inside the button's props.
export default function CopyButton({
  text,
  targetId,
  label = "copy.prompt",
  className = "",
  trackSlug,
}: {
  text?: string;
  targetId?: string;
  label?: K; // dictionary key of the button text
  className?: string;
  trackSlug?: string; // set on prompt buttons: counts the copy in the home page total
}) {
  const [done, setDone] = useState(false);
  const t = useT();
  return (
    <button
      type="button"
      onClick={async () => {
        const value = text ?? (targetId ? document.getElementById(targetId)?.textContent : null) ?? "";
        if (await copyText(value)) {
          if (trackSlug) trackCopy(`tpl:${trackSlug}`);
          window.dispatchEvent(new Event("jompt:copied"));
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        }
      }}
      className={`inline-flex min-h-10 items-center justify-center rounded-lg bg-[#171717] px-4 py-2 text-sm font-medium text-white transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-85 coarse:min-h-11 ${className}`}
    >
      {done ? t("copy.done") : t(label)}
    </button>
  );
}
