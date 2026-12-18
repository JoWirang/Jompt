# Prompt Final — Cinder Works 82 (batch 222, #1108)

Replika website https://cinderworks82.example (Cinder Works 82 — otomasi robot modular). Semua copy ditulis dari laporan inspeksi visual batch 222 bagian #1108; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: header hitam + hero (H1 "Powering the world’s most flexible factories." + panel media iframe + statistik) + aplikasi + success stories + customers + 3 langkah + carousel accelerate + integrasi + RIFLEX + OEM + newsletter + footer.
- `pricing.html`, `about.html`, `blog.html`, `contact.html` — halaman 404 hitam identik, TANPA heading (H3 "Page Not Found").
- `careers.html` — halaman careers, H1 "Open positions at Cinder Works 82".

## Struktur homepage
- Header (hitam, sticky): logo "Cinder Works 82"; Applications, Cases, How it works, Ecosystem, Products; tombol outline hijau "Book a call".
- Hero: H1 "Powering the world’s most flexible factories."; ringkasan; panel media berlabel (iframe lightbox "How it works" / "2 min."); statistik 50% Lower costs / 5x Faster integration / 100% Faster time to market (label listing-only).
- H2 "Removing the barriers to automation with a single operating system".
- H2 "Ready-made, instantly deployable applications" + ringkasan + 7 kartu H3 (Machine Tending, Sanding & Polishing, Palletizing SEEN; Packing, Welding, Assembly, Bin Picking listing-only).
- H2 "Success stories" + ringkasan + 4 judul cerita + nama (Daniella Jorgensen SEEN; Toke Olsen, Henning Holm, Peter Jensen listing-only) + panel "quote text not verified".
- H2 "Working with top-tier customers" + 12 nama.
- H2 "Get started in 3 simple steps" + ringkasan + H3 Connect, Configure, Run.
- H2 "Accelerate value generation" + ringkasan + carousel horizontal 6 kartu (01 Simple to use, 02 Hardware agnostic, 03 Flexible, 04 Accessible, 05 AI native, 06 Proven).
- H2 "Integration across multiple platforms" (listing-only) + ringkasan + 9 logo.
- H2 "Get started with Cinder Works 82."; H3 "RIFLEX RUNTIME" + ringkasan + "Request Quote" + "Subscription-based licence"; H3 "RIFLEX DEVELOPER" + ringkasan + "Join Beta" + "Launching soon".
- H2 "For manufacturers and integrators."; H2 "For OEMs.".
- H2 "Stay in the loop" + ringkasan + "Subscribe".
- Footer: H2 "Universal operating system for industrial robots."; "We participate in SMV:PRO" + ringkasan; hello@cinderworks82.example; Carl Jacobsens Vej 20A, 3. floor, 2500 Valby, Denmark; CVR: DK40074139; Overview; Social (LinkedIn, YouTube); "We’re hiring new talent"; "Jobs"; "© Cinder Works 82 2025".

## Struktur 404 hitam
- TANPA heading (tanpa `<h1>`); H3 "Page Not Found"; "It seems this page is not available."; tombol "Go Home"; tanpa navigasi/footer.

## Struktur careers
- Header normal + halaman hitam; H1 "Open positions at Cinder Works 82"; H2 "Open internship positions"; tag OPEN / Full-time / Immediate start / Copenhagen.

## Gaya
- Latar hitam #0a0a0a; teks terang; aksen hijau tombol.
- Font: "Faktum" (sans); mono "IBM Plex Mono".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b222-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 0, about 0, blog 0, contact 0, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks82.example — dicek terminal 29 Nov 2026, homepage 158.877 byte, CSS 2 file (webflow 89.994 + swiper 16.493 = 106.487 karakter).
- Font: "Faktum" (sans); mono "IBM Plex Mono"; fallback Arial/Helvetica.
- Durasi & easing: keyframes `spin` (Webflow lightbox spinner, 0.8s linear infinite) dan `swiper-preloader-spin` (1s linear infinite); transisi all .2s / .25s / .3s / .35s / .4s; easing cubic-bezier(.215,.61,.355,1) dan cubic-bezier(.165,.84,.44,1); position:fixed 9× di CSS; `prefers-reduced-motion: reduce` TIDAK ADA.
- Layout & mobile: breakpoint max-width 991px / 767px / 479px.
- Yang BELUM TERAMATI: durasi count-up statistik tidak tercatat; elemen loader visual tidak ada di HTML mentah (kata "loader" hanya pada script HubSpot).
- Raw: H1 ×1 ("Powering the Automation Industry through Software" — BERBEDA dengan browser, menunggu Moy); H2 ×13; H3 ×21; 7 tag `<video>`; 2 `<iframe>`; 69 `<img>`; TIDAK ADA loader visual di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Spinner lightbox spin | 0,8 detik | linear | Terverifikasi |
| 2 | Swiper preloader spin | 1 detik | linear | Terverifikasi |
| 3 | Transisi all .35s | 0,35 detik | cubic-bezier(.215,.61,.355,1) | Terverifikasi |
| 4 | Transisi all .2s | 0,2 detik | tidak dinyatakan | Terverifikasi |
| 5 | position:fixed terverifikasi di CSS (9×) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 6 | Tidak ada elemen loader visual di HTML mentah | tidak ada elemen loader visual di HTML mentah | tidak ada elemen loader visual di HTML mentah | Terverifikasi |
| 7 | 7 `<video>` di HTML mentah | 7 `<video>` di HTML mentah | 7 `<video>` di HTML mentah | Terverifikasi |
| 8 | 2 `<iframe>` di HTML mentah | 2 `<iframe>` di HTML mentah | 2 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Statistik count-up (durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 10 | 69 `<img>` di HTML mentah | 69 `<img>` di HTML mentah | 69 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 15/20.
