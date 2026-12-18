# Prompt Final — Lumen Craft Press (batch 255, #1271, CSSDA)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraftpress.example — dicek terminal 30 Nov 2026, homepage 144.689 byte, CSS 2 file (Webflow CDN), total 268.002 karakter.
- Font: Aeonik (sans) + Aeonik Mono.
- Warna token: latar #0f1010; teks #fafafa / #f4f5f8; abu #c8c8c8, #8a8e97; garis #2a2b2d, #232325.
- Header: .nav2 position:fixed, z-index:100, transition transform .7s cubic-bezier(.16,1,.3,1); backdrop blur 24px.
- Durasi & easing: reveal opacity .7s / transform .9s cubic-bezier(.16,1,.3,1) (delay var(--ra-d): 35ms/70ms + 120ms per tingkat); testi height .9s cubic-bezier(.16,1,.3,1); ra-grain 1.1s steps(6) infinite; ra-sungrain 1.1s steps(1,end) infinite; ra-totop .62s both; nav2Rise .38s var(--nav2-out) both (delay 18ms + 20ms); ra-nudge .6s cubic-bezier(.16,1,.3,1); spin .8s linear infinite.
- Keyframes: nav2Rise, ra-grain, ra-nudge, ra-nudge-flip, ra-sungrain, ra-totop, spin.
- H1: font-size 38px, line-height 44px.
- prefers-reduced-motion: ADA (5 @lumencraftpress) — transisi/animasi dimatikan.
- Raw HTML: 0 `<video>`, 0 `<iframe>`, 1 `<h1>` — sama dengan listing browser.
- Yang BELUM TERAMATI: nilai var(--nav2-out) tidak terdefinisi di file CSS yang terdownload.

