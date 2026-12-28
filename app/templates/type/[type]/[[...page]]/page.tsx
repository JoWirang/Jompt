import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrowseByType from "@/components/BrowseByType";
import PromptCard from "@/components/PromptCard";
import { Opt, Tx } from "@/components/Lang";
import { browseTypes, TYPE_PAGE_SIZE } from "@/lib/store";
import { jsonLdText } from "@/lib/json-ld";

// All built at deploy time; any other address is a 404.
export const dynamicParams = false;

type Params = { type: string; page?: string[] };

const pagesOf = (count: number) => Math.ceil(count / TYPE_PAGE_SIZE);
const hrefOf = (slug: string, n: number) => `/templates/type/${slug}${n > 1 ? `/${n}` : ""}`;

export async function generateStaticParams(): Promise<Params[]> {
  return (await browseTypes()).flatMap((t) =>
    Array.from({ length: pagesOf(t.cards.length) }, (_, i) => ({ type: t.slug, page: i ? [String(i + 1)] : [] })),
  );
}

async function find({ type, page }: Params) {
  const found = (await browseTypes()).find((t) => t.slug === type);
  const n = page?.length ? Number(page[0]) : 1;
  if (!found || (page && page.length > 1) || !Number.isInteger(n) || n < 1 || n > pagesOf(found.cards.length)) return null;
  return { ...found, n, pages: pagesOf(found.cards.length) };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const t = await find(await params);
  if (!t) return { title: "Not found — Jompt", robots: { index: false } };
  const suffix = t.n > 1 ? `, page ${t.n}` : "";
  const title = `${t.type} website prompts${suffix} | Jompt`;
  const description = `${t.cards.length} free prompts that recreate ${t.type} websites 1:1. See each site, copy its prompt and build it with your AI coding tool${suffix}.`;
  const url = hrefOf(t.slug, t.n);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Jompt", type: "website" },
  };
}

export default async function TypePage({ params }: { params: Promise<Params> }) {
  const t = await find(await params);
  if (!t) notFound();
  const cards = t.cards.slice((t.n - 1) * TYPE_PAGE_SIZE, t.n * TYPE_PAGE_SIZE);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Jompt", item: "https://jompt.my.id/" },
      { "@type": "ListItem", position: 2, name: "Templates", item: "https://jompt.my.id/templates" },
      { "@type": "ListItem", position: 3, name: t.type, item: `https://jompt.my.id${hrefOf(t.slug, 1)}` },
    ],
  };
  return (
    <>
      <div className="mx-auto max-w-[1264px] 2xl:max-w-[1480px] px-4 py-10 md:px-6">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
        <nav className="text-xs leading-5 text-neutral-500 [&_a]:inline-block [&_a]:py-1">
          <Link href="/" prefetch={false} className="hover:text-[#171717]">
            <Tx k="d.home" />
          </Link>{" "}
          /{" "}
          <Link href="/templates" prefetch={false} className="hover:text-[#171717]">
            <Tx k="nav.templates" />
          </Link>{" "}
          / <Opt group="type" value={t.type} />
        </nav>
        <h1 className="mt-6 text-2xl leading-[32px] font-bold text-[#171717] md:text-[32px] md:leading-[40px]">
          <Tx k="browse.heading" vars={{ type: <Opt group="type" value={t.type} /> }} />
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          <Tx k="browse.intro" vars={{ n: t.cards.length }} />
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {cards.map((c) => (
            <PromptCard key={c.id} record={c} />
          ))}
        </div>
        {t.pages > 1 && (
          <nav className="mt-10 flex flex-wrap justify-center gap-2">
            {Array.from({ length: t.pages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={hrefOf(t.slug, n)}
                prefetch={false}
                aria-current={n === t.n ? "page" : undefined}
                className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-[#EBEBEB] bg-white px-2 text-sm text-[#171717] hover:border-[hsl(0,0%,79%)] aria-[current=page]:border-[#171717] aria-[current=page]:bg-[#171717] aria-[current=page]:text-white coarse:min-h-11 coarse:min-w-11"
              >
                {n}
              </Link>
            ))}
          </nav>
        )}
      </div>
      <BrowseByType current={t.slug} />
    </>
  );
}
