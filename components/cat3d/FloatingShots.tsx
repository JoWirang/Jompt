"use client";
import type { CSSProperties } from "react";
import Link from "next/link";
import { useOpt, useT } from "@/components/Lang";
import type { PromptCardRecord } from "@/lib/prompts";

// Screenshots of real templates floating around the cat: what the prompts are about, at a glance.
// The cat looks at the one under the pointer.
export default function FloatingShots({ items }: { items: PromptCardRecord[] }) {
  const t = useT();
  const opt = useOpt();
  return (
    <div className="cat3d-shots">
      {items.slice(0, 6).map((r, i) => {
        const type = r.siteType ? opt("type", r.siteType) : r.category;
        return (
          <Link
            key={r.id}
            href={`/templates/${r.slug}`}
            prefetch={false}
            className={`cat3d-shot cat3d-shot-${i + 1}`}
            style={{ "--i": i } as CSSProperties}
            data-cat-look
            data-cat-say={t("cat3d.card", { type })}
            data-cat-idea={t("cat3d.idea", { type })}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={(r.orig ?? r.shot)!} alt={r.title} width={480} height={300} decoding="async" />
            <span>
              {r.sourceGallery} · {type}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
