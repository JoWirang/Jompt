import type { Metadata } from "next";
import Link from "next/link";
import { buyOpen, discordPromo, prdEnabled, specLive, PRD_FREE_TOKENS } from "@/lib/prd/config";
import { T } from "@/components/Lang";
import { money } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing — Jompt",
  alternates: { canonical: "/pricing" },
  description: "Jompt prompts are free. Spec tokens turn any template into a plan for your own website.",
};

const card = "rounded-xl border border-[#EBEBEB] bg-white p-5 sm:p-6";

export default function PricingPage() {
  const live = prdEnabled() && specLive(); // the generator is open
  const on = live && buyOpen(); // token packs are on sale
  const free = live && !buyOpen(); // free for now: nothing to buy, free tokens (and a Discord bonus)
  const soon = prdEnabled() && !specLive(); // "coming soon": show the sample Spec instead
  const bonus = discordPromo(); // 0 = no Discord invite configured, so no mention
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-12 md:px-6">
      <h1 className="text-2xl font-bold text-[#171717] md:text-[32px] md:leading-[40px]"><T en="Pricing" id="Harga" /></h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600">
        <T
          en={<>Every Jompt template and its full prompt is free. If you want a plan for <b>your own</b> website, use a Spec token.</>}
          id={<>Semua template dan prompt Jompt gratis. Jika Anda ingin rencana untuk website <b>milik Anda sendiri</b>, gunakan token Spec.</>}
        />
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className={card}>
          <p className="text-sm font-semibold text-[#171717]"><T en="Templates" id="Template" /></p>
          <p className="mt-2 text-3xl font-bold text-[#171717]"><T en="Free" id="Gratis" /></p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-neutral-600">
            <li><T en="Browse and copy any full prompt" id="Telusuri dan salin prompt lengkap mana pun" /></li>
            <li><T en="Live preview of every template" id="Pratinjau langsung setiap template" /></li>
            {live && <li><T en={`${PRD_FREE_TOKENS} free Spec tokens for every new account`} id={`${PRD_FREE_TOKENS} token Spec gratis untuk setiap akun baru`} /></li>}
            {free && bonus > 0 && <li><T en={`${bonus} more free tokens when you join our Discord`} id={`${bonus} token gratis lagi saat Anda bergabung ke Discord kami`} /></li>}
          </ul>
          <Link href="/templates" className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-[#EBEBEB] px-4 py-2.5 text-sm font-medium text-[#171717] hover:border-[hsl(0,0%,79%)] sm:w-auto">
            <T en="Browse templates" id="Lihat template" />
          </Link>
        </div>

        <div className={`${card} border-[#171717]`}>
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#171717]">
            <T en={free ? "Spec generator" : "Spec token pack"} id={free ? "Pembuat Spec" : "Paket token Spec"} />
            {soon && (
              <span className="rounded-full bg-[#171717] px-2.5 py-0.5 text-[11px] font-medium text-white"><T en="Coming soon" id="Segera hadir" /></span>
            )}
            {free && (
              <span className="rounded-full bg-[#171717] px-2.5 py-0.5 text-[11px] font-medium text-white"><T en="Free for now" id="Gratis untuk sementara" /></span>
            )}
          </p>
          {free ? (
            <>
              <p className="mt-2 text-3xl font-bold text-[#171717]"><T en="Free" id="Gratis" /></p>
              <p className="text-xs text-neutral-500">
                <T
                  en={`For now, every account gets ${PRD_FREE_TOKENS} free tokens${bonus > 0 ? `, and ${bonus} more with Discord` : ""}.`}
                  id={`Untuk sementara, setiap akun mendapat ${PRD_FREE_TOKENS} token gratis${bonus > 0 ? `, dan ${bonus} lagi lewat Discord` : ""}.`}
                />
              </p>
            </>
          ) : (
            <>
              <p className="mt-2 text-3xl font-bold text-[#171717]">
                {money.idr}
                <T en={<span className="ml-1.5 text-base font-medium text-neutral-500">({money.approxUsd} USD)</span>} id={<></>} />{" "}
                <span className="text-sm font-normal text-neutral-500">/ {money.tokens} <T en="tokens" id="token" /></span>
              </p>
              <p className="text-xs text-neutral-500"><T en="One-time payment, no subscription." id="Pembayaran sekali, bukan langganan." /></p>
              <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                <T
                  en={<>Charged in Indonesian Rupiah (IDR). The {money.approxUsd} USD figure is approximate. Pay with Visa or Mastercard and your bank converts it automatically. QRIS and GoPay are for Indonesian users.</>}
                  id={<>Ditagih dalam Rupiah. Bayar dengan QRIS, GoPay, ShopeePay, atau kartu.</>}
                />
              </p>
            </>
          )}
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-neutral-600">
            <li><T en="1 token = 1 Spec for your website, based on the template you pick" id="1 token = 1 Spec untuk website Anda, berdasarkan template yang dipilih" /></li>
            <li><T en="Tailored to your business, with a ready-to-paste build prompt" id="Disesuaikan dengan bisnis Anda, lengkap dengan prompt siap tempel" /></li>
            <li><T en="Download as Markdown, saved in your account" id="Unduh sebagai Markdown, tersimpan di akun Anda" /></li>
            <li><T en="Tokens do not expire" id="Token tidak kedaluwarsa" /></li>
            {free && bonus > 0 && <li><T en={`Join our Discord and connect it in My account for ${bonus} more tokens`} id={`Gabung Discord kami lalu hubungkan di Akun saya untuk ${bonus} token lagi`} /></li>}
          </ul>
          <Link
            href={on ? "/account#buy" : free ? "/templates" : soon ? "/prd/new" : "/contact"}
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#171717] px-4 py-2.5 text-sm font-medium text-white hover:opacity-85 sm:w-auto"
          >
            <T
              en={on ? "Sign in and buy tokens" : free ? "Pick a template" : soon ? "See a sample Spec" : "Coming soon"}
              id={on ? "Masuk dan beli token" : free ? "Pilih template" : soon ? "Lihat contoh Spec" : "Segera hadir"}
            />
          </Link>
        </div>
      </div>

      <h2 className="mt-12 text-lg font-semibold text-[#171717]"><T en="How it works" id="Cara kerja" /></h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-neutral-600">
        <li><T en="Pick a template you like." id="Pilih template yang Anda suka." /></li>
        <li><T en="Fill a short form about your business." id="Isi formulir singkat tentang bisnis Anda." /></li>
        <li><T en="Sign in with Google, then use your tokens." id="Masuk dengan Google, lalu gunakan token." /></li>
        <li><T en="Get your Spec and build prompt in about a minute." id="Dapatkan Spec dan prompt dalam sekitar satu menit." /></li>
      </ol>

      {!free && <p className="mt-8 text-sm text-neutral-600">
        <T
          en={<>Payments are processed by Midtrans (QRIS, GoPay, ShopeePay, cards). Prices are in Indonesian rupiah (IDR). See our{" "}
        <Link href="/terms" className="underline underline-offset-2">Terms</Link>,{" "}
        <Link href="/refund" className="underline underline-offset-2">Refund policy</Link> and{" "}
        <Link href="/privacy" className="underline underline-offset-2">Privacy policy</Link>.</>}
          id={<>Pembayaran diproses oleh Midtrans (QRIS, GoPay, ShopeePay, kartu). Harga dalam rupiah. Lihat{" "}
        <Link href="/terms" className="underline underline-offset-2">Syarat</Link>,{" "}
        <Link href="/refund" className="underline underline-offset-2">Kebijakan pengembalian dana</Link> dan{" "}
        <Link href="/privacy" className="underline underline-offset-2">Kebijakan privasi</Link>.</>}
        />
      </p>}
    </div>
  );
}
