import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { maxRevisions, paidEngine, prdEnabled, specLive } from "@/lib/prd/config";
import { getDocument, listVersions } from "@/lib/prd/accounts";
import { currentUser } from "@/lib/session";
import BuildSteps from "@/components/prd/BuildSteps";
import PrdActions from "@/components/prd/PrdActions";
import ReviseBox from "@/components/prd/ReviseBox";
import SpecDocument from "@/components/prd/SpecDocument";
import { LocalDate, Tx } from "@/components/Lang";

export const dynamic = "force-dynamic";

export default async function PrdPage({ params }: { params: Promise<{ id: string }> }) {
  if (!prdEnabled()) notFound();
  const { id } = await params;
  const user = await currentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/prd/${id}`)}`);
  const doc = await getDocument(user.id, id);
  if (!doc) notFound();
  const { versions, used } = await listVersions(user.id, doc.root_id ?? doc.id);
  const max = maxRevisions();
  const canRevise = doc.revisable && specLive() && paidEngine() === "ai" && max > 0;
  const version = Math.max(0, versions.findIndex((v) => v.id === doc.id)) + 1;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <nav className="text-xs text-neutral-500">
        <Link href="/account" className="inline-flex min-h-9 items-center hover:text-[#171717]">
          <Tx k="r.back" />
        </Link>
      </nav>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="break-words text-2xl font-bold text-[#171717]">{doc.title}</h1>
          <p className="mt-1 text-xs text-neutral-500">
            <Tx
              k="r.based"
              vars={{
                link: (
                  <Link href={`/templates/${doc.template_slug}`} className="underline underline-offset-2">
                    <Tx k="r.thisTemplate" />
                  </Link>
                ),
                date: <LocalDate iso={new Date(doc.created_at).toISOString()} />,
              }}
            />
          </p>
        </div>
        <PrdActions id={doc.id} markdown={doc.markdown} />
      </div>
      {versions.length > 1 && (
        <nav className="mt-5 flex flex-wrap gap-2" aria-labelledby="versions-label">
          <span id="versions-label" className="sr-only">
            <Tx k="r.versions" />
          </span>
          {versions.map((v, i) => (
            <Link
              key={v.id}
              href={`/prd/${v.id}`}
              aria-current={v.id === doc.id ? "page" : undefined}
              className={`inline-flex min-h-9 items-center rounded-full border px-3.5 py-1 text-xs font-medium coarse:min-h-10 ${
                v.id === doc.id ? "border-[#171717] bg-[#171717] text-white" : "border-[#EBEBEB] bg-white text-neutral-700 hover:border-[hsl(0,0%,79%)]"
              }`}
            >
              <Tx k="r.version" vars={{ n: i + 1 }} />
            </Link>
          ))}
        </nav>
      )}
      {canRevise && <ReviseBox key={doc.id} id={doc.id} version={version} left={Math.max(0, max - used)} max={max} />}
      <BuildSteps markdown={doc.markdown} />
      <SpecDocument key={doc.id} markdown={doc.markdown} />
    </div>
  );
}
