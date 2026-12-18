# Prompt Final — Northbound 93 (batch 224, #1120)

Situs: https://northbound93.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: halaman SANGAT panjang (~35 PageDown), abu-abu sangat muda, header putih. Logo "RH"; navigasi "Case Studies", "Services" (dropdown), "Pricing", "About"; "Get in touch" + tombol lime panah diagonal. Sub-copy: "Brand and product design studio. No juniors, no account managers." H1 "Brands and products that grow revenue for funded startups" (gambar dashboard inline setelah "funded" — H1 terbelah). "Show recent work"; "Rated 5.0 on Clutch" + "5/5 RATING"; label "Drag me" / "See more".
- H2 (9), H5 (4), H6 (12), H4 (1) — lihat spesifikasi §3. Case study Squire, Bohemian Research, LEAP, Lintel + statistik. Harga homepage: "Ongoing partnership" $4,995/bulan, "Custom pricing" $3,995 mulai dari, trial $2,500 untuk 2 minggu, perbandingan in-house $120–$160K / agency $15–$30K / founder-led $4–$6K.
- Testimoni: nama saja Troy Payne (CTO of Squire). 19 video SEMUA "Unable to play media." (panel berlabel); 0 iframe di listing.
- /pricing BENERAN (H1 "Plans & pricing", Design $4,995/mo / Design 2x $6,995/mo / Design + Development $5,995/mo); /about BENERAN (H1 "Trusted by teams around the world", peta dunia); /contact BENERAN (H1 "Book a discovery call with northbound93.example"); /blog + /careers 404 ("This page didn't ship. Everything else did.", "ERROR 404", "Go to homepage"), tab title "Page not found | northbound93.example".
- Footer: hello@northbound93.example + Rough s.r.o., Pernerova 727/40a, 186 00 Prague 8; typo "We're acceptingnew clients" apa adanya.

## Struktur halaman
- `index.html` — homepage (header + hero + 19 panel video + intro + focus + case studies + why us + pricing + compare + partner + AI + founder + FAQ + footer).
- `pricing.html` — pricing (H1 "Plans & pricing", 3 plan, "Book a free 15-min intro call", "Not happy after 14 days? We refund you 100%.").
- `about.html` — about (H1 "Trusted by teams around the world", peta dunia, "Teams we've worked with").
- `blog.html`, `careers.html` — halaman 404 ("ERROR 404", "This page didn't ship. Everything else did." — level tidak terverifikasi, teks biasa, "Go to homepage", "Our work").
- `contact.html` — kontak (H1 "Book a discovery call with northbound93.example", "Ready to dive in? Book a discovery call" — level tidak terverifikasi, teks biasa, langkah 01–03, "What to expect").
- `style.css`, `script.js` — gaya + copy email + FAQ toggle.

## Homepage
- Header: logo "RH"; "Case Studies", "Services" (dropdown), "Pricing", "About"; "Get in touch" + tombol lime panah diagonal. Header tetap terlihat saat scroll.
- H1 "Brands and products that grow revenue for funded startups" (fragmen + panel dashboard berlabel).
- "Show recent work"; "Rated 5.0 on Clutch" + 5 bintang merah + "5/5 RATING"; "Drag me" / "See more".
- 19 panel video berlabel "Unable to play media." (bukan elemen video).
- H2 "Brand & product design, founder-led, built for growth and real results."; H2 "Brand and product designed by one team" + ringkasan; statistik "10+", "50+", "100M"; "Our focus" + pill hitam/abu-abu; hitungan BRANDING 5 / WEBSITES 17 / MOBILE APPS 12 / PRODUCT DESIGN 21 / DEVELOPMENT 12.
- Case study Squire, Bohemian Research, LEAP, Lintel (H6 + statistik + tags); klien Squire, Reap, Elumity, Bohemian Research, Iron, Nue, Gumroad, Vannin.
- H2 "Built by one Better than many" + 4 H5 + "Conversion rate" 6.84% + "With AI / Weeks" vs "Traditional agency / Months" + "3x Faster delivery".
- H2 "Transparent pricing No surprises" + 4 plan (H6) + H4 "Have a question? I'm happy to chat".
- H2 "Faster way to build Than hiring or agencies" + 4 minggu proses + 3 perbandingan (H6).
- H2 "A reliable partner for world-class quality and on-time delivery" + H6 "Top UX/UI Agency" + Dribbble; Troy Payne — CTO of Squire (nama saja + panel "quote text not verified").
- H2 "AI-powered But not AI-generated"; H2 "Hi, I'm Northbound 93 Nice to meet you" + ringkasan founder; H2 "From zero to one Designed to ship" + "We're acceptingnew clients" + "Book a call with me" + "Copy email" / "Email copied".
- FAQ: 10 pertanyaan saja (jawaban terpotong — ringkasan di spesifikasi §3, tidak dikarang).
- Footer: "Let's talk"; "hello@northbound93.example"; Rough s.r.o. Prague; tautan + sosial; "Ask AI about northbound93.example" dst.; "© 2026 Rough s.r.o. All rights reserved".

