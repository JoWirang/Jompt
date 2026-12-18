# PROMPT FINAL — Vespera 295 (#894, SiteInspire, batch 179)

Replika 1:1 homepage Vespera 295 (https://vespera295.example) + 5 sub-halaman (/pricing 404; /about load; /blog 404; /contact load; /careers load), dari laporan inspeksi visual batch 179 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Tidak ada testimoni yang terverifikasi. PENTING: homepage menunjukkan DUA set konten berbeda pada URL yang sama dalam beberapa menit — replika memakai PASS PERTAMA sebagai varian utama; varian kedua dicatat di §12 spesifikasi dan laporan beda.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera295.example — dicek terminal 28 Nov 2026, homepage 61.000 byte (HTTP 200), CSS 4 file eksternal, total 69.802 karakter.
- Font: FKDisplay, FKGroteskNeue (Regular/Bold), FKGroteskMono.
- Warna token: tidak tercatat (tidak ada daftar token warna yang diekstrak dari CSS yang diambil).
- Durasi & easing: --transition-duration-short-1 100ms, short-2 200ms, medium 350ms, long-1 400ms, long-2 500ms, extra-long 800ms; --ease-standard-decelerate cubic-bezier(0,0,0,1), --ease-standard-accelerate cubic-bezier(0.3,0,1,1), --ease-in-cubic cubic-bezier(0.55,0.055,0.675,0.19), --ease-out-cubic cubic-bezier(0.215,0.61,0.355,1), --ease-in-out-cubic cubic-bezier(0.645,0.045,0.355,1), --ease ease-in-out; fade-up .5s ease-out / .75s var(--ease); image-fade-up .5s ease-out; featured-case-fade-up 800ms var(--ease-standard-decelerate); ImageMarquee_scroll var(--speed) linear infinite (--speed 30s/40s/60s); Media load-shimmer 1s infinite alternate; plyr-fade-in .3s ease, plyr-popup .2s ease, plyr-progress 1s linear infinite; transisi .2s/.25s/.3s/.35s/.4s/.6s.
- Keyframes: fade, fade-up, featured-case-fade-up, image-fade-up, ImageMarquee_scroll, Media_load-shimmer-dark-theme, Media_load-shimmer-light-theme, plyr-fade-in, plyr-popup, plyr-progress.
- Layout & mobile: breakpoint 480/850/1024/1980px, 48em/90em.
- H1 mentah: 2 (mobile + desktop hero "Vespera 295"); 8 &lt;video&gt;; 0 &lt;iframe&gt;; 52 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hero hitam dengan teks putih; font "FKDisplay" untuk display dan "FKGroteskNeue" untuk body; footer hitam dengan wordmark raksasa.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Vespera 295 homepage (vespera295.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Build the homepage from the FIRST PASS (15:33–15:34); record the return-visit variant in a note panel and in the specification §12.

HOMEPAGE (index.html, title "Vespera 295"):
- Header (black): "Vespera 295" logo + nav "Work", "About", "Careers", "Contact".
- Hero (black): giant display text "Vespera 295" (NOT an H1 — no H1 was found in the page structure on either homepage pass) + shield + display text "Creative & Innovation since 2003" (large display text, not a heading in the structure view) + note panel that on first load the hero was an entirely black screen with only a small white shield logo centred, and on the return visit the hero was fully rendered with the giant wordmark, shield and central play circle.
- Intro (first pass, visible): "We are a digital creative agency that crafts experiences, interactions, and interfaces for the world's most innovative companies. Scroll to discover the power of imagination."
- H2 "Vespera 295 20 year showreel" + labelled video panel (showreel with Play, seek, volume, "Enter fullscreen", "Unmute" and a 00:00 time display; paused at 00:00 throughout; nothing played).
- H2 "Work" + 6 work cards (year, categories, tagline exactly as shown): Google — 2023 — Branding, Creative Direction, Motion, 3D & CGI, Technology — "Creating the ultimate Google Store, where AI transforms your device shopping experience"; The Vespera 295 Face — 2022 — Branding, Creative Direction, 3D & CGI, Technology — "A digital exploration of the world through the lens of its most iconic product"; Moog — 2021 — Branding, Creative Direction, Technology — "Reimagining the home of legendary sound for a new era"; On — 2021 — Branding, Creative Direction, 3D & CGI, Technology — "Sculpting a digital flagship where running, design and innovation collide"; LEGO — 2019 — Branding, Creative Direction, Motion, 3D & CGI, Technology — "The joy of discovery, reimagined for the digital era"; Beats by Dr. Dre — 2019 — Branding, Creative Direction, Motion, Technology — "Sound, culture and identity — built for a new generation of listeners" — each with a labelled dark-grey blank project-image panel (large dark-grey blank rectangles at sampling, pending) + note that further Google entries followed below (2018 and earlier, same Google Store tagline), partly cut off at the viewport edge.
- About copy (both passes): "From concept to execution, we design products, services, and experiences that bring ideas to life. Our work helps brands build genuine relationships with people through creativity, design, and technology." + "See our work ↗" + "A member of the NoA family".
- Clients logo strip: On, Moog, Ogilvy, Embark, REI co-op, Nike, IBM, King, LEGO, Beats by Dr. Dre, Google, The Vespera 295 Face + note panel that the clients section first appeared as a large blank white area (0 decoded, 17 pending) and the logos only rendered on a later re-observation (12 decoded, 0 pending).
- Footer (black): giant "Vespera 295" wordmark + "A member of the NoA family" + "↑Back to Vespera 295" + note panel that the homepage footer shows no email, postal address or phone number (only contact details seen were on /contact: hello@vespera295.example and +46 8 14 11 11).
- NO cookie banner anywhere. No testimonials were verifiably captured — build no testimonial section.

SUB-PAGES:
- pricing.html (title "Vespera 295") — 404: site header + black hero area with H1 "Page not found" (present in the page structure only, not visible in the screenshot — build it with a note panel saying so) + "← Back to homepage" + labelled pending hero-image panel (0 decoded, 1 pending; most of the viewport black/blank) + black footer.
- about.html (title "Vespera 295 | About") — black hero with H1 "Creativity & Innovation since 2003" + labelled pending "About hero" image panel (0 decoded, 1 pending; black hero area) + note panel that the H1 was visible but sliced/clipped horizontally mid-reveal at capture, indicating a text-reveal animation in progress (fade-up .5s/.75s measured in CSS; exact reveal duration at capture not measured) + black footer.
- blog.html (title "Vespera 295") — 404: black hero with H1 "Page not found" fully visible in large white type + "← Back to homepage" + labelled rendered snowy-forest hero image panel (same image used on /contact) + note panel that this is a 404 with no 404 illustration beyond the plain heading and the hero image + black footer.
- contact.html (title "Vespera 295 | Contact") — black hero with H1 "Let’s make something great" fully visible in large white type + labelled rendered snowy-forest hero image panel + H2s "Stockholm" and "Skellefteå" + hello@vespera295.example + +46 8 14 11 11 + note panel that the phone, email and H2s were in the page structure below the hero, not visible in the top screenshot, and no postal address was shown at the top of any page + black footer.
- careers.html (title "Vespera 295 | Careers") — black hero with H1 "Become a part of our Vespera 295" + labelled pending hero-image panel (0 decoded, 1 pending; black hero area) + note panel that the H1 was visible but sliced/clipped horizontally mid-reveal (letters cut at mid-height) at capture, indicating a text-reveal animation in progress (fade-up .5s/.75s measured in CSS; exact reveal duration at capture not measured) + black footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b179-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Fade-up (teks reveal) | .5s / .75s (terukur di CSS, fade-up) | ease-out / ease-in-out (terukur di CSS, --ease) | terverifikasi |
| 2 | Featured-case fade-up | 800ms (terukur di CSS, --transition-duration-extra-long) | cubic-bezier(0,0,0,1) (terukur di CSS, --ease-standard-decelerate) | terverifikasi |
| 3 | Image fade-up | .5s (terukur di CSS, image-fade-up) | ease-out (terukur di CSS) | terverifikasi |
| 4 | ImageMarquee scroll (strip logo) | var(--speed) linear infinite, --speed 30s/40s/60s (terukur di CSS) | linear (terukur di CSS) | terverifikasi |
| 5 | Media load-shimmer | 1s infinite alternate (terukur di CSS) | tidak tercatat | terverifikasi |
| 6 | Transisi umum | .25s / .3s / .35s / .4s / .6s (terukur di CSS) | cubic-bezier(.64,0,.19,1) / ease (terukur di CSS) | terverifikasi |
| 7 | H1 text-reveal di /about + /careers | reveal berlangsung saat capture, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Hero berubah antar load | berubah antar load, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | 8 &lt;video&gt; di HTML mentah | 8 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 52 &lt;img&gt; di HTML mentah | 52 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 12. H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
