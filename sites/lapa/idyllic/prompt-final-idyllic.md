# PROMPT FINAL — Kestrel Works 59 (#752, Lapa, batch 151)

Replika 1:1 homepage Kestrel Works 59 (https://kestrelworks59.example) + 5 sub-halaman, dari laporan inspeksi visual batch 151 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — tidak ada testimoni di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks59.example — dicek terminal 28 Nov 2026, homepage 115.677 byte, CSS utama main.min.css 306.298 karakter + fullscreen-nav.css 7.841 karakter, total 314.137 karakter (WordPress).
- Font: Aktiv Grotesk (body) + Denton Condensed Light (heading) + CCS Belvare, Marthi-Regular, Kafka Display, roc-grotesk.
- Warna token: #f4ece6 (krem), #c03441 (merah), #31131b (marun gelap), #85a6d7, #d89cc6, #59152c.
- Durasi & easing: transition 0.05s–3s (tersering 0.35s / 0.5s ease); marquee 70s / 90s / 120s / 240s linear infinite; spin 4.5s linear infinite; fade-up 0.5s ease-out; slide-in/slide-out 0.5s ease-in-out; up-down 2s ease-in-out infinite; tilt-n-move-shaking 0.1s–0.4s. Easing tersering: ease (48×), lalu ease-out (5×), ease-in-out (5×).
- Breakpoint: max-width 1800 / 1600 / 1500 / 1400 / 1200 / 1024 / 991.98 / 767.98 / 575.98 / 460 px. Radius tersering: 2px. prefers-reduced-motion: 0 aturan.
- H1 "Design & Marketing Agency in New Plymouth & Napier" ADA di HTML mentah dengan class "visually-hidden" — tidak terlihat di browser, TIDAK dibangun sebagai H1 terlihat.
- 3 <video> di HTML mentah (autoplay, loop, muted, playsinline; class "header__video-bg" dan "footvideo") TIDAK terlihat di browser; TIDAK dibangun sebagai video.
- Folder /tmp/idyllic-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem #f4ece6, teks marun gelap #31131b, aksen merah #c03441 dan merah muda #d89cc6. Heading Denton Condensed Light uppercase. Dialog warning marun dengan border merah. Marquee merah dengan teks krem.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Kestrel Works 59 homepage (kestrelworks59.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Fixed centred warning dialog (NOT a cookie dialog; NOT dismissed in the observation), exact text: "WARNING! THE CONTENT OF THIS WEBSITE MAY CONTAIN SOME MATERIAL THAT COULD CAUSE AN INCONVENIENT TRUTH – SIDE EFFECTS MAY INCLUDE GENUINE MARKETING ADVICE AND BUSINESS DISRUPTION. PROCEED WITH CAUTION." Buttons "UNDERSTOOD" and "I WANT MY MUMMY" (buttons close the dialog in the replica).
- Header: logo "Kestrel Works 59." left, "Open Menu" hamburger button right. Menu collapsed; the button shows the menu links from the page extract (Home, Portfolio, Services, Facilitation, About, Merch, Blog, Contact).
- NO visible H1 anywhere on the homepage. Hero: alt text "DARE TO DISRUPT", H2 "HERE FOR THE DISRUPTION", text "We’re a disruptive design & marketing studio based in Taranaki — with a second studio in Napier." and "Disruptive design & marketing studio". Labelled note panel about the 3 video elements in raw HTML (not seen in browser). NO &lt;video&gt; tag.
- Clients section (label "OUR CLIENTS", not an H2) with the client names exactly as listed in the spec.
- "THIS IS Kestrel Works 59" (H2) / "We dare to be" (H2) with the two descriptive sentences from the spec.
- "OUR SERVICES" (H2) with intro "From branding and websites to marketing and motion — we build" and the 6 services.
- "FEATURED WORK" (H2) with the 6 work names and a "VIEW PROJECT" link.
- "OUR TEAM" (H2) with "Our disruptive little dream team." and the first distinct team names.
- "OUR MUSINGS" (H2) with the 5 article titles (H4) and "READ MORE" links.
- "Let’s get the — party started!" (H2) with "GET IN TOUCH" link to contact.
- Footer: newsletter block "ENTER: YOUR EMAIL EXIT: BRAINWASHED" with Name/Email fields and "Subscribe" button, "Disruptive Design Studio ©", "Head Office 220 Devon Street East New Plymouth, NZ", "06 242 1120", "hello@kestrelworks59.example", "Located in Taranaki, Napier, and Whanganui", "Servicing across NZ and AU". Note: the homepage footer was not seen visually (covered by the warning dialog); this footer text comes from the sub-page extracts.

SUB-PAGES:
- pricing.html — NO H1. H2 "Our Services" + the two intro paragraphs from the spec. Form section H2 "Kestrel Works 59 Pricing Guide", text "We wouldn’t invite ourselves into your home, but we will invite ourselves into your inbox.", fields "Full Name", "Email", "Business", button "DOWNLOAD", plus a note panel stating no prices were shown and pricing is gated by the form. Same footer.
- about.html — NO H1. Pink/red marquee strip "BRAND — WEBSITE DEVELOPMENT — MARKETING — VIDEOGRAPHY" repeated (animation marquee 90s linear infinite). H2 "OUR PEOPLE" + the two intro paragraphs. Note panel with the team group-photo alt text. Same footer.
- blog.html — NO H1, NO H2 at top. Pink banner "OUR MUSINGS" + note panel about the blank maroon area/pending image. The 6 article titles (H4) + pagination "1, 2, Next Page »". Same footer.
- contact.html — H1 "CONTACT", H2 "Please fill the form below to get in touch", H4 "LET US ROCK YOUR SOCKS OFF", phone "06 242 1120", email "hello@kestrelworks59.example", address "220 Devon Street East, New Plymouth NZ", note panel that the form field labels were not recorded. Same footer.
- careers.html — H1 "Careers", intro paragraph, H3 "Senior Graphic Designer", the two job-intro paragraphs. Footer with the newsletter block ONLY (no address block, as in the extract).

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b151-base" exactly once in style.css. Warning dialog buttons close the dialog via script.js. Marquee uses animation marquee 90s linear infinite.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero | animation fade-up 0.5s forwards ease-out ada di CSS | ease-out | terverifikasi |
| 2 | Header (sticky) | sticky tidak terkonfirmasi penuh (terverifikasi observasi) | tidak tercatat | BELUM terverifikasi |
| 3 | Warning dialog | dialog fixed terlihat di browser, menutupi halaman (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Marquee | animation marquee 70s / 90s / 120s / 240s linear infinite ada di CSS | linear | terverifikasi |
| 5 | Video | 3 <video> di HTML mentah (autoplay, loop, muted, playsinline); tidak terlihat di browser | tidak tercatat | tidak terverifikasi |
| 6 | Gambar gagal load | gambar gagal load / pending di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Tombol/hover | transition all 0.3s / 0.5s ease ada di CSS | ease | terverifikasi |
| 8 | Menu fullscreen | animation slide-in / slide-out 0.5s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 9 | Animasi spin (CSS) | animation spin 4.5s linear infinite ada di CSS | linear | terverifikasi |
| 10 | Footer homepage | tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 13. H1 counts: 0/0/0/0/1/1 (index/pricing/about/blog/contact/careers).
