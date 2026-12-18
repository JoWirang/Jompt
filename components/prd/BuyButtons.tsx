"use client";
import { useState } from "react";
import { useT } from "@/components/Lang";

export default function BuyButtons({ tokens, options }: { tokens: number; options: { currency: "IDR" | "USD"; price: string }[] }) {
  const t = useT();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  async function buy(currency: string) {
    setBusy(currency);
    setError(null);
    const res = await fetch("/api/payments/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currency }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.url) window.location.href = data.url;
    else {
      setError(data.error ?? t("a.payFail"));
      setBusy(null);
    }
  }
  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {options.map((o) => (
          <button
            key={o.currency}
            onClick={() => buy(o.currency)}
            disabled={busy !== null}
            className="min-h-11 rounded-lg bg-[#171717] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {busy === o.currency ? t("a.opening") : t("a.buy", { n: tokens, price: o.price })}
          </button>
        ))}
      </div>
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
    </div>
  );
}
