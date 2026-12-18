# Prompt Final — Northbound 13 Microsite (batch 245, #1223)

Situs: https://northbound13.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — homepage yang diambil terminal adalah Form B, lihat §12 spesifikasi).

## Ringkasan
- Homepage: https://northbound13.example — judul "Kiwa Northbound 13 PV Module Reliability Northbound 13".
- DUA BENTUK BERANDA: Form A (2025, terang) diamati penuh selama scroll/Home/reload; Form B (2026, navy gelap) muncul pada pengecekan ulang menit kemudian. BUILD mengikuti Form A; Form B dicatat di §12 spesifikasi untuk Moy.
- Banner cookie SEEN, kiri bawah, fixed (CookieYes, "We value your privacy" dll., tidak pernah ditutup; muncul setelah scrolling/settle).
- Navigasi atas fixed: bar full-width → pill melayang di tengah setelah scroll; tombol back-to-top kecil di kanan bawah footer.
- Form A — H1: "Solar's most trusted benchmark for module reliability." (SEEN).
- Heading: H2 "The Northbound 13: 2025"; H2 "The 2025 Northbound 13 in numbers"; H2 "The 2025 Northbound 13: Inside the results"; H2 "View Top Performers"; H2 "Proven reliability. Independent testing. Trusted results."; H2 "Trusted by the best"; H2 "Voices from the field"; H2 "Become a Kiwa Northbound 13 Premium Partner"; sub-heading listing-only "Test 1", "Test 2", "Test 4".
- Statistik atas (nilai akhir): 48 Manufacturers are listed as Top Performers; 311 BOMs are listed as Top Performers; 87% of manufacturers had at least one PQP failure; 61% of BOMs had at least one PQP failure.
- Produk/layanan: "The 2025 Northbound 13"; "View Top Performers" / database Top Performers yang dapat dicari; "Download the Northbound 13"; "Become a Kiwa Northbound 13 Premium Partner"; "Join Now". Kartu "Proven reliability": "What is the Northbound 13?", "How are Top Performers chosen?", "Why does it matter?", "Who is Kiwa Northbound 13?".
- Harga: tidak ada. Nama testimoni saja: Andrea Viaro, Dr. Sarah Chen, Michael Rodriguez — teks kutipan tidak terverifikasi, tidak dibangun.
- Logo trusted-by: Aikosolar, Astronergy, Canadian Solar, DMEGC, GCL, JA Solar, JinkoSolar, LONGi, Qcells, Risen, Talesun, Trina Solar, Yingli Solar.
- Footer: "388 Devlin Road, Napa, CA 94558"; "hello@northbound13.example"; "© 2025 Northbound 13 LLC ("Kiwa Northbound 13"). All rights reserved."; "Subscribe to Northbound 13 Updates"; "Privacy Statement"; "Terms of Service".
- Video/iframe: 0 video, 0 iframe di listing.
- Kelima sub-halaman: halaman error 404 bergaya Vercel (H1 "404" SEEN + "NOT_FOUND" + "This deployment cannot be found. Please check your URL.").

## Struktur halaman
- `index.html` — beranda Form A (nav pill fixed + hero + The Northbound 13: 2025 + statistik + View Top Performers + Proven reliability + Trusted by the best + Voices from the field + Premium Partner + footer + banner cookie).
- `pricing.html` — halaman error 404 Vercel (H1 "404" + "NOT_FOUND" + "This deployment cannot be found. Please check your URL.").
- `about.html` — halaman error 404 Vercel (sama seperti /pricing).
- `blog.html` — halaman error 404 Vercel (sama seperti /pricing).
- `contact.html` — halaman error 404 Vercel (sama seperti /pricing).
- `careers.html` — halaman error 404 Vercel (sama seperti /pricing).
- `style.css` — gaya (nav pill fixed; hero terang; biru Kiwa).
- `script.js` — catatan.

## Homepage
- Nav pill fixed (logo Kiwa Northbound 13 + "Home", "Northbound 13", "Methodology", "Insights", "About", "Contact" + "Join Our Network") + hero (H1 "Solar's most trusted benchmark for module reliability." + ringkasan + "Download the Northbound 13") + "The Northbound 13: 2025" (H2) + "The 2025 Northbound 13 in numbers" (H2 + 4 statistik) + "The 2025 Northbound 13: Inside the results" (H2) + "View Top Performers" (H2 + database + sub-heading listing-only "Test 1"/"Test 2"/"Test 4") + "Proven reliability. Independent testing. Trusted results." (H2 + 4 kartu) + "Trusted by the best" (H2 + 13 logo) + "Voices from the field" (H2 + 3 nama + panel catatan "teks kutipan tidak terverifikasi") + "Become a Kiwa Northbound 13 Premium Partner" (H2 + "Join Now") + footer + banner cookie fixed.
- Ringkasan: Northbound 13 2025 sebagai benchmark keandalan modul PV, berdasarkan pengujian PQP Kiwa Northbound 13 — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing halaman error 404 Vercel yang sama (H1 "404" + "NOT_FOUND" + "This deployment cannot be found. Please check your URL." + "DEPLOYMENT NOT FOUND" + "Code" "NOT_FOUND" + panel catatan request ID per-kunjungan).