## Struktur
- 6 halaman: index (beranda), pricing (404), about, blog, contact (/contact/start-a-project), careers (/contact/join-the-team). Semua halaman berlatar hitam (#0f1010) dengan teks putih (#fafafa).
- Header FIXED di semua halaman (di 404 hanya logo). Footer standar di semua halaman.

## Beranda (urutan)
1. Hero: H1 "Design and technology built for moonshots." + logo klien sebagai nama saja (SiriusXM, Bain Capital, Walmart, Solana, Yahoo Finance, Commvault, Qlik, Coursera, Greystar).
2. H2 "We launch branded experiences that win by design."
3. Selected work — 6 H2 + deskripsi + "View case study": NewLimit. / Iru. / FocusVision. / Joule House. / Atlas. / Double Zero.
4. TESTIMONIALS — carousel 01/05 manual ("Next testimonial"), 5 nama saja + panel "quote text not verified".
5. Footer: "Win by Design™", kolom EXPLORE + GET IN TOUCH, newsletter "Get fuel for thought in your inbox." + "Company email" + "Subscribe" (disabled), "©2026RocketAir LLC. All Rights Reserved."

## Sub-halaman
- pricing: 404 — "404", H1 "This page drifted out of orbit.", "Back to home". Tanpa konten pricing/harga.
- about: H1 "A design and technology studio. With creative fuel to take brands further."; H2 terpotong "Combining human creativity, data‑driven intelligence, and an operating model engineered for efficien" (bangun dari fragmen saja); Overview: Established 2018 / Independently owned; Location Remote / "Founded in New York, found all over."; Team size 20 / "100% senior talent."; logo pengakuan (Webflow Premium Partner, Enterprise; Awwwards; CSS Design Awards; Inc. 5000; Adweek); Leadership: Taylor Rosenbauer (Founder + CEO), Brian Hoff (VP of Design), Theresa Braun (VP of Strategy), Stephanie Curridor (VP of Accounts); Approach 3 H3 (01 ORBIT MODEL, 02 ADAPTIVE TEAMS, 03 DESIGN INTELLIGENCE); FAQs 10 pertanyaan (collapsed, bukan heading); H2 "What's your next mission?" + "Brief us".
- blog: H1 "Fuel for thought."; filter "All 52", "Strategy 8", "Brand 10", "Experience 24", "Research 5", "Studio 5"; "Search the blog"; 17 judul artikel H2 yang tercatat namanya + panel catatan (35 judul lain tidak dikarang).
- contact: H1 "Get in touch."; tab Start a project / Join the crew / Press inquiry / Drop us a note; email hello@lumencraftpress.example (di halaman ini, BUKAN footer); formulir budget (opsi "Under $50k" dst. — OPSI FORMULIR, bukan harga) + tombol "Send brief" (disabled).
- careers: H1 "Get in touch."; formulir + tombol "Submit application" (disabled).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Testimoni hanya nama + panel "quote text not verified". JANGAN membangun H1 di halaman tanpa H1 live. Harga: tidak ada — rentang budget formulir adalah opsi, bukan harga. Literal "USD" tidak dipakai di build (tulis deskriptif bila perlu).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (.nav2 position:fixed, z-index:100, terverifikasi di CSS) | tidak berlaku (header fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Scroll-triggered reveal (opacity .7s, transform .9s cubic-bezier(.16,1,.3,1) var(--ra-d), terverifikasi di CSS) | 0,7 detik (opacity) / 0,9 detik (transform) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 3 | Carousel testimoni (.testi_slides height .9s; cite opacity .35s–.8s, transform .5s–1s; TIDAK auto-advance teramati di browser) | 0,9 detik (height .testi_slides) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 4 | Grain overlay (animation: ra-grain 1.1s steps(6) infinite, terverifikasi di CSS) | 1,1 detik | steps(6) | Terverifikasi |
| 5 | Sun grain (animation: ra-sungrain 1.1s steps(1,end) infinite, terverifikasi di CSS) | 1,1 detik | steps(1,end) | Terverifikasi |
| 6 | Back-to-top (animation: ra-totop .62s both, terverifikasi di CSS) | 0,62 detik | tidak tercatat (hanya "both", easing tidak dinyatakan di CSS) | Terverifikasi |
| 7 | Dropdown nav (animation: nav2Rise .38s var(--nav2-out) both; delay 18ms + 20ms per item, terverifikasi di CSS) | 0,38 detik | tidak tercatat (var(--nav2-out), nilai tidak tercatat) | Terverifikasi |
| 8 | Panah testimoni (animation: ra-nudge .6s cubic-bezier(.16,1,.3,1), terverifikasi di CSS) | 0,6 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 9 | Spinner (animation: spin .8s linear infinite, terverifikasi di CSS) | 0,8 detik | linear | Terverifikasi |
| 10 | prefers-reduced-motion di CSS (ADA — 5 @lumencraftpress prefers-reduced-motion:reduce, terverifikasi) | tidak berlaku (animasi dimatikan: transition none, animation none) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 19/20.

## §12 Perbedaan dan catatan
- VARIAN beranda: keadaan pertama (scroll lambat pertama) memuat bagian "What we do." (H2) + H3 "Branding" / "Websites" / "Digital Products" / "AI Experiences" / "Design Systems", "Why us.", "How we win.", "Our work, recognised.", "Work with us." — setelah Home DAN reload, bagian-bagian itu HILANG dari listing dan tidak pernah terlihat di layar (hero/Selected work/TESTIMONIALS tidak berubah). Build mengikuti keadaan setelah Home/reload (keadaan final yang terverifikasi); keadaan pertama dicatat di sini sebagai varian yang teramati.
- Blog: 17 judul artikel H2 yang tercatat namanya di laporan inspeksi dibangun; 35 judul lainnya tercatat di listing browser tetapi tidak tercantum namanya di laporan inspeksi — tidak dikarang.
- H2 About "Combining human creativity, data‑driven intelligence, and an operating model engineered for efficien" dibangun dari fragmen yang tercatat saja (terpotong di listing).
- Raw vs browser: 0 `<video>` / 0 `<iframe>` di HTML mentah = sama dengan listing browser (terverifikasi terminal).
- Terminal: homepage 144.689 byte; CSS 2 file, total 268.002 karakter (Webflow CDN). Font: Aeonik + Aeonik Mono. Easing tersering cubic-bezier(.16,1,.3,1).
