# Prompt Final — Q'in Meadowbrook Travel (batch 235, #1172)

Situs: https://meadowbrook.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://meadowbrook.example (redirect ke www + /en). TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check.
- Splash layar penuh burgundy + logo profil ratu emas, hilang sendiri setelah ~10 detik; muncul lagi setelah reload dan saat membuka Contact; tidak ada setelah Home.
- Lencana kecil "CSS Design Awards / SITE OF THE DAY" kiri bawah di beberapa screenshot tengah halaman; tidak memblokir konten. Navigasi atas tidak sticky setelah scrolling.
- H1 SEEN "Meadowbrook, thoughtfully yours."; baris live "Now in Meadowbrook 10:20 Espresso time" (kemudian "10:22"); "RATED 5.0 by 2,600+ travellers", "CRAFTED BY LOCALS IN Meadowbrook", "TAILORED TO YOU".
- TIDAK ada harga; TIDAK ada testimoni; footer TANPA email/telepon/alamat.
- 0 video, 0 iframe di listing (7 video mentah). /pricing, /about, /blog, /careers 404 Next.js polos (H1 "404"); /contact REAL (H1 "hello@meadowbrook.example").

## Struktur halaman
- `index.html` — homepage (splash + header + hero H1 SEEN + stats + "Slices of authentic Meadowbrook" + "Meadowbrook is not one feeling" + "Your journey, tailor-made" + "Travel made simple, the Q’in Meadowbrook way." + "From our Journal" + footer; lencana SITE OF THE DAY).
- `pricing.html` — 404 polos (H1 "404" + H2 "This page could not be found.", tanpa header/footer).
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — REAL (splash + H1 "hello@meadowbrook.example" + "WRITE TO US" / "OUR HOME" / "FOLLOW US").
- `careers.html` — 404 yang sama.
- `style.css` — gaya (krem #f2ede4, burgundy #652733, emas #ad8958, teks #203b39).
- `script.js` — catatan (splash disembunyikan saat dimuat — pilihan implementasi).

## Homepage
- Splash burgundy + logo emas; header "Q'in Meadowbrook" + "Destinations", "Journeys", "How it works", "Journal", "About Us", "EN", "Begin your journey" + "Now in Meadowbrook 10:20 Espresso time".
- Hero: kata "SLOW" bergaris luar + H1 SEEN + foto hero membulat (perahu di teluk turquoise, pemuatan pertama) + stats "RATED 5.0 by 2,600+ travellers" / "CRAFTED BY LOCALS IN Meadowbrook" / "TAILORED TO YOU".
- Ringkasan: perjalanan Italia lambat, buatan tangan, dibuat khusus; situs adalah surat cinta untuk Italia.
- H2 "Slices of authentic Meadowbrook" + H3 "Wine & Dine" SEEN, "Secret Coves" SEEN, "Amalfi Dawn", "Renaissance Villas", "Vineyard Trails", "Aperitivo Hours" listing-only (panel catatan).
- H2 "Meadowbrook is not one feeling" + H3 "Secret Coves" SEEN (set kedua), sisanya listing-only (panel catatan).
- H2 "Your journey, tailor-made" listing-only + H3 "Share your dream", "We design your journey", "You travel, beautifully" listing-only (panel catatan).
- H2 "Travel made simple, the Q’in Meadowbrook way." SEEN (panel catatan area sage kosong); H2 "From our Journal" SEEN + H3 "The Art of Slow Travel", "Wine beyond Tuscany", "Amalfi at Dawn" SEEN.
- Footer: "Meadowbrook, thoughtfully yours." (bukan heading) + tautan + "© 2026 Q’in Meadowbrook · A brand of IGR Craving Inc. · All rights reserved." + "Privacy", "Cookie Policy", "Website by netfabrica" + watermark "Meadowbrook".

## Sub-halaman
- /pricing, /about, /blog, /careers: 404 Next.js putih polos — H1 "404" + H2 "This page could not be found.", tanpa header/footer/banner/salinan. Tab title "404: This page could not be found."
- /contact: H1 "hello@meadowbrook.example" SEEN + ringkasan "One name, three ways to find us." + "WRITE TO US" hello@meadowbrook.example + "COPY" + "OUR HOME" (tidak ada teks alamat di viewport atas; alamat "298 Third Ave, Chula Vista, CA" hanya di listing bawah, panel catatan) + "FOLLOW US" Instagram @meadowbrook / Facebook Q'in Meadowbrook / X @meadowbrook / LinkedIn Q'in Meadowbrook. Tab title "Contact | Q'in Meadowbrook".

## Media dan animasi — ringkasan
- Video: 0 di listing; 7 mentah (muted loop playsInline). Iframe: 0 di listing; 0 mentah.
- Animasi teramati browser: splash hilang sendiri; karusel hero berganti gambar antar pemuatan; jam "Now in Meadowbrook" maju 10:20 → 10:22; slide yang dipin bertahan di banyak scroll. Tidak ada durasi dari browser.

## Warna dan tipografi (terukur dari terminal)
- Token: --color-avorio #f2ede4; --color-brunello #652733; --color-notte #203b39; --color-oliva #3f493e; --color-ottone #ad8958; --color-sabbia #d8cbb8. Font: Jost; mollie.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Splash burgundy (page-revealer, hilang sendiri) | ~10 detik (teramati browser) | tidak tercatat | Terverifikasi |
| 2 | Karusel hero (hero-carousel-progress) | 5 detik (var(--interval)=5000ms, terukur di HTML mentah) | linear | Terverifikasi |
| 3 | 7 `<video>` di HTML mentah (muted loop playsinline) | 7 `<video>` di HTML mentah | 7 `<video>` di HTML mentah | Terverifikasi |
| 4 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | Header position:fixed | 0.65s (transisi transform, terukur di CSS) | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 6 | Marquee footer | 60s (footer-marquee, terukur di CSS) | linear | Terverifikasi |
| 7 | prefers-reduced-motion di CSS | ADA (9 aturan) | ADA (9 aturan) | Terverifikasi |
| 8 | Jam "Now in Meadowbrook" maju 10:20 → 10:22 | tidak tercatat (interval tidak terukur) | tidak tercatat | Belum terverifikasi |
| 9 | Karusel yang dipin (slide bertahan di banyak scroll) | tidak tercatat (durasi pin tidak terukur) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 13/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meadowbrook.example — dicek terminal 29 Nov 2026, homepage 197.946 byte, CSS 8 file Next.js, total 60.719 karakter.
- Font: Jost (+ Jost Fallback); mollie (+ mollie Fallback, Times New Roman, serif).
- Warna token: --color-avorio #f2ede4; --color-brunello #652733; --color-notte #203b39; --color-oliva #3f493e; --color-ottone #ad8958; --color-sabbia #d8cbb8.
- Durasi & easing: hero-carousel-progress var(--interval)=5000ms linear forwards (--interval 5000ms di HTML mentah); footer-marquee 60s linear infinite; footer-pulse/header-pulse 2.4s ease-in-out infinite; atlas-compass-in .6s cubic-bezier(.22,1,.36,1); cookie-bar-in .6s cubic-bezier(.22,1,.36,1) both; picto-draw 1.5s cubic-bezier(.65,0,.35,1) + picto-fill .8s ease; header .site-header position:fixed + transisi transform .65s cubic-bezier(.22,1,.36,1); menu open 1300ms / close 1100ms cubic-bezier(0.76,0,0.24,1); .page-revealer position:fixed inset 0 z-index 300; prefers-reduced-motion ADA (9 aturan).
- Layout & mobile: --header-height 72px (96px max-width 899px); --gutter 20px (32px); breakpoint max-width 899px / 599px.
- Yang BELUM TERAMATI: durasi hilang splash (tidak ada di CSS/HTML); interval tick jam "Now in Meadowbrook"; durasi pin karusel; cookie-bar markup tidak ada di HTML mentah.