## Media dan animasi — ringkasan
- Video: 0 di listing; 1 mentah (hero-video autoplay muted loop — build mengikuti listing, 0 video). Iframe: 0 di listing; 0 mentah. Gambar: 17 `<img>` mentah.
- Gerakan: empat statistik atas menghitung naik (48 / 311 / 87% / 61% setelah settle); header berubah dari bar full-width menjadi pill melayang saat scrolling; gambar dimuat progresif.
- Loading: hero kanan putih kosong + gambar "Solar Testing Lab" pending; keduanya termuat setelah reload.

## Warna dan tipografi (terukur dari terminal)
- Font: Work Sans.
- Warna: biru #0054c5; navy gelap #072643; biru #0b5fd4; putih #fff; latar terang #f4f6f9 / #f5f7fa.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Navigasi fixed (pill melayang) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Transisi navigasi (.nav-wrapper) | 0,45 detik (transform .45s cubic-bezier(.22,1,.36,1), terverifikasi di CSS) | cubic-bezier(.22, 1, .36, 1) | Terverifikasi |
| 3 | Tombol back-to-top fixed | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | Counter statistik menghitung naik | tidak tercatat (counter menghitung naik teramati di browser; interval/durasi tidak tercatat; tidak ada kode count-up di HTML mentah) | tidak tercatat | Belum terverifikasi |
| 5 | Zoom modal (zoom .3s ease) | 0,3 detik (zoom .3s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 6 | Transisi umum (.3s ease tersering) | 0,3 detik (transition .3s ease, tersering di CSS) | ease | Terverifikasi |
| 7 | 1 `<video>` di HTML mentah vs 0 di listing | tidak berlaku (video autoplay muted loop, terverifikasi di HTML mentah; video tidak terlihat di browser — build mengikuti listing, 0 video) | tidak berlaku (tidak ada video di build) | Terverifikasi |
| 8 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Banner cookie fixed (CookieYes) | tidak tercatat (banner CookieYes fixed teramati di browser; tidak ada aturan position banner cookie di CSS yang diambil) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound13.example — dicek terminal 29 Nov 2026, homepage 37.370 byte (Astro; homepage yang diambil adalah Form B — 2026), CSS 2 file Astro (45.993 karakter; index 25.335, backsheet 20.656) + 1 blok inline `<style>` (4.283 karakter), total 50.276 karakter. CDN bootstrap-icons (library) tidak diunduh.
- Font: Work Sans (`font-family:"Work Sans" sans-serif`; fallback Arial, sans-serif).
- Warna token: biru #0054c5 (aksen utama); navy gelap #072643; biru #0b5fd4; putih #fff; latar terang #f4f6f9 / #f5f7fa.
- Elemen utama: `.nav-wrapper { position:fixed; top:20px; left:50%; transform:translate(-50%); width:95%; max-width:900px; z-index:1000; transition:transform .45s cubic-bezier(.22,1,.36,1), opacity .35s ease; }`; `#back-to-top { position:fixed; bottom:20px; right:20px; width:32px; height:32px; background-color:#bfc0c2; z-index:999; transition:background-color .3s ease; }`; `.modal { display:none; position:fixed; }`; H1 mentah ×4 ("The 2026 PV Module Reliability Northbound 13", "48", "7", "87%"); video mentah 1 (hero-video autoplay muted loop playsinline, sumber /videos/Scorecard_BG_Video.mp4); iframe mentah 0; img mentah 17; CookieYes 3 penyebutan di HTML mentah.
- Durasi & easing: zoom .3s ease (modal, keyframes scale .95→1, opacity 0→1); transisi .2s/.25s/.3s/.35s ease (tersering .3s ease); transform .45s cubic-bezier(.22,1,.36,1) + opacity .35s ease (nav-wrapper); max-height .35s ease; background-color .3s ease (back-to-top); keyframes zoom saja; easing tersering ease ×54.
- Layout & mobile: nav pill fixed lebar 95%, max-width 900px; back-to-top 32px.
- Yang BELUM TERAMATI: durasi/interval counter statistik (tidak ada kode count-up di HTML mentah); aturan position banner cookie di CSS yang diambil; bentuk Form A vs Form B (terminal mengambil Form B).
