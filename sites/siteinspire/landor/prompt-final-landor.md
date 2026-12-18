# PROMPT FINAL — Halcyon Co 70 (#849, SiteInspire, batch 170)

Replika 1:1 homepage Halcyon Co 70 (https://halcyonco70.example) + 5 sub-halaman (semuanya template 404 yang sama), dari laporan inspeksi visual batch 170 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;h1&gt; atau &lt;h2&gt; di homepage (tidak ada H1/H2). JANGAN membangun cookie banner (tidak ada yang tampil).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco70.example — dicek terminal 28 Nov 2026, homepage 74.788 byte, CSS 3 file, total 230.624 karakter.
- Font: Halcyon Co 70 Sans Beta.
- Warna token: #0e1adf (biru); #2831d9; #ecfd01 (kuning); #ffffff; #000000; #1a1a1a; #73859f; #2b333f; #f2f0ec; #ececec; #dbd1c9; #e6e9fb.
- Durasi & easing: transisi all .2s / .25s / .3s / .4s; opacity .1s–1s; background-color 1s; slide-in .6s cubic-bezier(.25,.46,.45,.94); fadeIn 1s linear .1s; JobCard slide-in .3s cubic-bezier(.25,.46,.45,.94); DropdownsMobile fadeIn .4s; swiper-preloader-spin 1s linear infinite; vjs-spinner-spin 1.1s cubic-bezier(.6,.2,0,.8) infinite.
- Layout & mobile: font-size tersering 18px, 24px, 14px, 15px, 16px; radius tersering 8px, 12px, 200px; breakpoint max-width 599 / 767 / 1023 px, min-width 1920 px.
- H1 di HTML mentah: 0 — build mengikuti browser: homepage tanpa H1/H2. 0 &lt;video&gt;; 23 &lt;img&gt;; 0 iframe; 1 "USD" (hanya di blob JSON geolokasi tertanam, bukan copy terlihat); 14 "cookie".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, biru #0e1adf, kuning #ecfd01. Font Halcyon Co 70 Sans Beta / system-ui.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Halcyon Co 70 homepage (halcyonco70.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Halcyon Co 70"; replica navigation links Our work, About, News, Get in touch, Careers.
- Intro: full-screen solid-blue field with giant white "Halcyon Co 70" lettering + note panel "Note: the first viewport on load and after reload is a full-screen solid-blue field with giant white "Halcyon Co 70" lettering — the site's intro/hero treatment, not an error — with no hero photograph or video frame visible in that viewport. The giant "Halcyon Co 70" intro reappeared on reload."
- Hero: display paragraph (NOT an h1 or h2) "BRANDS DESIGNED TO TRANSFORM" + note panel "Note: this page has no H1 or H2 — the large display text above is not marked as an H1 or H2. Headings present were H3/H4 only." Buttons "Play Showreel" and "Our work" + note panel "Note: a "Play Showreel" button is present on the homepage but was not clicked, so no video was observed playing. No video or iframe element was listed on the homepage."
- Sections in order: H3 "Our work" with work list Milan Cortina 2026, Nike Kids, Coty, Citi, Tata Steel, Cargill, Coca-Cola, Uber Eats, Puma + note panel "Note: the work carousel changed slide between successive scroll views without any click (Milan Cortina 2026, then Nike Kids, then further work imagery), with progress bars shown above the carousel. Large work images were repeatedly reported as pending/loading incomplete when sampled — notably the "Milan Cortina 2026" image (1880 × 898) and the "Nike Kids" image (1167 × 649); those images did visibly render in later views."; H3 "What we do" + "Designing brands that earn their place in people’s lives."; H3 "Services" with list Brand Strategy, Brand Identity, Brand Experience, Brand Expression, Brand Management; H3 "News" and H3 "Featured news" with list "Halcyon Co 70’s 2026 Global Brand Agility Index: The brands earning their place in people’s lives", "Introducing Halcyon Co 70’s brand agility framework", "Building brands in the creator economy", "Halcyon Co 70 unveils new brand and strategic vision for Citi", "Halcyon Co 70 x WPP at Cannes 2025"; H3 "Insights & Articles"; H3 "About"; H3 "Get in touch".
- Footer: "Say hello", "New business", "Careers", "Newsroom", "Cookie Settings", "Privacy Notice" + note panel "Note: no cookie banner appeared on the homepage (on first load, during scrolling or after reload) or on any of the five subpages. The footer contains "Cookie Settings" and "Privacy Notice" links, but no banner was shown or dismissed."

SUB-PAGES (pricing.html, about.html, blog.html, contact.html, careers.html — ALL the same 404 template):
- Title blank/empty. Blue-to-white gradient page. H1 "404". Yellow "Go back?" link to index.html. Labelled image panel "Livello" + note panel "Note: the 404 template includes an image with alt text "Livello"; the image itself was not built." Note panel: "Note: this page is a 404 — the page title is blank/empty, there is no H2, and no other content, headings or prices were present. The page has a blue-to-white gradient background. The requested path acquired a trailing slash only; no redirect to a different page or to the homepage was observed. The 404 pages appeared static."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b170-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro biru solid "Halcyon Co 70" | bidang biru solid dengan huruf raksasa "Halcyon Co 70" di viewport pertama saat load dan reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Work carousel auto-advance | tidak tercatat (interval auto-advance tidak tercatat) | tidak tercatat | terverifikasi |
| 3 | Slide-in (CSDetails / SplitTitle) | .6s (terukur di CSS) | cubic-bezier(.25,.46,.45,.94) | terverifikasi |
| 4 | fadeIn | 1s (terukur di CSS) | linear | terverifikasi |
| 5 | JobCard slide-in | .3s (terukur di CSS) | cubic-bezier(.25,.46,.45,.94) | terverifikasi |
| 6 | DropdownsMobile fadeIn | .4s (terukur di CSS) | tidak tercatat | terverifikasi |
| 7 | swiper-preloader-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 8 | vjs-spinner-spin | 1.1s (terukur di CSS) | cubic-bezier(.6,.2,0,.8) infinite | terverifikasi |
| 9 | Transisi all / opacity | .2s / .25s / .3s / .4s (terukur di CSS) | ease-in-out / ease-out | terverifikasi |
| 10 | Halaman 404 statis | tidak ada animasi yang teramati di halaman 404 (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15. H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
