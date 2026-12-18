# PROMPT FINAL — Solstice Works 45 (#788, Lapa, batch 158)

Replika 1:1 homepage Solstice Works 45 (https://solsticeworks45.example) + 5 sub-halaman, dari laporan inspeksi visual batch 158 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. TIDAK ADA H1 di halaman mana pun — JANGAN membangun <h1> di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks45.example — dicek terminal 28 Nov 2026, homepage 850.203 byte, CSS 3 file (app.css 54.233 karakter, swiper-bundle.min.css 20.760 karakter, accelerated-checkout-backwards-compat.css 13.812 karakter) + 9 blok &lt;style&gt; inline.
- Font: "Dwight", "DwightCondensed".
- Warna token: #fff, #000, #f6efe4 (krem), #ffd624 (kuning), #9ca3af, #444, #888, #dedede, #DFDFDF, #ECECEC, #ccc, #1A1A1A, #1d1d1d, #666, #007aff.
- Durasi & easing: duration-200/300/500 ada di CSS; transition-duration .15s (5×), .2s, .3s, .5s, 0s; swiper-preloader-spin 1s linear infinite; spin 1s linear infinite; shopify-dash 1.4s ease-in-out infinite; shopify-rotator 1.4s linear infinite; skeleton 4s ease infinite; Swiper autoplay delay 100ms, speed 100ms, loop, fade + crossFade (konfigurasi di HTML mentah). Easing tersering: ease (8×).
- Layout & mobile: grid-cols-1/2, md:grid-cols-2/3/4, lg:grid-cols-2, xl:grid-cols-3; max-w 250px / 400px / full. Breakpoint 640 / 768 / 1024 / 1280 / 1536 / 2000 px. Ukuran teks tersering: 30px, 16px, 22px, 60px, 100px, 195px. prefers-reduced-motion: 1 aturan.
- 0 &lt;video&gt; / 0 &lt;iframe&gt; / 0 H1 di HTML mentah. 8 hit "cookie" (skrip Shopify, document.cookie — bukan dialog). 25 hit "loader" (skrip modul Shopify — bukan elemen loader). 415 hit "swiper" di HTML mentah.
- Folder ~/workspace/b158-work/cek/lift-type/ dihapus setelah build selesai; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem #f6efe4 / putih, teks hitam, aksen kuning #ffd624. Font Dwight / DwightCondensed untuk display dan body.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Solstice Works 45 homepage (solsticeworks45.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. NO &lt;h1&gt; ANYWHERE on this site.

HOMEPAGE (index.html):
- Header/menu: "Solstice Works 45", "Typefaces", "Custom", "In use", "About", "License", "All fonts".
- Hero display text (paragraph, NOT an H1): "Solstice Works 45© IS A FRENCH DIGITAL TYPE FOUNDRY". Intro line: "We design & sell retail and custom typefaces with a french touch."
- Note panel: "On first load the large hero area below the header was blank white, with 1 image pending (1904 × 839 px). After the single reload the hero headline was visible and the image check reported 1 decoded and 0 pending images."
- H3 "FONTS INDEX": grid of 18 typeface cards (labelled panels, NOT images), each with "From €60": "Ace", "Aerobik", "Baste", "Dwight", "Ginka", "Gustavo", "Kaio", "Melun", "Mint Display", "Mint Grotesk", "Ocalie", "Parade", "Plage", "Raïm", "Sans Plomb", "Spinelo", "Tartuffo", "Vroum Gti".
- H2 "Gustavo": "From chunky display to a more text oriented cut, Gustavo is a friendly grotesque full of surprises." Buttons "Get Gustavo" and "Try it".
- H2 "CUSTOM FONTS": "Want your own font?", "Let's talk about it →".
- H2 "IN USE": examples "A very french trip", "La cuisine de Marie", "Tasty stuff - Ginka", "Parade - Le Club", "The new way to travel - Dwight", "Vroom - A retro-futurist ride".
- Newsletter: "Solstice Works 45'S NEWSLETTER", field "Your email", "S'inscrire" / "Subscribe", "I accept the privacy policy" (display only, no form submission).
- Footer: H3 "GENERAL" and H3 "LET'S TALK!"; "© Solstice Works 45 2025", "Terms of sales", "Privacy policy", "hello@solsticeworks45.example", links "Instagram", "Twitter / X", "Behance", "Facebook", "Twitch".
- NO prices other than "From €60" per typeface. NO cookie dialog, NO video anywhere.

SUB-PAGES:
- pricing.html, about.html, blog.html, careers.html — IDENTICAL branded 404 pages: "Page not found (404).", button "Back to home", labelled panel "Small illustration of an upside-down 'L' character with arms and a face." Normal header and footer/newsletter still present. NO H1/H2.
- contact.html — DIFFERENT, unbranded error page: "Something went wrong.", "What happened?", "404 Not Found", "What can I do?", "Return to the previous page." NO Solstice Works 45 header, navigation, newsletter or footer. NO H1/H2.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b158-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Swiper autoplay | autoplay delay 100ms, speed 100ms, loop, fade + crossFade (konfigurasi Swiper di HTML mentah) | fade (crossFade) | terverifikasi |
| 2 | Swiper preloader spin | 1s linear infinite (animation: swiper-preloader-spin di CSS) | linear | terverifikasi |
| 3 | Spinner Shopify (platform) | 1s linear infinite (animation: spin di CSS) | linear | terverifikasi |
| 4 | Shopify dash / rotator (platform) | 1.4s ease-in-out infinite (shopify-dash); 1.4s linear infinite (shopify-rotator) | ease-in-out / linear | terverifikasi |
| 5 | Skeleton loading Shopify (platform) | 4s ease infinite (acceleratedCheckoutLoadingSkeleton; var --shopify-accelerated-checkout-skeleton-animation-duration, 4s) | ease | terverifikasi |
| 6 | Duration classes | duration-200/300/500 ada di CSS | ease (tersering di CSS, 8×) | terverifikasi |
| 7 | Gambar hero pending | 1 gambar pending 1904 × 839 px di load pertama; setelah reload 1 decoded, 0 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Loader | 25 hit "loader" di HTML mentah (skrip modul Shopify); tidak ada elemen loader teramati di browser | tidak tercatat | terverifikasi |
| 9 | Video | 0 &lt;video&gt; di HTML mentah | tidak tercatat | terverifikasi |
| 10 | Cookie | 8 hit "cookie" di HTML mentah (skrip Shopify, document.cookie); tidak ada dialog cookie teramati di browser | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16. H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
