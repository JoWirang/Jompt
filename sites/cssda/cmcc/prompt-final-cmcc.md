# Prompt Final — Ridgeline Digital (batch 245, #1225)

Situs: https://ridgelinedigital.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — Webflow).

## Ringkasan
- Homepage: https://ridgelinedigital.example — judul "Ridgeline Digital Global". SEMUA halaman redirect ke versi www.
- Modal "Important Information" SEEN di setiap halaman (tombol "I understand"), tidak pernah ditutup — menutupi sebagian hero/H1 beranda dan atas /about, /contact, /careers.
- Tidak ada banner cookie, sign-in wall, atau bot check yang SEEN. /contact juga punya panel "Important Notice" (peniruan Telegram) di depan modal; iframe reCAPTCHA hanya di listing /contact.
- Header atas fixed (blok logo kiri atas, "Ridgeline Digital Global" tengah atas, hamburger/menu kanan atas).
- H1: "Innovation in blockchain technology" (SEEN sebagian; kanan tertutup modal).
- Statistik hero: "US dollar 250m" (2016), "US dollar 500m" (2019), "US dollar 2.5bn" (2021), "US dollar 6.5bn" (2022) — situs menampilkan literal "USD", dibangun deskriptif per aturan.
- Heading: H2 "Our Thesis"; H2 "Our Core Values"; H2 "A New Asset Class" (pertama SEEN, kedua listing-only); H2 "Investment Approach"; H3 "Token 2049 Singapore" (SEEN); H2 "Next Up"; H3 "Learn more about our funds".
- Produk/layanan: "Venture", "Incubation", "Partnerships", "Digital Asset Funds" (SEEN); tidak ada dana bernama, tidak ada harga.
- Carousel video "1 of 8" + "Token 2049 Singapore" + "Play Video" — 0 video, 0 iframe (panel berlabel, BUKAN pemutar video).
- Footer: "With offices in Asia and North America, get in touch with us at Ridgeline Digital Global"; "North America"; "Toronto"; "Cayman Islands"; "Asia"; "Hong Kong"; "© 2022 Ridgeline Digital Global"; "Site by off brand." Tidak ada email/tel/alamat jalan.
- Testimoni: tidak ada.
- /pricing /blog: halaman 404 (H2 "404" SEEN, tanpa H1). /about: H1 "Our Story & Team" listing-only + "Pioneers of blockchain venture capital" + H2 "Our Story" / "Our Team" (listing-only). /contact: H1 "Contact Ridgeline Digital" listing-only + "Let's Talk" + "Connect with us" + formulir "Full name" / "Email address" / "Message" + reCAPTCHA iframe di listing. /careers: H1 "Working with Ridgeline Digital Global" SEEN sebagian + pekerjaan "Investment Analytics | Intern", "Hong Kong or Toronto" listing-only.
- Reload memulihkan posisi tengah ("Our Core Values"), bukan atas.

## Struktur halaman
- `index.html` — beranda (header fixed + hero + statistik + Our Thesis + Our Core Values + A New Asset Class + Investment Approach + carousel video + Next Up + footer + modal "Important Information").
- `pricing.html` — halaman 404 (tanpa H1; H2 "404" SEEN + teks halaman tidak ditemukan).
- `about.html` — H1 "Our Story & Team" listing-only + "Pioneers of blockchain venture capital" + pernyataan misi + H2 "Our Story" + "Our Team" (listing-only).
- `blog.html` — halaman 404 (tanpa H1; H2 "404" SEEN + teks cannot-be-found).
- `contact.html` — H1 "Contact Ridgeline Digital" listing-only + "Let's Talk" + "Connect with us" + formulir "Full name" / "Email address" / "Message" + reCAPTCHA iframe di listing + panel "Important Notice" di depan modal.
- `careers.html` — H1 "Working with Ridgeline Digital Global" SEEN sebagian + copy pengantar + pekerjaan "Investment Analytics | Intern", "Hong Kong or Toronto" listing-only.
- `style.css` — gaya (header fixed; hero putih; gradien biru).
- `script.js` — catatan.

## Homepage
- Header fixed (blok logo + "Ridgeline Digital Global" + hamburger/menu) + hero (H1 "Innovation in blockchain technology" SEEN sebagian + ringkasan + statistik US dollar 250m/500m/2.5bn/6.5bn) + "Our Thesis" (H2) + "Our Core Values" (H2) + "A New Asset Class" (H2) + "Investment Approach" (H2 + "Venture", "Incubation", "Partnerships", "Digital Asset Funds") + carousel video (panel berlabel "1 of 8" + "Token 2049 Singapore" + "Play Video") + "Next Up" (H2) + "Learn more about our funds" (H3) + footer + modal "Important Information" ("I understand").
- Ringkasan: salah satu perusahaan venture-capital pertama di Asia yang fokus hanya pada teknologi blockchain, memberdayakan perusahaan aset digital tahap awal — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /blog: masing-masing halaman 404 (tanpa H1; H2 "404" SEEN + teks halaman tidak ditemukan).
- /about: H1 "Our Story & Team" listing-only + "Pioneers of blockchain venture capital" + pernyataan misi + H2 "Our Story" + "Our Team" (listing-only).
- /contact: H1 "Contact Ridgeline Digital" listing-only + "Let's Talk" + "Connect with us" + formulir "Full name" / "Email address" / "Message" + iframe reCAPTCHA di listing + panel "Important Notice" (Telegram) di depan modal.
- /careers: H1 "Working with Ridgeline Digital Global" SEEN sebagian + copy pengantar + "Investment Analytics | Intern", "Hong Kong or Toronto" listing-only.

