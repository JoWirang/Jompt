import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasSitePreview, isSharedName, prerenderSlugs, relatedCards, store, typeSlug } from "@/lib/store";
import PromptCard from "@/components/PromptCard";
import ListLink from "@/components/ListLink";
import CopyButton from "@/components/CopyButton";
import { Num, Opt, Tx } from "@/components/Lang";
import TemplatePreview from "@/components/TemplatePreview";
import OriginalSitePreview from "@/components/OriginalSitePreview";
import originalStatus from "@/data/original-status.json";
import { prdEnabled, specSoon } from "@/lib/prd/config";
import { jsonLdText } from "@/lib/json-ld";
import { shortName, templateSeo } from "@/lib/template-seo";

// Gallery pages are not the real site, so they cannot be shown as "Original site".
const GALLERY_HOSTS = ["awwwards.com", "godly.website", "land-book.com", "lapa.ninja", "siteinspire.com", "onepagelove.com", "cssdesignawards.com", "mobbin.com"];
function realSiteUrl(url: string): string | null {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (!/^https?:$/.test(new URL(url).protocol)) return null;
    return GALLERY_HOSTS.some((g) => host === g || host.endsWith("." + g)) ? null : url;
  } catch {
    return null;
  }
}

// True for a link to one page on a gallery (awwwards.com/sites/<name>), false for its home page.
function galleryPageUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return /^https?:$/.test(u.protocol) && u.pathname.replace(/\/+$/, "").length > 0;
  } catch {
    return false;
  }
}

