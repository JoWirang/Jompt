import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prdEnabled } from "@/lib/prd/config";
import { getDocument } from "@/lib/prd/accounts";
import { currentUser } from "@/lib/session";
import PrdActions from "@/components/prd/PrdActions";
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
      <SpecDocument markdown={doc.markdown} />
    </div>
  );
}
