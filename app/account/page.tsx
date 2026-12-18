import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { paidEngine, prdEnabled, specLive, PRD_PACK } from "@/lib/prd/config";
import { getBalance, listDocuments } from "@/lib/prd/accounts";
import { availableCurrencies } from "@/lib/payments";
import { currentUser } from "@/lib/session";
import { formatIDR } from "@/lib/prompts";
import { LocalDate, Tx } from "@/components/Lang";
import BuyButtons from "@/components/prd/BuyButtons";
import BuyNote from "@/components/prd/BuyNote";
import { money } from "@/lib/site";
import SignOutButton from "@/components/prd/SignOutButton";

export const dynamic = "force-dynamic";

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ paid?: string }> }) {
  if (!prdEnabled()) notFound();
  const user = await currentUser();
  if (!user) redirect("/login?next=/account");
  const { paid } = await searchParams;
  const [balance, docs] = await Promise.all([getBalance(user), listDocuments(user.id)]);
  // "Coming soon": no packs are offered, whatever the payment keys say. Balances and saved Specs stay as they are.
  const live = specLive();
  const currencies = live ? availableCurrencies() : [];
  const options = currencies.map((c) => ({
    currency: c,
    price: c === "IDR" ? formatIDR(PRD_PACK.priceIDR) : `$${PRD_PACK.priceUSD}`,
  }));
  const ai = paidEngine() === "ai";

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-[#171717]">
            <Tx k="a.title" />
          </h1>
          <p className="mt-1 break-all text-xs text-neutral-500">{user.email}</p>
        </div>
        <SignOutButton />
      </div>

      {paid === "1" && (
        <p className="mt-6 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <Tx k="a.paid1" />
        </p>
      )}
      {paid === "0" && (
        <p className="mt-6 rounded-lg border border-[#EBEBEB] bg-white p-3 text-sm text-neutral-600">
          <Tx k="a.paid0" />
        </p>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-[#EBEBEB] bg-white p-5">
          <p className="text-xs text-neutral-500">
            <Tx k="a.left" />
          </p>
          <p className="mt-1 text-3xl font-bold text-[#171717]">{balance.total}</p>
          <p className="mt-1 text-xs text-neutral-500">
            <Tx k="a.rule" />
          </p>
        </div>
        <div id="buy" className="rounded-xl border border-[#EBEBEB] bg-white p-5 md:col-span-2">
          <p className="text-sm font-semibold text-[#171717]">
            <Tx k={live ? "a.get" : "a.soonTitle"} vars={{ n: PRD_PACK.tokens }} />
          </p>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600">
            <Tx k={live ? (ai ? "a.ai" : "a.tpl") : "a.soonP"} />
          </p>
          <div className="mt-4">
            {!live ? (
              <Link href="/prd/new" className="inline-flex min-h-11 items-center rounded-lg border border-[#EBEBEB] bg-white px-4 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:border-[hsl(0,0%,79%)]">
                <Tx k="s.seeSample" />
              </Link>
            ) : options.length > 0 ? (
              <>
                <BuyButtons tokens={PRD_PACK.tokens} options={options} />
                <BuyNote approxUsd={money.approxUsd} />
              </>
            ) : (
              <p className="text-sm text-neutral-500">
                <Tx k="a.soon" />
              </p>
            )}
          </div>
        </div>
      </div>

      <h2 className="mt-10 text-lg font-semibold text-[#171717]">
        <Tx k="a.docs" />
      </h2>
      {docs.length === 0 ? (
        <p className="mt-2 text-sm text-neutral-600">
          <Tx
            k={live ? "a.none" : "a.noneSoon"}
            vars={{
              link: (
                <Link href="/templates" className="underline underline-offset-2">
                  <Tx k="a.pick" />
                </Link>
              ),
            }}
          />
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-[#EBEBEB] rounded-xl border border-[#EBEBEB] bg-white">
          {docs.map((d) => (
            <li key={d.id}>
              <Link href={`/prd/${d.id}`} className="flex min-h-14 items-center justify-between gap-4 px-4 py-3 text-sm hover:bg-[#FAFAFA] sm:px-5">
                <span className="min-w-0 break-words font-medium text-[#171717]">{d.title}</span>
                <span className="shrink-0 whitespace-nowrap text-xs text-neutral-500">
                  <LocalDate iso={new Date(d.created_at).toISOString()} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
