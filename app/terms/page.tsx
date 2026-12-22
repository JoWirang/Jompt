import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { money } from "@/lib/site";
import { DISCORD_BONUS, PRD_FREE_TOKENS } from "@/lib/prd/config";

export const metadata: Metadata = {
  title: "Terms of Service — Jompt",
  description: "Terms of service for using Jompt and its free prompt catalog.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage
      title="Syarat dan Ketentuan"
      titleEn="Terms of Service"
      id={
        <>
          <p>Dengan memakai jompt.my.id (&quot;Jompt&quot;) Anda menyetujui syarat berikut.</p>
          <h3>Layanan</h3>
          <p>
            Jompt adalah katalog prompt untuk membuat ulang tampilan website, gratis dan open source. Layanan berbayar
            adalah <b>token Spec</b>: satu token menghasilkan satu dokumen Spec (rencana pembuatan website) berdasarkan
            template yang Anda pilih dan informasi bisnis yang Anda isi.
          </p>
          <h3>Akun dan token</h3>
          <ul>
            <li>Masuk memakai akun Google. Setiap akun baru mendapat {PRD_FREE_TOKENS} token gratis.</li>
            <li>
              Bergabung ke server Discord kami dan menghubungkannya ke akun Anda menambah {DISCORD_BONUS} token gratis, sekali per akun dan sekali per
              akun Discord. Token dan penawaran gratis dapat berubah atau berakhir kapan saja.
            </li>
            <li>Paket token: {money.tokens} token seharga {money.idr}, dibayar sekali, tanpa langganan. Token tidak kedaluwarsa.</li>
            <li>Token tidak dapat dipindahkan, dijual, atau diuangkan.</li>
            <li>Jika pembuatan Spec gagal, token dikembalikan otomatis.</li>
          </ul>
          <h3>Pembayaran</h3>
          <p>
            Pembayaran dalam rupiah diproses oleh Midtrans (QRIS, GoPay, ShopeePay, kartu). Token ditambahkan setelah
            pembayaran dikonfirmasi. Kami tidak menyimpan data kartu atau dompet digital Anda.
          </p>
          <h3>Hasil dan penggunaan</h3>
          <ul>
            <li>Spec dibuat otomatis dan bersifat panduan; periksa kembali isinya sebelum dipakai. Kami tidak menjamin hasilnya cocok untuk tujuan tertentu.</li>
            <li>Anda boleh memakai Spec dan prompt hasilnya untuk website Anda sendiri.</li>
            <li>Dilarang memakai Jompt untuk meniru merek, konten, atau materi berhak cipta pihak lain secara melanggar hukum.</li>
          </ul>
          <h3>Pembatasan</h3>
          <p>
            Layanan diberikan apa adanya. Sejauh diizinkan hukum, tanggung jawab kami terbatas pada jumlah yang Anda
            bayarkan untuk token yang bersangkutan. Kami dapat mengubah layanan atau syarat ini; versi terbaru ada di halaman ini.
          </p>
          <p>Hukum yang berlaku adalah hukum Republik Indonesia. Pertanyaan: lihat halaman Kontak.</p>
        </>
      }
      en={
        <>
          <p>By using jompt.my.id (&quot;Jompt&quot;) you agree to these terms.</p>
          <h3>The service</h3>
          <p>
            Jompt is a free, open-source catalog of prompts that recreate website designs. The paid service is the{" "}
            <b>Spec token</b>: one token produces one Spec (a plan for building a website) based on the template you pick
            and the business details you enter.
          </p>
          <h3>Accounts and tokens</h3>
          <ul>
            <li>You sign in with a Google account. Every new account gets {PRD_FREE_TOKENS} free tokens.</li>
            <li>
              Joining our Discord server and connecting it to your account adds {DISCORD_BONUS} more free tokens, once per account and once per
              Discord account. Free tokens and offers can change or end at any time.
            </li>
            <li>Token pack: {money.tokens} tokens for {money.idr}, paid once, no subscription. Tokens do not expire.</li>
            <li>Tokens cannot be transferred, resold or cashed out.</li>
            <li>If generating a Spec fails, the token is returned automatically.</li>
          </ul>
          <h3>Payment</h3>
          <p>
            Payments in rupiah are processed by Midtrans (QRIS, GoPay, ShopeePay, cards). Tokens are added once the payment is
            confirmed. We do not store your card or e-wallet details.
          </p>
          <h3>Results and use</h3>
          <ul>
            <li>Specs are generated automatically and are guidance; review them before relying on them. We do not guarantee fitness for a particular purpose.</li>
            <li>You may use the Spec and its build prompt for your own website.</li>
            <li>Do not use Jompt to unlawfully copy another party&apos;s brand, content or copyrighted material.</li>
          </ul>
          <h3>Limits</h3>
          <p>
            The service is provided as is. To the extent the law allows, our liability is limited to the amount you paid for
            the tokens concerned. We may change the service or these terms; the current version is on this page.
          </p>
          <p>These terms are governed by the laws of the Republic of Indonesia. Questions: see the Contact page.</p>
        </>
      }
    />
  );
}
