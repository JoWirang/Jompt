import { notFound, redirect } from "next/navigation";
import { signIn } from "@/auth";
import { prdEnabled, specLive, PRD_FREE_TOKENS } from "@/lib/prd/config";
import { currentUser } from "@/lib/session";
import { Tx } from "@/components/Lang";

export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; callbackUrl?: string; error?: string }> }) {
  if (!prdEnabled()) notFound();
  const sp = await searchParams;
  const next = sp.next ?? sp.callbackUrl;
  // Same-site paths only. Browsers read "/\host" like "//host", so a backslash is refused too.
  const safeNext = next && /^\/(?![/\\])[^\\\r\n]*$/.test(next) ? next : "/account";
  if (await currentUser()) redirect(safeNext);
  return (
    <div className="mx-auto max-w-sm px-4 py-12 sm:py-16">
      <h1 className="text-2xl font-bold text-[#171717]">
        <Tx k="l.title" />
      </h1>
      <p className="mt-2 text-sm text-neutral-600">
        {specLive() ? <Tx k="l.intro" vars={{ n: PRD_FREE_TOKENS, s: PRD_FREE_TOKENS === 1 ? "" : "s" }} /> : <Tx k="auth.signInP" />}
      </p>
      {sp.error && <p className="mt-4 text-sm text-red-600">
          <Tx k="l.err" />
        </p>}
      <form
        className="mt-8"
        action={async () => {
          "use server";
          await signIn("google", { redirectTo: safeNext });
        }}
      >
        <button className="min-h-12 w-full rounded-lg bg-[#171717] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-85">
          <Tx k="l.google" />
        </button>
      </form>
    </div>
  );
}
