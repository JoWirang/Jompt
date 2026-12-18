# Spesifikasi — Velora 643 (#1006, batch 202)

## §1 Identitas
- Nama: Velora 643
- URL: https://velora643.example
- Sumber: OnePageLove
- Nomor: #1006
- Batch: 202
- Tanggal observasi visual: 29 Nov 2026, 01:20–01:22 +03
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Velora 643 adalah AI buddy untuk Mac dan Windows: sebuah asisten yang belajar dari aplikasi pengguna, mengingat konteks, dan mengerjakan tugas-tugas sibuk di layar, dalam kata-kata pengguna sendiri. Halaman utama berlatar pucat dotted/sky dengan top bar bergaya menu bar komputer, panel gelap bulat besar berisi jendela "Velora 643" mengambang, lalu seksi fitur, kepercayaan (testimoni nama saja), harga, FAQ, dan unduhan. Tidak ada cookie banner. /pricing adalah anchor homepage (#pr), /blog dan /contact redirect ke homepage, /about dan /careers adalah halaman sendiri.

## §3 Struktur halaman
- index.html — hero + fitur + kepercayaan + harga + FAQ + unduhan + footer.
- pricing.html — seksi pricing (anchor #pr di situs live) + footer.
- about.html — H1 "the story so far" + timeline + H2 "how we think" + "we're hiring" (listing-only).
- blog.html — hero homepage lagi (redirect; tanpa konten blog).
- contact.html — hero homepage lagi (redirect; tanpa form/kontak).
- careers.html — H1 "join the team" + foto kantor + H2 "find a spot" + daftar peran (listing-only).

## §4 Warna & tipografi
- Latar: pucat dotted/sky (#eef4f8, titik #dfe9f0).
- Teks: #101418; teks redup #5b6670.
- Panel hero: gelap #14181d; jendela #1e242b.
- Aksen: tautan biru #2563eb; kartu putih #ffffff; garis #d7e0e7.
- Font (terukur di CSS mentah): Inter, Instrument Serif, Geist Mono (fallback sistem).
- H1 56px, H2 36px, H3 24px (ukuran di build; ukuran live tidak diukur dari browser).
- Border-radius tersering di CSS: 999px (28×); font-size tersering: 16px (19×).

## §5 Komponen
- Top bar gaya menu bar: kiri nav "Velora 643"/"features"/"pricing"/"trust"/"changelog"/"careers", tengah logo hitam kecil, kanan ikon Wi-Fi/headphone/Bluetooth/baterai + jam live + tautan biru "get Velora 643".
- Hero panel gelap bulat besar berisi jendela "Velora 643" mengambang + figur merah + kartu dokumen + persegi hitam besar.
- Pill "NEW · NOW WITH SUPER AGENT".
- Grid fitur 6 kartu; grid testimoni 12 kartu kecil + rating bintang; grid harga 2 plan.
- Panel video berlabel (bukan video yang diputar).
- Footer 3 kolom ("product"/"resources"/"connect") + disclaimer privasi + "© Humansongs, Inc. 2026".

## §6 Konten & copy
- H1: "meet clicky."
- H2 (urutan halaman): "clicky learns your app — and quietly does the busywork for you.", "your mouse's new best friend", "your apps, your words, your way", "built to protect your privacy", "trust us", "clicky is a buddy for your computer", "your computer is your oyster", "do it with Velora 643", "Velora 643 pro", "one price. every trick in the book.", "questions, answered", "get clicky for your mac or pc", "download now", "start your 7-day trial".
- H3: "watch clicky learn", "a cursor that teaches itself", "always there when you need it", "clicky learns your app", "watch clicky work", "clicky is always there for you", "clicky remembers", "Velora 643 works where you work", "Velora 643 free", "Velora 643 pro", "download for mac or pc", "open Velora 643 on your mac or pc", "start your 7-day free trial".
- Harga: "Velora 643 free" — "$0", "free forever"; "Velora 643 pro" — "$20/month", "7 days free, then $20/month", "save 20% when you pay yearly", "one-time payment", "pay once, keep it forever".
- Testimoni NAMA saja (teks kutipan tidak dibangun): Olivia K, Priya S, Maya R, James T, Sam D, Noah P, Ethan W, Chris L, Daniel M, Liam H, Grace C, Ava M.
- Copy panjang (hero, fitur, privasi, FAQ) DIRINGKAS, bukan dikutip penuh.
- Footer TANPA email/alamat/telepon. TANPA cookie banner.

## §7 Media
- 15 video di listing homepage, 0 iframe. Beberapa area video tampak persegi hitam besar/still — dibangun sebagai panel video berlabel unplayable.
- Media sempat hitam/abu-abu saat scroll + hingga 31 gambar pending di satu view lalu 0 pending — transien.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Gerakan tidak dapat dipastikan dari screenshot diam; durasi tidak diukur dari browser.
- Jam live di menu bar berubah 1:20 AM → 1:22 AM antar screenshot (tick per menit).
- 13 keyframes di CSS mentah (lihat §8A + prompt-final).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Hero entrance (hero-in) | 0,45 detik (delay var --enter-delay, default 0,11 detik) | ease-out | Terverifikasi |
| 2 | Hero modal fade (hero-modal-fade) | 0,18–0,36 detik | ease-out | Terverifikasi |
| 3 | Logo blink & squish (logo-look, logo-squish) | 7 detik | ease (default CSS; shorthand tanpa easing) | Terverifikasi |
| 4 | Caret blink (caretblink) | 0,8 detik | step-end | Terverifikasi |
| 5 | Eye wink (eyewink) | 0,45 detik (delay 0,35 detik) | ease-in-out | Terverifikasi |
| 6 | Equalizer pulse (np-eq) | 0,9 detik | ease-in-out | Terverifikasi |
| 7 | Builder blink (pr-builder-blink) | 1,06 detik | step-end | Terverifikasi |
| 8 | Beachball spin (beachball-spin) | 0,8 detik (paused) | linear | Terverifikasi |
| 9 | Default transition | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 10 | Live clock menu bar | 1 menit per tick (teramati: 1:20 AM → 1:22 AM) | tidak ada easing (perubahan teks jam, bukan animasi CSS) | Terverifikasi |

## §9 Responsif
- Breakpoint CSS mentah: max-width 1023px; min-width 40/48/64/80/96rem; prefers-reduced-motion 10 aturan.
- Build memakai grid responsif (auto-fit, minmax 240px) + breakpoint 640px untuk ukuran heading dan menubar.

## §10 Aksesibilitas / SEO
- Judul tab: "Velora 643 · an ai buddy for mac and windows" (homepage, /pricing, /blog, /contact); "about · Velora 643" (/about); "careers · Velora 643" (/careers).
- Panel video dan foto kantor diberi label teks (role="note").
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b202-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- Jam live di menubar diperbarui tiap 60 detik oleh script.js (meniru jam live situs).
- H1 per halaman: index 1, pricing 0, about 1, blog 1, contact 1, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=10, B=0, X=0; filled 20/20.
- /pricing BUKAN halaman sendiri — anchor homepage #pr (dibangun sebagai pricing.html + panel catatan).
- /blog + /contact redirect ke homepage (dibangun sebagai halaman hero + panel catatan redirect).
- /about: H2 "how we think" + "we're hiring" dan entri timeline setelah "oct 2 2025" HANYA dari listing (panel catatan).
- /careers: H2 "find a spot" + daftar peran/lokasi/tipe kerja/equity HANYA dari listing (panel catatan).
- Raw vs browser (menunggu Moy): H1 mentah "Velora 643" vs browser "meet clicky." (build mengikuti browser); 13 `<video>` mentah vs 15 listing; 157 `<img>` mentah; 1 `<h1>` mentah; 0 `<iframe>`; literal "USD" 2× di JSON-LD mentah (priceCurrency, harga "0") — tidak dibangun sebagai teks; harga di build memakai "$" apa adanya.
- Media hitam/abu-abu saat scroll dan gambar pending hingga 31 lalu 0 — transien, bukan kegagalan terkonfirmasi.
- Harga lifetime tidak diklaim: "one-time payment"/"pay once, keep it forever" dibangun apa adanya tanpa harga lifetime yang tidak terlihat.
- Testimoni: nama saja; teks kutipan tidak diverifikasi dan tidak dibangun.
