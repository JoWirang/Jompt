import Link from "next/link";
import SampleSpec from "@/components/prd/SampleSpec";
import { T, Tx } from "@/components/Lang";
import { SAMPLE_SPEC_MD, SAMPLE_SPEC_MORE } from "@/lib/prd/sample-spec";

// What /prd/new shows while the Spec generator is "coming soon" (see specLive() in
// lib/prd/config.ts): what a Spec is, a shortened sample, and where to go meanwhile.
// It needs no account and touches no database, token or payment.
const STEPS = [
  { t: "s.step1t", d: "s.step1d" },
  { t: "s.step2t", d: "s.step2d" },
  { t: "s.step3t", d: "s.step3d" },
] as const;

export default function SpecPreview({ template }: { template?: { slug: string; title: string } | null }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <nav className="text-xs text-neutral-500">
        {template ? (
          <Link href={`/templates/${template.slug}`} className="inline-flex min-h-9 items-center hover:text-[#171717]">
            ← {template.title}
          </Link>
        ) : (
          <Link href="/templates" className="inline-flex min-h-9 items-center hover:text-[#171717]">
            ← <Tx k="n.browse" />
          </Link>
        )}
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-[#171717] md:text-[32px] md:leading-[40px]">
          <Tx k="s.h1" />
        </h1>
        <span className="rounded-full bg-[#171717] px-3 py-1 text-xs font-medium text-white">
          <Tx k="s.soon" />
        </span>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600">
        <Tx k="s.intro" />
      </p>

      <ol className="mt-8 grid gap-3 sm:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.t} className="rounded-xl border border-[#EBEBEB] bg-white p-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#171717] text-xs font-semibold text-white">{i + 1}</span>
            <p className="mt-3 text-sm font-semibold text-[#171717]">
              <Tx k={s.t} />
            </p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
              <Tx k={s.d} />
            </p>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 text-lg font-semibold text-[#171717]">
        <Tx k="s.sampleH" />
      </h2>
      <p className="mt-1 text-sm text-neutral-600">
        <Tx k="s.sampleP" />
      </p>
      <SampleSpec markdown={SAMPLE_SPEC_MD} />

      <p className="mt-6 text-sm font-medium text-[#171717]">
        <Tx k="s.moreH" />
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {SAMPLE_SPEC_MORE.map((m) => (
          <li key={m.en} className="rounded-full border border-dashed border-[hsl(0,0%,79%)] bg-white px-3.5 py-1.5 text-xs text-neutral-600">
            <T en={m.en} id={m.id} />
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link href="/templates" className="inline-flex min-h-11 items-center rounded-lg bg-[#171717] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-85">
          <Tx k="n.browse" />
        </Link>
        <Link href="/pricing" className="inline-flex min-h-11 items-center rounded-lg border border-[#EBEBEB] bg-white px-4 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:border-[hsl(0,0%,79%)]">
          <Tx k="foot.pricing" />
        </Link>
      </div>
      <p className="mt-6 text-xs text-neutral-500">
        <Tx k="s.have" />{" "}
        <Link href="/login?next=/account" className="inline-flex min-h-9 items-center underline underline-offset-2 hover:text-[#171717]">
          <Tx k="nav.signIn" />
        </Link>
      </p>
    </div>
  );
}
