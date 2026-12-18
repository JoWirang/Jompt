# PROMPT FINAL — Ridgeline 922 (#775, Lapa, batch 155)

Replika 1:1 homepage Ridgeline 922 (https://ridgeline922.example) + 5 sub-halaman, dari laporan inspeksi visual batch 155 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. TIDAK ADA testimoni di situs ini. Homepage TIDAK ADA H1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline922.example — dicek terminal 28 Nov 2026, homepage 586.132 byte, CSS utama Webflow 92.802 byte + out.css 1.202 byte + 13 blok &lt;style&gt; inline (25.268 karakter), total ~119.275 karakter. CSS balky bundle gagal di-download (404 file-not-found).
- Font: Geist Variable, Geistmono Variable, Suisseintl, Suisseintl Condensed.
- Warna token: #fafafa, #c8c8c8, #0f0f0f, #f7f7f7, #ea384c, #3898ec, #5d6c7b. Sistem hitam-putih-abu-abu.
- Durasi & easing: noise-dist 0.8s steps(3) infinite both; spin 0.75s linear infinite (dan .8s linear infinite spin); transition transform 0.3–0.8s var(--quart-out) / var(--spring-1); clip-path 0.35s / 0.3s var(--quart-out); opacity 0.2–0.5s var(--quart-out). Easing: ease, cubic-bezier(0.25,1,0.5,1), cubic-bezier(0.78,0,0.22,1); --quart-out / --spring-1 adalah variabel kustom (nilainya tidak tercatat di CSS). Ukuran teks tersering: 14px, 18px, 12px, 38px, 32px, 24px. Radius tersering: .13rem, 3px, 50%. Breakpoint Webflow: 479 / 767 / 991px + 768px. prefers-reduced-motion: 0 aturan. position:sticky 6×, position:fixed 10× di CSS.
- 4 &lt;video&gt; di HTML mentah (Vimeo mp4, autoplay, loop, muted, playsinline) — TIDAK terdaftar sebagai elemen video di tampilan browser; 1 iframe (GTM noscript, display:none, bukan konten); 18 "loader" (elemen page_loader_main, fixed, full-screen, z-index 100, dengan progress bar); 0 "cookie".
- 0 H1 di HTML mentah; observasi browser 0 H1; build memakai TIDAK ADA H1 di homepage.
- Folder /tmp/prod1820-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam-putih-abu-abu, display type condensed besar (Suisseintl Condensed), menu vertikal kiri tetap. Radius 3px. Header sticky dengan wordmark di tengah.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Ridgeline 922 homepage (ridgeline922.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Fixed left-hand vertical menu (WORK / SERVICES / ABOUT / BTS), centred "Ridgeline 922" wordmark at the top, and "LET'S TALK" and "MENU" buttons at the top right.
- Full-screen hero carousel (labelled panels, NOT videos — the raw HTML has 4 autoplay muted videos, but the browser observation did not list video elements): slide 01 Haggar "Hidden Seams", slide 02 Dave's Killer Bread "Sit Ups", slide 03 Doritos; each with a large project image panel, the project name at lower left, "PLAY REEL" at lower left, a slide counter "01 … 03" and a pause control at lower centre, and "SCROLL TO EXPLORE" at lower right. Slides auto-advance.
- Three-line statement (H2s): "WE LISTEN.", "WE CREATE.", "WE DELIVER." over a labelled panel noting changing full-bleed project imagery (Doritos dip photography was seen here).
- About introduction, "WE MAKE CREATIVE. SIMPLE." (H2), with a labelled portrait panel and an "ABOUT US" link.
- Work grid, "OUR WORK IS SO GOOD, IT'S PRACTICALLY ILLEGAL." (H2), with project tiles for HAGGAR, DAVE'S KILLER BREAD, DORITOS and VETERANS LAND BOARD, each with a "+" control, and a "VIEW PROJECTS" control.
- Services, "WHAT WE DO" / "OUR APPROACH" (H2s), a numbered accordion-style list — 01 STRATEGY, 02 CREATIVE, 03 PRODUCTION, 04 POST-PRODUCTION, 05 DISTRIBUTION — each with a "+" control and a short description. Only the Strategy description was recorded ("Listening to understand brand, audience and goals."); the other four descriptions are note panels "Description not recorded in the observation report."
- BTS — a labelled behind-the-scenes photographic strip panel (camera operator, clapperboard, crew; the strip moves horizontally).
- SHOWREEL (H2) — a labelled panel of a large still of a man with arms raised in an office, with a central play button and "SHOWREEL" / "2025 SHOWREEL" labelling. NOT a video.
- OUR CLIENTS (H2) — a white-on-black logo grid/marquee including accenture, Adobe, BET, Doritos, Discovery, Edelman, FedEx, GOLDMAN SACHS, HAGGAR, PEPSICO, 7-ELEVEN, Dave's Killer Bread and TOYOTA.
- Footer CTA and footer: heading "Got a vision? We've got caffeine and emotional availability."; "OUR ADDRESS — 400 East Royal Lane, Suite 200, Irving, Texas 75039"; "GET IN TOUCH — hello@ridgeline922.example, 972.869.7778"; "SOCIALS — INSTAGRAM, LINKEDIN, VIMEO, YOUTUBE, FACEBOOK"; and "© Ridgeline 922, 2025".
- NO cookie dialog, NO video, NO iframe anywhere in the build.

SUB-PAGES:
- pricing.html, blog.html, careers.html — IDENTICAL 404 pages: plain black page with a large grey document/exclamation-mark icon (a large "!" panel) centred above the heading and the single line of text "The page you are looking for doesn't exist or has been moved". H2 "Page Not Found". NO H1. No header, navigation, footer, form, price, or link back to the site. Each file carries a note panel stating which page does not exist (pricing / blog / careers).
- about.html — H1 "WE MAKE CREATIVE. SIMPLE." H2s: "WE'VE GOT THE RECEIPTS TO PROVE IT." and "BRANDS WHO SWIPED RIGHT." Black background with large centred white display type; the same fixed left-hand menu (ABOUT shown as active), centred logo and "LET'S TALK" / "MENU" at the top; small decorative "+", circle and dot marks; then two columns of body copy under the "ABOUT US" label (summarised in the spec: founded in 2009, passion project to full-service production company specialising in video; values integrity, imagination and collaboration; awards including Emmys, Communication Arts Annual Awards and Gold Addy's, "more hardware than we have shelf space for"; offer to help brands building a brand or breaking the mould), then the awards heading, then the client-logo marquee (PepsiCo, 7-Eleven, Accenture, Adobe, BET, Doritos, Discovery) and the standard footer. Include a note panel that the page briefly showed only the centred word "PRODUCTIONS" on black before the heading and copy faded in, and a note panel about the layout defect (the fixed left-hand menu overlapping the "WE'VE GOT THE RECEIPTS TO PROVE IT." heading at one scroll position).
- contact.html — H1 "GOT A VISION? WE'VE GOT CAFFEINE AND EMOTIONAL AVAILABILITY." No H2s. Black page; the H1 is large and left-aligned at the top, with the same fixed left menu, centred logo and "LET'S TALK" / "MENU" buttons. Below it, a centred "SEND A MESSAGE" label above a thin rule, then a contact form: "First name" and "Last name" side by side, "Email" full-width, and a tall "Message" field, all as underlined text inputs, with a grey bracketed "[SUBMIT FORM]" button shown as disabled. Below the form are "GENERAL INQUIRIES — hello@ridgeline922.example, 972.869.7778" and "ADDRESS — 400 East Royal Lane, Suite 200, Irving, Texas 75039", followed by the standard footer (the footer CTA line is not repeated as a separate visible block here). Include note panels: the page briefly showed only the centred word "PRODUCTIONS" on black before the heading and form faded in; a Cloudflare "Verifying…" element is present in the page structure at the foot of this page (with Privacy and Help links), but no verification box or challenge was visible on screen during the observation.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b155-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel | hero carousel auto-advance (terverifikasi observasi); 4 <video> di HTML mentah (autoplay, loop, muted, playsinline; Vimeo mp4) | tidak tercatat | terverifikasi |
| 2 | Page loader | elemen page_loader_main ada di HTML mentah (fixed, full-screen, z-index 100); intro hitam "PRODUCTIONS" teramati di browser | tidak tercatat | terverifikasi |
| 3 | Scroll reveal | transition transform 0.3–0.8s var(--quart-out) / var(--spring-1) ada di CSS | var(--quart-out) | terverifikasi |
| 4 | Clip-path reveal | transition clip-path 0.35s var(--quart-out) ada di CSS | var(--quart-out) | terverifikasi |
| 5 | Noise | animation noise-dist 0.8s steps(3) infinite both ada di CSS | steps(3) | terverifikasi |
| 6 | Spin | animation spin 0.75s linear infinite ada di CSS | linear | terverifikasi |
| 7 | Strip BTS / logo klien | strip BTS dan logo bergerak horizontal (terverifikasi observasi); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 8 | Tombol/hover | transition opacity 0.2–0.5s var(--quart-out) ada di CSS | var(--quart-out) | terverifikasi |
| 9 | Showreel | showreel dengan tombol play (terverifikasi observasi); video ke-4 di HTML mentah (autoplay, loop, muted) | tidak tercatat | terverifikasi |
| 10 | Iframe | 1 iframe di HTML mentah (GTM noscript, display:none); bukan iframe konten | tidak tercatat | terverifikasi |
| 11 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |

§8A counts: 11 baris (10V/1B/0X); sel Durasi/Easing terisi: 15. H1 counts: 0/0/1/0/1/0 (index/pricing/about/blog/contact/careers).
