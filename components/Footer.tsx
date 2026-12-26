"use client";
import Link from "next/link";
import JomptMark from "@/components/JomptMark";
import { useT } from "@/components/Lang";
import type { K } from "@/lib/i18n";

const cols: { title: K; links: { label: K | "GitHub"; href: string; external?: boolean }[] }[] = [
  {
    title: "foot.product",
    links: [
      { label: "nav.templates", href: "/templates" },
      { label: "nav.faq", href: "/#faq" },
      { label: "foot.pricing", href: "/pricing" },
    ],
  },
  {
    title: "foot.company",
    links: [
      { label: "foot.about", href: "/" },
      { label: "GitHub", href: "https://github.com/JoWirang/Jompt", external: true },
      { label: "foot.contact", href: "/contact" },
    ],
  },
  {
    title: "foot.legal",
    links: [
      { label: "foot.terms", href: "/terms" },
      { label: "foot.refund", href: "/refund" },
      { label: "foot.privacy", href: "/privacy" },
    ],
  },
];

export default function Footer() {
  const t = useT();
  const text = (l: K | "GitHub") => (l === "GitHub" ? l : t(l));
  return (
    <footer className="border-t border-[#EBEBEB] bg-white">
      <div className="mx-auto grid max-w-[1264px] 2xl:max-w-[1480px] grid-cols-2 gap-8 px-4 py-12 md:grid-cols-[1fr_auto_auto_auto] md:gap-16 md:px-6">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label={t("nav.home")} className="-mx-1 inline-flex px-1 py-1">
            <JomptMark height={32} />
          </Link>
          <p className="mt-3 max-w-xs text-sm text-neutral-500">{t("foot.tagline")}</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-3 text-sm font-semibold text-[#171717]">{t(c.title)}</h3>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a
                      className="inline-block py-1.5 text-sm text-neutral-500 transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:text-[#171717] coarse:py-2.5"
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {text(l.label)}
                    </a>
                  ) : (
                    <Link
                      prefetch={false}
                      className="inline-block py-1.5 text-sm text-neutral-500 transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:text-[#171717] coarse:py-2.5"
                      href={l.href}
                    >
                      {text(l.label)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[#EBEBEB]">
        <div className="mx-auto flex max-w-[1264px] 2xl:max-w-[1480px] flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p className="text-xs text-neutral-500">{t("foot.copy")}</p>
          <p className="text-xs text-neutral-500">{t("foot.oss")}</p>
        </div>
      </div>
    </footer>
  );
}
