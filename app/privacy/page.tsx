import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — Jompt",
  description: "What data Jompt collects at jompt.my.id and why.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage
      title="Kebijakan Privasi"
      titleEn="Privacy Policy"
      id={
        <>
          <p>Halaman ini menjelaskan data apa yang kami kumpulkan di jompt.my.id dan untuk apa.</p>
          <h3>Data yang kami simpan</h3>
          <ul>
            <li>Akun: nama dan email dari akun Google Anda, hanya jika Anda masuk.</li>
            <li>Discord: hanya jika Anda menekan Hubungkan Discord, kami menyimpan ID dan nama tampilan Discord Anda serta jumlah token bonus yang diberikan. Kami memeriksa apakah Anda anggota server kami, tidak menyimpan token akses Discord, dan tidak membaca pesan Anda.</li>
            <li>Isian formulir Spec dan dokumen Spec yang dihasilkan, agar Anda bisa membukanya lagi.</li>
            <li>Catatan pembelian: jumlah, waktu, dan status pembayaran. Data kartu dan dompet digital diproses langsung oleh Midtrans; kami tidak menyimpannya.</li>
          </ul>
          <h3>Pihak lain yang menerima data</h3>
          <ul>
            <li>Google, untuk proses masuk. Discord, jika Anda memilih menghubungkannya.</li>
            <li>Midtrans, untuk pembayaran.</li>
            <li>Penyedia model AI, yang menerima isian formulir dan template yang Anda pilih untuk menulis Spec berbayar. Jangan memasukkan rahasia atau data pribadi orang lain.</li>
            <li>Neon dan Cloudflare, tempat basis data dan situs kami berjalan.</li>
          </ul>
          <h3>Kami tidak</h3>
          <ul>
            <li>menjual data Anda atau memakainya untuk iklan.</li>
          </ul>
          <h3>Hak Anda</h3>
          <p>Anda dapat meminta salinan atau penghapusan akun dan seluruh dokumennya lewat halaman Kontak. Kami akan memprosesnya. Catatan pembayaran dapat kami simpan selama diwajibkan hukum.</p>
        </>
      }
      en={
        <>
          <p>This page explains what data we collect on jompt.my.id and why.</p>
          <h3>What we store</h3>
          <ul>
            <li>Account: the name and email from your Google account, only if you sign in.</li>
            <li>Discord: only if you press Connect Discord, we store your Discord ID and display name and the bonus tokens given. We check whether you are a member of our server, we do not keep Discord&apos;s access token and we do not read your messages.</li>
            <li>What you enter in the Spec form and the Specs we generate, so you can open them again.</li>
            <li>Purchase records: amount, time and payment status. Card and e-wallet details go straight to Midtrans; we do not store them.</li>
          </ul>
          <h3>Who else receives data</h3>
          <ul>
            <li>Google, for sign-in. Discord, if you choose to connect it.</li>
            <li>Midtrans, for payments.</li>
            <li>The AI model provider, which receives your form answers and the template you chose to write paid Specs. Do not enter secrets or other people&apos;s personal data.</li>
            <li>Neon and Cloudflare, where our database and site run.</li>
          </ul>
          <h3>We do not</h3>
          <ul>
            <li>sell your data or use it for advertising.</li>
          </ul>
          <h3>Your rights</h3>
          <p>You can ask for a copy or for deletion of your account and all its documents from the Contact page. We will handle your request. We may keep payment records as long as the law requires.</p>
        </>
      }
    />
  );
}
