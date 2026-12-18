import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund Policy — Jompt",
  description: "Refund policy for Jompt Spec tokens.",
  alternates: { canonical: "/refund" },
};

export default function Refund() {
  return (
    <LegalPage
      title="Kebijakan Pengembalian Dana"
      titleEn="Refund Policy"
      id={
        <>
          <p>Token Spec adalah produk digital yang langsung tersedia di akun Anda setelah pembayaran dikonfirmasi.</p>
          <h3>Dana dikembalikan jika</h3>
          <ul>
            <li>Anda dibayar dua kali untuk pesanan yang sama.</li>
            <li>Pembayaran berhasil tetapi token tidak masuk ke akun Anda dan kami tidak dapat memperbaikinya.</li>
            <li>Permintaan pengembalian dana untuk token yang belum dipakai, yang kami tinjau satu per satu.</li>
          </ul>
          <h3>Tidak dikembalikan</h3>
          <ul>
            <li>Token yang sudah dipakai menghasilkan Spec yang selesai dibuat.</li>
            <li>Ketidakpuasan terhadap isi Spec yang sudah selesai dibuat (kami dapat membantu memperbaikinya lewat token baru yang kami kreditkan sesuai kebijakan kami).</li>
          </ul>
          <h3>Pembuatan gagal</h3>
          <p>Jika Spec gagal dibuat, token dikembalikan ke akun Anda otomatis tanpa perlu meminta.</p>
          <h3>Cara mengajukan</h3>
          <p>Hubungi kami lewat halaman Kontak dengan email akun dan waktu pembelian. Kami berusaha membalas secepatnya. Dana yang disetujui dikirim kembali ke metode pembayaran asal.</p>
        </>
      }
      en={
        <>
          <p>Spec tokens are a digital product, available in your account as soon as the payment is confirmed.</p>
          <h3>We refund when</h3>
          <ul>
            <li>You were charged twice for the same order.</li>
            <li>The payment succeeded but the tokens did not reach your account and we cannot fix it.</li>
            <li>You request a refund for tokens that are still unused, which we review case by case.</li>
          </ul>
          <h3>We do not refund</h3>
          <ul>
            <li>Tokens that were already used to generate a finished Spec.</li>
            <li>Dissatisfaction with the content of a finished Spec (we may help improve it by crediting a new token at our discretion).</li>
          </ul>
          <h3>Failed generations</h3>
          <p>If a Spec fails to generate, the token is returned to your account automatically. You do not need to ask.</p>
          <h3>How to ask</h3>
          <p>Contact us from the Contact page with your account email and the time of purchase. We aim to reply as soon as possible. Approved refunds go back to the original payment method.</p>
        </>
      }
    />
  );
}