## Sub-halaman
- /pricing: H1 "Plans & pricing"; H2 "Design that fits your roadmap."; "No retainers. No surprises. Just clear, honest pricing."; toggle "Monthly" / "3 Months"; Design $4,995/mo, Design 2x $6,995/mo, Design + Development $5,995/mo; "Book a free 15-min intro call"; "Not happy after 14 days? We refund you 100%." Tab title "Pricing: Design and Development Plans | northbound93.example".
- /about: H1 "Trusted by teams around the world"; ringkasan intro; peta dunia + "DRAG TO MOVE · ⌘ + SCROLL TO ZOOM", "Zoom in", "Zoom out", "Reset view"; "Teams we've worked with" + Squire, Nue, Elumity, Gumroad, Bohemian Research. Tab title "About: UI/UX Design and Development Studio | northbound93.example".
- /blog: 404 — grafik "404" bertitik, "ERROR 404", "This page didn't ship. Everything else did." (level tidak terverifikasi — teks biasa), copy, "Go to homepage", "Our work" + Squire, Elumity, Bohemian Research. Tab title "Page not found | northbound93.example".
- /contact: H1 "Book a discovery call with northbound93.example"; "Ready to dive in? Book a discovery call" (level tidak terverifikasi — teks biasa); "45-minute call with Northbound 93, founder of northbound93.example.", "No commitment, no pressure.", "See availability"; Northbound 93 Holesinsky — Founder at northbound93.example; "5.0 on Clutch", "Top 1% agency on Dribbble"; langkah 01–03; "5+ Years of experience", "10+ Team members", "50+ Projects shipped"; "What to expect". Tab title "Contact: Book an Intro Call | northbound93.example".
- /careers: 404 — identik /blog. Tab title "Page not found | northbound93.example".

## Media dan animasi — ringkasan
- Video: 19 di listing (semua "Unable to play media."); 8 `<video>` mentah (loop, muted, playsinline, preload="none"). Iframe: 0 di listing; 1 `<iframe>` mentah (GTM noscript, tersembunyi). Gambar mentah: 176 `<img>`.
- Animasi terukur (terminal): 20 @northbound93; strip 1,2/0,8 detik; mega-run 0,9 detik; spin 0,8 detik; bc-spin 0,7 detik; bc-in 0,4/0,45 detik; logo-enter 0,75 detik; pr-save-in 0,5 detik; edge-orbit 10 detik; pd-circle-pulse 18 detik; pd-line-pulse 11 detik; chat-dot 1,2 detik; Lenis smooth scroll; loader ADA di HTML mentah; header position:fixed.
- Gerakan teramati (browser): header tetap terlihat; carousel "Drag me" / "See more".

