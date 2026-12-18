"use client";
import { useState } from "react";
import { useT } from "@/components/Lang";
import type { K } from "@/lib/i18n";

const FAQS: { q: K; a: K }[] = [
  { q: "faq.q1", a: "faq.a1" },
  { q: "faq.q2", a: "faq.a2" },
  { q: "faq.q3", a: "faq.a3" },
  { q: "faq.q4", a: "faq.a4" },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  const t = useT();

  return (
    <div className="space-y-2">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="overflow-hidden rounded-xl border border-[#EBEBEB] bg-white">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-medium text-[#171717] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#FAFAFA]"
              aria-expanded={isOpen}
            >
              <span>{t(item.q)}</span>
              <span
                className="pv-chevron ml-4 text-base leading-none text-neutral-500"
                style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
              >
                +
              </span>
            </button>
            <div
              className="accordion-panel grid"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 text-sm leading-relaxed text-neutral-600">{t(item.a)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