## Media dan animasi — ringkasan
- Video: 0 di listing; 1 mentah (hero-scale autoplay muted loop — build mengikuti listing, 0 video). Iframe: 0 di listing; 0 mentah. Gambar: 62 `<img>` mentah.
- Gerakan: kotak/kubus gradien biru di hero dan "Our Core Values" muncul di posisi/susunan berbeda antar screenshot; ikon chevron ke bawah; area video "1 of 8". Tidak ada durasi yang dinyatakan.
- Loading: pemuatan awal dan reload pertama menunjukkan layar putih kosong dengan kotak/blok gelap kecil di tengah sebelum konten muncul.

## Warna dan tipografi (terukur dari terminal)
- Font: Ppneuemontreal.
- Warna: navy gelap #13263a; biru Webflow #3898ec; putih #fff; hitam #000.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Navigasi fixed (.nav-wrapper) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Modal "Important Information" (keyframes popup) | tidak tercatat (keyframes popupMoveIn/popupOpacityIn ada di CSS tanpa nilai durasi; modal tidak pernah ditutup) | tidak tercatat | Belum terverifikasi |
| 3 | Spinner loader (spin .8s linear) | 0,8 detik (spin .8s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Transisi umum (all .2s) | 0,2 detik (all .2s cubic-bezier(0,0,0.2,1), terverifikasi di CSS) | cubic-bezier(0, 0, 0.2, 1) | Terverifikasi |
| 5 | Kubus gradien biru bergerak | tidak tercatat (kubus gradien biru bergerak antar screenshot; durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 6 | 1 `<video>` di HTML mentah vs 0 di listing | tidak berlaku (video hero-scale autoplay muted loop, terverifikasi di HTML mentah; video tidak terlihat di browser — build mengikuti listing, 0 video) | tidak berlaku (tidak ada video di build) | Terverifikasi |
| 7 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 8 | prefers-reduced-motion di CSS | ADA (1 penyebutan di CSS; aturan #popup — animation none) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |
| 9 | Carousel video "1 of 8" | tidak tercatat (carousel "1 of 8" teramati di browser; interval autoplay tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 10 | Transisi height .6s | 0,6 detik (height .6s cubic-bezier(.77,0,.175,1), terverifikasi di CSS) | cubic-bezier(.77, 0, .175, 1) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 12/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgelinedigital.example — dicek terminal 29 Nov 2026, homepage 118.164 byte (Webflow), CSS 3 file (173.130 karakter; Webflow shared 154.300, Swiper 16.493, youtube-lite-embed 2.346) + 12 blok inline `<style>` (13.638 karakter), total 186.768 karakter.
- Font: Ppneuemontreal (font-family:Ppneuemontreal, sans-serif; fallback Helvetica Neue, Helvetica, Ubuntu, Segoe UI, Verdana, sans-serif).
- Warna token: navy gelap #13263a; biru Webflow #3898ec; putih #fff; hitam #000; abu #ccc / #333 / #ddd.
- Elemen utama: `.nav-wrapper { z-index:100; width:100%; position:fixed; inset:2em 0% auto; }`; `.fp__nav--wrapper.sticky__wrap { max-height:20em; position:sticky; }`; H1 mentah ×1 ("Innovationin blockchaintechnology"); video mentah 1 (hero-scale playsinline loop muted autoplay, sumber https://ridgelinedigital.example); iframe mentah 0; img mentah 62; literal "USD" ×5 di HTML mentah ("USD250m", "<USD30m", "USD300m").
- Durasi & easing: spin .8s linear infinite (loader 40px); swiper-preloader-spin 1s infinite linear; keyframes popupMoveIn / popupOpacityIn / popupOpacityOut / popupOut (ada di CSS tanpa shorthand animation yang memakai durasi); transisi all .2s cubic-bezier(0,0,0.2,1); all .45s cubic-bezier(.455,.03,.515,.955); height .6s cubic-bezier(.77,0,.175,1); opacity .6s cubic-bezier(.86,0,.07,1); all .6s; .3s opacity; background-color .725s; easing tersering linear ×15.
- Layout & mobile: nav-wrapper fixed inset 2em dari atas.
- Yang BELUM TERAMATI: durasi animasi modal popup (keyframes ada, shorthand tidak ada di CSS yang diambil); durasi rotasi kubus gradien biru; interval autoplay carousel video; penyebab posisi tengah setelah reload.
