"use client";
import { useState } from "react";
import SpecDocument from "@/components/prd/SpecDocument";
import { useT } from "@/components/Lang";

// The sample Spec on the "Coming soon" page, folded to about one screen so phones do not have to
// scroll through a very long page. "Show the whole sample" (or a tap on a section chip) opens it.
export default function SampleSpec({ markdown }: { markdown: string }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onClickCapture={(e) => {
        // A section chip jumps to a heading that may be folded away: open first, then jump.
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a || open) return;
        e.preventDefault();
        const id = a.getAttribute("href")!.slice(1);
        setOpen(true);
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
      }}
    >
      {/* "relative" so the screen-reader-only table headers (position: absolute) are clipped with the rest */}
      <div className={open ? "" : "relative max-h-[36rem] overflow-hidden"}>
        <SpecDocument markdown={markdown} />
      </div>
      {!open && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#fafafa] via-[#fafafa]/90 to-transparent" aria-hidden="true" />}
      <div className={open ? "mt-4 text-center" : "absolute inset-x-0 bottom-4 text-center"}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-11 items-center rounded-lg border border-[#EBEBEB] bg-white px-4 py-2.5 text-sm font-medium text-[#171717] shadow-sm transition-colors hover:border-[hsl(0,0%,79%)]"
        >
          {t(open ? "s.collapse" : "s.expand")}
        </button>
      </div>
    </div>
  );
}
