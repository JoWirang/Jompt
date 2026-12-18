import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Jompt",
  description: "Contact Jompt for questions, bug reports and takedown requests.",
  alternates: { canonical: "/contact" },
};

function Channels() {
  return (
    <ul>
      {SITE.email && (
        <li>
          Email: <a className="inline-block py-1 underline underline-offset-2" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </li>
      )}
      {SITE.whatsapp && (
        <li>
          WhatsApp: <a className="inline-block py-1 underline underline-offset-2" href={`https://wa.me/${SITE.whatsapp}`}>+{SITE.whatsapp}</a>
        </li>
      )}
      <li>
        GitHub: <a className="inline-block py-1 underline underline-offset-2" href={SITE.github}>github.com/JoWirang/Jompt/issues</a>
      </li>
    </ul>
  );
}

export default function Contact() {
  return (
    <LegalPage
      title="Kontak"
      titleEn="Contact"
      id={
        <>
          <p>Ada pertanyaan, masalah pembayaran, permintaan pengembalian dana, atau penghapusan akun? Hubungi kami. Kami berusaha membalas secepatnya.</p>
          <Channels />
          <p>Sertakan email akun Anda dan, untuk masalah pembayaran, waktu pembelian.</p>
        </>
      }
      en={
        <>
          <p>Questions, payment problems, refund requests or account deletion? Get in touch. We aim to reply as soon as possible.</p>
          <Channels />
          <p>Include your account email and, for payment issues, the time of purchase.</p>
        </>
      }
    />
  );
}
