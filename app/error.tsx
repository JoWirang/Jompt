"use client";
import { useEffect, useState } from "react";
import { useT } from "@/components/Lang";
import { isStaleDeployError, reloadOnce } from "@/lib/stale-deploy";

// Shown inside the normal header and footer when a page throws in the browser. If the cause is
// an out-of-date page (the site was updated while this tab was open) it reloads by itself once;
// otherwise the visitor gets a message and two ways forward instead of a blank screen.
export default function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();
  const stale = isStaleDeployError(error);
  const [reloading, setReloading] = useState(stale);

  useEffect(() => {
    console.error(error);
    if (stale && !reloadOnce()) setReloading(false); // already reloaded a moment ago: show the message
  }, [error, stale]);

  return (
    <div className="mx-auto flex max-w-[640px] flex-col items-center px-4 py-20 text-center md:px-6" role="alert">
      <h1 className="text-2xl font-bold text-[#171717] md:text-[32px] md:leading-[40px]">
        {t(reloading ? "err.updating" : "err.title")}
      </h1>
      <p className="mt-3 text-base text-neutral-600">{t(reloading ? "err.updatingP" : stale ? "err.staleP" : "err.p")}</p>
      {!reloading && (
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#171717] px-5 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-85"
          >
            {t("err.reload")}
          </button>
          {!stale && (
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#EBEBEB] bg-white px-5 text-sm font-medium text-[#171717] transition-colors hover:border-[hsl(0,0%,79%)]"
            >
              {t("err.retry")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
