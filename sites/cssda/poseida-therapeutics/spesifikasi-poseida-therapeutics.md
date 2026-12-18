# Spesifikasi — Kestrel Works 65 (batch 242, #1209)

Situs: https://kestrelworks65.example → https://kestrelworks65.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://kestrelworks65.example redirect ke https://kestrelworks65.example — judul "Genentech: Kestrel Works 65".
- Banner Privacy — SEEN fixed di bawah setiap tampilan, tidak pernah ditutup. Teks: "Privacy", "We would like to collect your personal information", "Your Privacy Choices", "Reject All", "Accept All". Banner meredupkan/mengabu-abu seluruh halaman di belakangnya dan menutupi bagian paling bawah footer.
- Header Genentech — TIDAK tetap menempel: header/navigasi ikut ter-scroll keluar dari layar.
- H1: "Kestrel Works 65" — SEEN.
- TIDAK ADA harga, produk, testimoni, telepon/email/alamat kontak, video, atau iframe yang dapat diamati.
- Footer: "© 2026 Genentech, Inc. All rights reserved. This site is intended for US residents only." + kolom tautan footer.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe; 0 video, 1 iframe di HTML mentah.
- /pricing, /about, /blog, /contact, /careers: semuanya redirect ke https://kestrelworks65.example (halaman yang sama seperti beranda).
- Halaman ini pendek: footer tercapai dalam dua scroll ~0,7 layar.

