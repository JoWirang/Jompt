"use client";
import { T } from "@/components/Lang";

// Price clarification under the buy button, in the visitor's chosen language.
export default function BuyNote({ approxUsd }: { approxUsd: string }) {
  return (
    <p className="mt-2 text-xs leading-relaxed text-neutral-500">
      <T
        en={<>Charged in Indonesian Rupiah (IDR); {approxUsd} USD is approximate. Pay with Visa or Mastercard and your bank converts it automatically. QRIS and GoPay are for Indonesian users.</>}
        id={<>Ditagih dalam Rupiah. Bayar dengan QRIS, GoPay, ShopeePay, atau kartu.</>}
      />
    </p>
  );
}
