import type { ReactNode } from "react";
import { T } from "@/components/Lang";
import { SITE } from "@/lib/site";

// Shared layout for the policy pages. The language follows the switch in the
// site header (English by default).
export default function LegalPage({
  title,
  titleEn,
  id,
  en,
}: {
  title: string;
  titleEn: string;
  id: ReactNode;
  en: ReactNode;
}) {
  const prose =
    "mt-3 space-y-3 break-words text-sm leading-relaxed text-neutral-600 [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#171717] [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5";
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12 md:px-6">
      <p className="text-xs text-neutral-500">
        {SITE.name} · {SITE.updated}
      </p>
      <h1 className="mt-2 text-2xl font-bold text-[#171717] md:text-[32px] md:leading-[40px]">
        <T en={titleEn} id={title} />
      </h1>
      <div className={prose}>
        <T en={<div lang="en" className="space-y-3">{en}</div>} id={<div lang="id" className="space-y-3">{id}</div>} />
      </div>
    </div>
  );
}