## §2 Struktur halaman
- `index.html` — halaman Genentech/Kestrel Works 65 (header tidak fixed + H1 "Kestrel Works 65" + salinan press release/pipeline + kartu "Join the Genentech Team" + footer + banner Privacy).
- `pricing.html` — halaman yang sama (H1 "Kestrel Works 65" + panel catatan redirect).
- `about.html` — halaman yang sama (H1 "Kestrel Works 65" + panel catatan redirect).
- `blog.html` — halaman yang sama (H1 "Kestrel Works 65" + panel catatan redirect).
- `contact.html` — halaman yang sama (H1 "Kestrel Works 65" + panel catatan redirect).
- `careers.html` — halaman yang sama (H1 "Kestrel Works 65" + panel catatan redirect).
- `style.css` — gaya (aksen #485cc7; Gene-Sans; token terukur dari terminal).
- `script.js` — catatan + banner Privacy sengaja tidak ditutup.

## §3 Homepage
- Atas seperti SEEN: header "Genentech" di kiri atas, kotak "Search" di tengah, "Contact Us" dan "About Us" di kanan atas, baris navigasi: "For Patients", "For Medical Professionals", "For Partners", "For Scientists", "For Media", "For Good", "Now Hiring". Di bawahnya heading besar "Kestrel Works 65", diikuti dua baris singkat tentang press release dan pipeline, lalu kartu berbingkai "Join the Genentech Team" dengan gambar melingkar di kiri. Seluruh tampilan atas diredupkan oleh banner Privacy.
- H1: "Kestrel Works 65" — SEEN.
- Ringkasan: halaman menyatakan Roche telah menandatangani perjanjian untuk mengakuisisi Kestrel Works 65, termasuk kandidat terapi sel dan teknologi platform terkait, dan mengundang pengunjung melihat pipeline Genentech, termasuk program-program lama Kestrel Works 65. Kartu "Join the Genentech Team" diringkas: undangan bergabung dengan tim yang menjawab pertanyaan-pertanyaan besar di bidang kesehatan, dengan tautan "Explore Jobs".
- Heading: H1 "Kestrel Works 65" SEEN; H4 "Join the Genentech Team" SEEN. Tidak ada heading lain di listing halaman. Judul kolom footer ("For Patients", "For Medical Professionals", "For Scientists", "Inclusion & Belonging", "Now Hiring") adalah tautan di listing, bukan heading.
- Produk/layanan: tidak ada. Satu-satunya item bernama adalah tautan press-release, tautan pipeline, dan "Join the Genentech Team" / "Explore Jobs". Harga: tidak ada.
- Testimoni: tidak ada.
- Footer: string persis seperti §1; tautan footer SEEN di tampilan yang di-scroll: "Our Medicines", "Patient Support Services", "Genentech Patient Foundation", "Population Health", "Enrollment", "Our Medicines & Products", "Our Pipeline", "Medical Resources", "Clinical Trial Information", "Sunshine Act Compliance", "Product Security", "Our Scientists", "Our Stories", "Our Podcast", "Publications", "MTA Program", "Transforming Society", "Find A Job", "Professional Areas". Baris footer bawah sebagian tertutup banner Privacy yang fixed dan listing-only di bagian yang tidak terlihat di screenshot.

## §4 Sub-halaman
- /pricing: tidak ada halaman pricing terpisah. Bagian atas adalah bagian atas beranda: H1 "Kestrel Works 65" SEEN; tidak ada pricing, paket, atau harga.
- /about: tidak ada halaman about terpisah. Bagian atas adalah bagian atas beranda: H1 "Kestrel Works 65" SEEN; tidak ada konten about terpisah.
- /blog: tidak ada halaman blog terpisah. Bagian atas adalah bagian atas beranda: H1 "Kestrel Works 65" SEEN; tidak ada posting blog.
- /contact: tidak ada halaman contact terpisah. Bagian atas adalah bagian atas beranda: H1 "Kestrel Works 65" SEEN; tidak ada formulir kontak, telepon, email, atau alamat.
- /careers: tidak ada halaman careers terpisah. Bagian atas adalah bagian atas beranda: H1 "Kestrel Works 65" SEEN; satu-satunya item terkait karier adalah kartu "Join the Genentech Team" dan tautan "Explore Jobs".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (GTM noscript, tersembunyi). Gambar: 1 `<img>` di HTML mentah (1 gambar HTML ter-decode di listing).
- Animasi teramati browser: tidak ada yang diamati. Screenshot sebelum dan sesudah scrolling dan setelah reload menunjukkan halaman statis; tidak ada carousel, video yang diputar, atau elemen bergerak yang SEEN. Tidak ada durasi yang dinyatakan.
- Kegagalan: tidak ada yang diamati. Teks dan gambar melingkar kartu dimuat; tidak ada area kosong. Peredupan berasal dari banner Privacy, bukan kegagalan pemuatan; banner yang fixed menutupi bagian paling bawah footer.
- Varian setelah reload: tidak ada perubahan. Setelah reload URL, judul, H1, salinan, kartu "Join the Genentech Team", footer, dan banner Privacy sama seperti sebelum reload. Efek Home saja tidak dapat diamati terpisah, karena Home dan reload dilakukan dalam satu rangkaian.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: aksen #485cc7 (privacy notice container); teks #1f2a37 (build); garis #d7dee8 (build).
- Font: Gene-Sans / Gene-Condensed (keluarga "Gene-Sans-Regular", "Gene-Sans-Bold", "Gene-Sans-Light", "Gene-Condensed-Bold", dan varian lain).

## §7 Animasi — ringkasan
- Keyframes di CSS (13): Cycle, GradientSlide, animate, drop-in, fadeIn, plyr-fade-in, plyr-popup, plyr-progress, slide1, slide2, splash, splide-loading.
- Durasi terukur: Cycle 180s linear infinite; GradientSlide 2s ease infinite; splash 1s normal forwards ease-in-out; slide1/slide2 0.5s ease-in (delay 0,35s untuk slide2); drop-in 0.5s / 0.3s forwards; fadeIn 0.4s; plyr-fade-in .3s ease; plyr-popup .2s ease; plyr-progress 1s linear infinite; splide-loading 1s linear infinite; transisi tersering color .15s (18×), background-color .15s (13×), fill .15s (12×), box-shadow .3s ease (10×), all 1s ease (10×).
- Easing: ease tersering di CSS (114×), ease-out 41×, ease-in-out 12×, ease-in 11×, cubic-bezier(.4,0,.2,1) 8×, cubic-bezier(0.165, 0.84, 0.44, 1) 4×.
- prefers-reduced-motion: TIDAK ADA di CSS (0 penyebutan).
- Header: `#gene-header{z-index:20000}` di CSS; tidak ada aturan position untuk header di CSS — header TIDAK fixed, sesuai observasi browser.
- Banner Privacy: teks "Your Privacy Choices" ADA di HTML mentah (OneTrust); tidak ada aturan position fixed untuk banner di CSS situs; build menempelkannya fixed di bawah mengikuti observasi browser.
- Iframe mentah: GTM noscript (display:none, visibility:hidden) — bukan pemutar video; tidak dibangun sebagai elemen terlihat.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Banner Privacy tetap di bawah + meredupkan halaman | tidak tercatat (widget OneTrust; tidak ada aturan position fixed untuk banner di CSS situs) | tidak tercatat | Belum terverifikasi |
| 2 | Header TIDAK fixed (ikut ter-scroll) | tidak berlaku (header tidak fixed, terverifikasi: tidak ada aturan position di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 4 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 5 | Animasi Cycle (180s) | 180 detik (Cycle 180s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Animasi GradientSlide | 2 detik (GradientSlide 2s ease infinite, terverifikasi di CSS) | ease | Terverifikasi |
| 7 | Animasi masuk (splash / slide1 / slide2 / drop-in) | 1 detik (splash) / 0,5 detik (slide1, slide2, drop-in) (terverifikasi di CSS) | ease-in-out / ease-in | Terverifikasi |
| 8 | Transisi umum (tersering di CSS) | 0,15 detik (transition color .15s, tersering di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 9 | Halaman statis (tidak ada gerakan teramati) | tidak berlaku (tidak ada gerakan teramati, terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (GTM noscript, tersembunyi). Gambar: 1 `<img>` di HTML mentah.
- Tidak ada area kosong; peredupan berasal dari banner Privacy.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau listing-only.

## §11 Harga
- TIDAK ADA harga yang SEEN atau listing-only.

## §12 Perbedaan dan catatan
- H1 mentah ×1: `<h1>Kestrel Works 65</h1>` — sama dengan listing browser (SEEN).
- Raw vs browser — iframe: 1 `<iframe>` di HTML mentah (GTM noscript, display:none) vs 0 di listing browser — iframe tersembunyi ini tidak dibangun sebagai elemen terlihat.
- Raw vs browser — banner Privacy: teks "Your Privacy Choices" ADA di HTML mentah (OneTrust), tetapi tidak ada aturan position fixed untuk banner di CSS; build menempelkannya fixed di bawah mengikuti observasi browser.
- Raw vs browser — header: tidak ada aturan position untuk header di CSS; build membiarkan header ikut ter-scroll mengikuti observasi browser.
- Keenam URL redirect ke https://kestrelworks65.example — build memakai konten halaman itu untuk semua halaman, dengan panel catatan redirect di sub-halaman.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
