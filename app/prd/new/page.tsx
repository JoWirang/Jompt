import Link from "next/link";
import { notFound } from "next/navigation";
import { store } from "@/lib/store";
import { buyOpen, maxRevisions, paidEngine, prdEnabled, specLive } from "@/lib/prd/config";
import { getBalance } from "@/lib/prd/accounts";
import { currentUser } from "@/lib/session";
import { DESCRIPTION_MAX } from "@/lib/prd/types";
import PrdForm from "@/components/prd/PrdForm";
import SpecPreview from "@/components/prd/SpecPreview";
import { Tx } from "@/components/Lang";

export const dynamic = "force-dynamic";

export default async function NewPrdPage({ searchParams }: { searchParams: Promise<{ template?: string; idea?: string }> }) {
  if (!prdEnabled()) notFound();
  const { template, idea } = await searchParams;
  // "Coming soon": no form, no sign-in, no tokens. Only the sample Spec (see specLive in lib/prd/config.ts).
  if (!specLive()) {
    const found = template ? await store.getBySlug(template) : null;
    return <SpecPreview template={found ? { slug: found.slug, title: found.title } : null} />;
  }
  // The home page search box passes the visitor's idea along; it only fills in the first field.
  const ideaText = idea ? idea.slice(0, DESCRIPTION_MAX) : "";
  const record = template ? await store.getBySlug(template) : null;
  if (!record) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="text-2xl font-bold text-[#171717]">
          <Tx k="n.pickH" />
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          <Tx k="n.pickP" />
        </p>
        <Link href="/templates" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-[#171717] px-4 py-2.5 text-sm font-medium text-white">
          <Tx k="n.browse" />
        </Link>
      </div>
    );
  }

  const user = await currentUser();
  const here = `/prd/new?template=${encodeURIComponent(record.slug)}${ideaText ? `&idea=${encodeURIComponent(ideaText)}` : ""}`;
  const balance = user ? await getBalance(user) : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <nav className="text-xs text-neutral-500">
        <Link href={`/templates/${record.slug}`} className="inline-flex min-h-9 items-center hover:text-[#171717]">
          ← {record.title}
        </Link>
      </nav>
      <h1 className="mt-4 text-2xl font-bold text-[#171717] md:text-[32px] md:leading-[40px]">
        <Tx k="n.h1" />
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
        <Tx k="n.intro" vars={{ title: <b>{record.title}</b> }} />
      </p>

      <div className="mt-8 rounded-xl border border-[#EBEBEB] bg-white p-5 md:p-8">
        {!user ? (
          <div className="text-center">
            <p className="text-sm text-neutral-600">
              <Tx k="n.signInP" />
            </p>
            <Link
              href={`/login?next=${encodeURIComponent(here)}`}
              className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#171717] px-4 py-2.5 text-sm font-medium text-white"
            >
              <Tx k="nav.signIn" />
            </Link>
          </div>
        ) : balance && balance.total < 1 ? (
          <div className="text-center">
            <p className="text-sm text-neutral-600">
              <Tx k="n.noTokens" />
            </p>
            <Link href="/account#buy" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#171717] px-4 py-2.5 text-sm font-medium text-white">
              <Tx k={buyOpen() ? "n.getMore" : "n.getFree"} />
            </Link>
          </div>
        ) : (
          <PrdForm templateSlug={record.slug} tokens={balance?.total ?? 0} siteType={record.siteType ?? null} initialDescription={ideaText} revisions={paidEngine() === "ai" ? maxRevisions() : 0} />
        )}
      </div>
    </div>
  );
}