export async function generateStaticParams() {
  return (await prerenderSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = await store.getBySlug(slug);
  if (!r) return { title: "Template not found — Jompt", robots: { index: false } };
  const { title, description } = templateSeo(r, await isSharedName(shortName(r.title)));
  const url = `/templates/${r.slug}`;
  // Screenshot of the template when we have one, else the site-wide card.
  const images = [{ url: (await store.screenshotOf(r.slug)) ?? "/opengraph-image.png" }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Jompt", type: "article", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

export default async function TemplateDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const record = await store.getBySlug(slug);
  if (!record) notFound();
  const sameCategory = await relatedCards(slug);

  // The generated site loads in the iframe from /api/site-preview, so its
  // HTML is not inlined into this page.
  const siteSrc =
    record.slug !== "adcker" && (await hasSitePreview(record.slug))
      ? `/api/site-preview/${encodeURIComponent(record.gallery)}/${encodeURIComponent(record.slug)}?embed=1`
      : null;
  // The preview does not use the prompt text; keep it out of its props.
  const previewRecord = { ...record, prompt: "" };
  const seo = templateSeo(record, await isSharedName(shortName(record.title)));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: seo.heading,
        url: `https://jompt.my.id/templates/${record.slug}`,
        description: seo.description,
        genre: record.siteType ?? record.category,
        isAccessibleForFree: true,
        isPartOf: { "@id": "https://jompt.my.id/#website" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Jompt", item: "https://jompt.my.id/" },
          { "@type": "ListItem", position: 2, name: "Templates", item: "https://jompt.my.id/templates" },
          ...(record.siteType
            ? [{ "@type": "ListItem", position: 3, name: record.siteType, item: `https://jompt.my.id/templates/type/${typeSlug(record.siteType)}` }]
            : []),
          { "@type": "ListItem", position: record.siteType ? 4 : 3, name: record.title },
        ],
      },
    ],
  };
  // Templates without a generated (rebuilt) preview show the real site, labelled "Original site".
  const isGenerated = record.slug === "adcker" || record.rebuiltRank != null;
  const realUrl = realSiteUrl(record.sourceUrl);
  const originalUrl = isGenerated ? null : realUrl;
  const originalInfo = (originalStatus as Record<string, { shot: boolean; embed: boolean }>)[record.slug];
  const shot = await store.screenshotOf(record.slug);
  // Source is a gallery page (e.g. awwwards.com/sites/<name>), not a real site: show its screenshot once there is one.
  // A page on the gallery itself (not just its home page) can still be opened, with or without a screenshot.
  const galleryPage = !isGenerated && !realUrl && galleryPageUrl(record.sourceUrl);
  // Rebuilt templates open on the real site (or the gallery screen) when it can be shown; the rebuild is on the switch.
  const originalForRebuilt = !isGenerated
    ? null
    : realUrl
      ? { url: realUrl, shot, embed: originalInfo ? Boolean(originalInfo.embed) : null }
      : shot && galleryPageUrl(record.sourceUrl)
        ? { url: record.sourceUrl, shot, embed: false, source: "gallery" as const, sourceName: record.sourceGallery }
        : null;

  return (
    <div className="mx-auto max-w-[1264px] 2xl:max-w-[1480px] px-4 py-10 md:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }} />
      <nav className="text-xs leading-5 text-neutral-500 [&_a]:inline-block [&_a]:py-1">
        <ListLink ns="home" href="/" className="hover:text-[#171717]">
          <Tx k="d.home" />
        </ListLink>{" "}
        /{" "}
        <ListLink ns="templates" href="/templates" className="hover:text-[#171717]">
          <Tx k="nav.templates" />
        </ListLink>{" "}
        /{" "}
        <Link
          href={record.siteType ? `/templates?type=${encodeURIComponent(record.siteType)}` : `/templates?category=${encodeURIComponent(record.category)}`}
          className="hover:text-[#171717]"
          prefetch={false}
        >
          {record.siteType ? <Opt group="type" value={record.siteType} /> : record.category}
        </Link>{" "}
        / {record.title}
      </nav>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
        <div>
          <h1 className="text-2xl leading-[32px] font-bold text-[#171717] md:text-[32px] md:leading-[40px]">
            {record.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1 text-xs text-[#171717]">
              {record.sourceGallery}
            </span>
            <span className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1 text-xs text-[#171717]">
              {record.siteType ? <Opt group="type" value={record.siteType} /> : record.category}
            </span>
            <span className="rounded-full bg-[#171717] px-3 py-1 text-xs font-medium text-white">
              <Opt group="style" value={record.style} />
            </span>
            {isGenerated && (
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                <Tx k="tag.live" />
              </span>
            )}
          </div>
          {record.sanitised === false && (
            <p className="mt-3 max-w-xl rounded-lg border border-[#EBEBEB] bg-white px-3 py-2 text-xs leading-relaxed text-neutral-600">
              <Tx k="d.fidelity" />
            </p>
          )}
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:items-end">
          {/* The cat points here when nothing is happening (components/cat3d). */}
          <div className="flex w-full items-center gap-2 sm:w-auto" data-cat-idea="cat3d.copy">
            {prdEnabled() && (
              <Link
                href={`/prd/new?template=${encodeURIComponent(record.slug)}`}
                rel="nofollow"
                // Its page is drawn on request and sends a signed-out visitor on to /login: load it on click only.
                prefetch={false}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-[#EBEBEB] bg-white px-4 py-2 text-sm font-medium text-[#171717] transition-colors duration-150 hover:border-[hsl(0,0%,79%)] sm:flex-none"
              >
                <Tx k="d.makeSpecShort" />
                {specSoon() && (
                  <span className="ml-2 rounded-full bg-[#171717] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white">
                    <Tx k="d.specSoonTag" />
                  </span>
                )}
              </Link>
            )}
            <CopyButton targetId="full-prompt" label="copy.full" trackSlug={record.slug} className="min-h-11 flex-1 sm:flex-none" />
          </div>
          <span className="text-xs text-neutral-500">
            <Tx k="card.free" />
          </span>
        </div>
      </div>

      <div className="fade-in-soft mt-8">
        {originalUrl ? (
          <OriginalSitePreview
            slug={record.slug}
            url={originalUrl}
            title={record.title}
            shot={shot}
            embed={originalInfo ? Boolean(originalInfo.embed) : null}
          />
        ) : galleryPage ? (
          <OriginalSitePreview
            slug={record.slug}
            url={record.sourceUrl}
            title={record.title}
            shot={shot}
            embed={false}
            source="gallery"
            sourceName={record.sourceGallery}
          />
        ) : isGenerated ? (
          <TemplatePreview
            record={previewRecord}
            siteSrc={siteSrc}
            liveUrl={siteSrc ? `/api/site-preview/${encodeURIComponent(record.gallery)}/${encodeURIComponent(record.slug)}` : null}
            original={originalForRebuilt}
          />
        ) : (
          <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-xl border border-[#EBEBEB] bg-[#F4F4F5] px-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">
              {record.siteType ? <Opt group="type" value={record.siteType} /> : record.category}
            </span>
            <p className="text-base font-medium text-neutral-700">
              <Tx k="card.soon" />
            </p>
            <p className="max-w-md text-sm text-neutral-500">
              <Tx k="d.soonP" />
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-lg font-semibold text-[#171717]">
            <Tx k="d.aboutH" />
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            <Tx
              k="d.aboutP"
              vars={{
                category: record.category.toLowerCase(),
                gallery: record.sourceGallery,
                link: (
                  <a href={record.sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    {record.sourceGallery}
                  </a>
                ),
              }}
            />
          </p>
          <h3 className="mt-6 text-sm font-semibold text-[#171717]">
            <Tx k="d.fullH" vars={{ n: <Num value={record.prompt.split(/\s+/).length} /> }} />
          </h3>
          <p className="mt-1 text-xs text-neutral-500">
            <Tx k="d.fullP" />
          </p>
          <pre id="full-prompt" className="mt-2 max-h-[420px] overflow-auto overscroll-contain whitespace-pre-wrap break-words rounded-xl border border-[#EBEBEB] bg-white p-4 font-mono text-xs leading-relaxed text-[#171717] sm:max-h-[600px]">
            {record.prompt}
          </pre>
          <div className="mt-3">
            <CopyButton targetId="full-prompt" label="copy.full" trackSlug={record.slug} className="w-full sm:w-auto" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {record.tags.map((t) => (
              <span key={t} className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1 text-xs text-[#171717]">
                {t}
              </span>
            ))}
            <span className="rounded-full border border-[#EBEBEB] bg-white px-3 py-1 text-xs text-[#171717]">
              <Opt group="style" value={record.style} />
            </span>
          </div>
        </div>
        <div>
          <div className="rounded-xl border border-[#EBEBEB] bg-white p-4">
            <h3 className="text-sm font-semibold text-[#171717]">
              <Tx k="d.share" />
            </h3>
            <div className="mt-3 flex gap-2">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(record.title + " — Jompt")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg border border-[#EBEBEB] px-4 py-2 text-sm transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:border-[hsl(0,0%,79%)] coarse:min-h-11"
              >
                X
              </a>
              <CopyButton text={`https://jompt.my.id/templates/${record.slug}`} label="copy.link" />
            </div>
            <p className="mt-4 text-xs text-neutral-500">
              <Tx k="d.updated" vars={{ date: record.updatedAt }} />
            </p>
          </div>
        </div>
      </div>

      {sameCategory.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 w-fit text-xl font-semibold text-[#171717]" data-cat-idea="cat3d.similar">
            <Tx k="d.more" />
          </h2>
          <div className="fade-in-soft grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sameCategory.map((r) => (
              <PromptCard key={r.id} record={r} />
            ))}
          </div>
          {record.siteType && (
            <p className="mt-6 text-sm">
              <Link
                href={`/templates/type/${typeSlug(record.siteType)}`}
                prefetch={false}
                className="inline-block py-1.5 font-medium text-[#171717] underline underline-offset-4 coarse:py-2.5"
              >
                <Tx k="browse.all" vars={{ type: <Opt group="type" value={record.siteType} /> }} />
              </Link>
            </p>
          )}
        </section>
      )}
    </div>
  );
}