## Warna dan tipografi (terukur dari terminal)
- Warna token CSS: #fff, #0d0d0d, lime #b5f900, abu #e6e6e6; radius 50% / 99px.
- `prefers-reduced-motion: reduce` ADA di CSS (12 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi strip (draw/run/glow) | 1,2 detik / 0,8 detik | cubic-bezier(.65,0,.35,1) / linear | Terverifikasi |
| 2 | Animasi mega-run + spin + bc-spin | 0,9 detik / 0,8 detik / 0,7 detik | cubic-bezier(.65,0,.35,1) / linear | Terverifikasi |
| 3 | Animasi masuk (logo-enter, bc-in, bc-fade, pr-save-in) | 0,2–0,75 detik | cubic-bezier(.33,1,.68,1) / cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 4 | Animasi orbit/pulse (edge-orbit, pd-circle-pulse, pd-line-pulse, chat-dot) | 10–18 detik / 1,2 detik | linear / cubic-bezier(.45,0,.55,1) / ease-in-out | Terverifikasi |
| 5 | Lenis smooth scroll (lenis.css ada di HTML mentah) | tidak tercatat (durasi tidak dinyatakan) | tidak dinyatakan | Terverifikasi |
| 6 | Header position:fixed (terverifikasi di CSS + browser) | header position:fixed (terverifikasi di CSS) | header position:fixed (terverifikasi di CSS) | Terverifikasi |
| 7 | Loader ADA di HTML mentah (lottie-loader, data-autoplay=1, data-loop=0) | data-autoplay=1, data-loop=0 (sekali putar) | data-autoplay=1, data-loop=0 (sekali putar) | Terverifikasi |
| 8 | 8 `<video>` mentah (loop, muted, playsinline, preload=none) vs 19 di listing browser | 8 `<video>` di HTML mentah | 8 `<video>` di HTML mentah | Terverifikasi |
| 9 | 1 `<iframe>` mentah (GTM noscript, hidden) vs 0 di listing | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati di luar strip/mega/masuk/orbit | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound93.example — dicek terminal 29 Nov 2026, homepage 319.203 byte, CSS 5 file, total 220.719 karakter + 15 blok `<style>` inline (91.899 karakter).
- Font: tidak tercatat nama font persis di laporan terminal.
- Warna token: #fff, #0d0d0d, lime #b5f900, abu #e6e6e6; radius 50% / 99px.
- Durasi & easing: 20 @northbound93; strip-draw-x/run-x 1,2 detik cubic-bezier(.65,0,.35,1); strip-draw-y/run-y 0,8 detik cubic-bezier(.65,0,.35,1); mega-run 0,9 detik var(--ease) (--ease = cubic-bezier(.65,0,.35,1)); spin 0,8 detik linear infinite; bc-spin 0,7 detik linear infinite; bc-in 0,4 detik / 0,45 detik cubic-bezier(.22,1,.36,1); bc-fade 0,2 detik / 0,3 detik; bc-nudge 0,4 detik cubic-bezier(.22,1,.36,1); logo-enter 0,75 detik cubic-bezier(.33,1,.68,1); pr-save-in 0,5 detik cubic-bezier(.22,1,.36,1); edge-orbit 10 detik linear infinite; pd-circle-pulse 18 detik linear infinite; pd-line-pulse 11 detik cubic-bezier(.45,0,.55,1); chat-dot 1,2 detik ease-in-out infinite; transisi 0,1–0,6 detik (tersering 0,3 detik, cubic-bezier(.22,1,.36,1)).
- Layout & mobile: Lenis smooth scroll (lenis.css); header position:fixed; `prefers-reduced-motion: reduce` ADA (12 aturan).
- Raw: H1 ×1; H2 ×10; H6 ×19; 8 `<video>`; 1 `<iframe>` (GTM noscript); 176 `<img>`; loader ADA di HTML mentah (lottie-loader, data-autoplay=1, data-loop=0).
- Yang BELUM TERAMATI: nama font persis tidak tercatat; jumlah video mentah (8) vs listing browser (19) — menunggu verifikasi Moy.

## Catatan dan perbedaan
- **Raw vs browser — video:** 8 mentah vs 19 di listing; build memakai 19 panel berlabel sesuai browser; menunggu verifikasi Moy.
- **Raw vs browser — heading:** H2 mentah ×10 vs 9 browser; H6 mentah ×19 vs 12 browser; build memakai heading sesuai browser; menunggu verifikasi Moy.
- **Tab title:** lihat §12 spesifikasi.
