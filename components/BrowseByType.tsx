import Link from "next/link";
import { Opt, Tx } from "@/components/Lang";
import { browseTypes, newestCards } from "@/lib/store";

const LINK = "inline-block py-1.5 text-sm text-neutral-600 hover:text-[#171717] hover:underline hover:underline-offset-4 coarse:py-2.5";

// Plain links, drawn on the server: every site type, and optionally the newest templates.
export default async function BrowseByType({ newest = 0, current }: { newest?: number; current?: string }) {
  const types = await browseTypes();
  const latest = newest ? await newestCards(newest) : [];
  return (
    <div className="mx-auto max-w-[1264px] 2xl:max-w-[1480px] px-4 pb-12 md:px-6">
      {latest.length > 0 && (
        <section className="border-t border-[#EBEBEB] pt-8">
          <h2 className="text-base font-semibold text-[#171717]">
            <Tx k="browse.newest" />
          </h2>
          <ul className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
            {latest.map((c) => (
              <li key={c.slug}>
                <Link href={`/templates/${c.slug}`} prefetch={false} className={LINK}>
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <nav className="mt-8 border-t border-[#EBEBEB] pt-8">
        <h2 className="text-base font-semibold text-[#171717]">
          <Tx k="browse.byType" />
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {types.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/templates/type/${t.slug}`}
                prefetch={false}
                aria-current={t.slug === current ? "page" : undefined}
                className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#EBEBEB] bg-white px-3.5 text-sm text-[#171717] hover:border-[hsl(0,0%,79%)] aria-[current=page]:border-[#171717] coarse:min-h-11"
              >
                <Opt group="type" value={t.type} />
                <span className="text-xs text-neutral-400">{t.cards.length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
