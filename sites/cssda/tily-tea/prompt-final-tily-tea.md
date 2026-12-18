# Prompt Final — Vespera One (batch 233, #1163)

Situs: https://vesperaone.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: TIDAK ada panel pemblokir. Bar pengumuman hijau gelap (teks berputar, 3 teks); header + "Vespera One" + nav 5 item + "Search" / "Log in" / "Open cart"; tombol "Contact Us" mengambang kanan bawah; hero H1 SEEN "Caffeine-Free Herbal Teas for Every Moment" + "SHOP ALL TEAS" / "TAKE THE QUIZ".
- H2 "Best Selling Tea" + 4 produk S$39.00; H2 "Vespera One's Bundles" + 4 bundel; H2 "Why Choose Vespera One?"; H2 "Why Herbal Tea?" (tabel); H2 "What Our Customers Are Saying" + 9 nama saja; H2 "Explore Our Blog" + 2 postingan; H2 "Vespera One's Gift Sets" + 4 set; H2 "Vespera One's Teapots & Teaware" + 4 teko; strip marquee "As seen on" (26 detik) + "The Vespera One promise" (30 detik).
- Footer: "JOIN THE Vespera One COMMUNITY" + H4 SHOP / HELP / VISIT & CONTACT + hello@vesperaone.example + alamat Singapura, TANPA telepon; "© 2026 Vespera One. All rights reserved."; 7 metode pembayaran.
- 0 video; 0 iframe. /pricing /about /blog /careers = 404 bergaya situs (H2 "Sip, Stir, Sparkle", TANPA H1); /contact = error polos (TANPA H1).

## Struktur halaman
- `index.html` — homepage (bar pengumuman + header + hero H1 SEEN + best seller + bundel + why choose + why herbal + ulasan 9 nama + blog + gift set + teko + footer).
- `pricing.html` — 404 bergaya situs (H2 "Sip, Stir, Sparkle" + resep; TANPA H1).
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — halaman error polos ("Something went wrong." + "404 Not Found" + H3 "What happened?" / "What can I do?" + "Return to previous page"; TANPA H1).
- `careers.html` — 404 yang sama dengan /pricing.
- `style.css` — gaya (putih, hijau gelap #2f4a3a).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Bar pengumuman (teks berputar); header + nav; tombol "Contact Us" mengambang; hero H1 SEEN + dua tombol; strip "As seen on" + strip "The Vespera One promise".
- H2 "Best Selling Tea" + 4 produk; H2 "Vespera One's Bundles" + 4 bundel; H2 "Why Choose Vespera One?" + ringkasan; H2 "Why Herbal Tea?" + tabel; H2 "What Our Customers Are Saying" + 9 nama (panel "quote text not verified"); H2 "Explore Our Blog" + 2 postingan; H2 "Vespera One's Gift Sets" + 4 set; H2 "Vespera One's Teapots & Teaware" + 4 teko; footer lengkap.

## Sub-halaman
- /pricing, /about, /blog, /careers: 404 bergaya situs — H2 "Sip, Stir, Sparkle" + resep "Oat-milk Whip - Enjoy it with any blend!" + "Digest Ease - FestiveEdition", "Quiet Bliss - Coconut Refresher", "Golden Shield - Fresh Reset"; area gambar resep = placeholder abu-abu. Tab title "404 Not Found – Vespera One".
- /contact: error polos — "Something went wrong." + "404 Not Found" + H3 "What happened?" / "What can I do?" + "Return to previous page". Tab title "404 Not Found".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 0.
- Animasi teramati browser: rotasi teks bar pengumuman (interval tidak terukur). Loader: tidak ada elemen loader di HTML mentah.

## Warna dan tipografi (terukur dari terminal)
- Font: "Nunito Sans" (body). Warna: hijau gelap #2f4a3a.
- `prefers-reduced-motion`: ADA (5 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee tt-scroll (press 26 detik / promise 30 detik) | 26 detik (press) / 30 detik (promise) | linear | Terverifikasi |
| 2 | Animasi fade-in umum | 0,25 detik | ease | Terverifikasi |
| 3 | Animasi zoom-fade | 1 detik | ease | Terverifikasi |
| 4 | Spinner Shopify (dash/rotator) | 1,4 detik | ease-in-out (dash), linear (rotate) | Terverifikasi |
| 5 | Preloading | 1,5 detik | ease | Terverifikasi |
| 6 | Rotasi pengumuman | tidak tercatat (interval tidak terukur, teramati browser) | tidak tercatat | Belum terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Header position:relative (terverifikasi di CSS) | position:relative | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | prefers-reduced-motion ADA (5 aturan) | ADA (5 aturan) | ADA (5 aturan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vesperaone.example — dicek terminal 29 Nov 2026, homepage 236.303 byte, CSS 10 file (base.css 53.669 byte + tt-base.css 59.271 byte + shopify_v2.css 77.033 byte + lainnya), total 274.613 karakter.
- Font: "Nunito Sans" (body) — `font-family:"Nunito Sans", "Helvetica", Arial, sans-serif`.
- Warna token: hijau gelap `#2f4a3a` (latar strip promise, dari HTML mentah).
- Durasi & easing: marquee `.tt-marquee__track{animation:tt-scroll var(--tt-speed,26s) linear infinite}` (press 26 detik, promise 30 detik, dari atribut inline HTML); variabel `--duration-short: .1s`, `--duration-default: .25s`, `--duration-long: .5s`, `--duration-animate: 1s`; `animation:fade-in var(--duration-default) ease`; `animation:zoom-fade var(--duration-animate) ease forwards`; `animation:preloading 1.5s infinite ease`; spinner `1.4s ease-in-out infinite shopify-dash` + `1.4s linear infinite shopify-rotator`; `animation:jdgm-spin 0.8s infinite linear`; `animation:beat .6s infinite ease`; `animation:animateAmbient 30s linear infinite`.
- Keyframes: acceleratedCheckoutLoadingSkeleton, animateAmbient, animateHeaderLocalization, animateMenuOpen, animateOverlayOpen, appear-down, appear-up, beat, bounce, fade-in, fade-out, loading, preloading, shine, shopify-dash, shopify-rotator, tt-scroll, zoom-fade, zoom-fade-small.
- Layout & mobile: `.header-wrapper{display:block;position:relative;z-index:20}`; tidak ada aturan `position:sticky` untuk header di CSS yang diunduh; tidak ada elemen loader di HTML mentah; 0 video, 0 iframe mentah.
- Yang BELUM TERAMATI: interval rotasi bar pengumuman (JS-driven, tidak ada durasi di CSS); sticky header tidak terverifikasi di CSS (browser teramati sticky — kemungkinan JS).
