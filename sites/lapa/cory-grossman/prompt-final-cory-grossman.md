# PROMPT FINAL — Beacon Labs 96 (#834, Lapa, batch 167)

Replika 1:1 homepage Beacon Labs 96 (https://beaconlabs96.example) + 5 sub-halaman (SEMUA 404 custom hitam yang sama), dari laporan inspeksi visual batch 167 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;video&gt; (11 &lt;video&gt; di HTML mentah tidak teramati di browser — "Main Video Thumbnail" dibangun sebagai panel berlabel). TANPA harga, TANPA cookie banner, TANPA testimonial.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs96.example — dicek terminal 28 Nov 2026, homepage 252.370 byte, 3 file CSS Next.js (10.031 + 30.966 + 2.212 byte) + CSS Typekit (30.081 byte).
- Font: "bembo-book-mt-pro", "forma-djr-display", "nautica", "neue-haas-grotesk-display", "neue-haas-grotesk-text", "orpheus-pro-condensed", "orpheuspro", "r41-alfabeta-16", "r41-alfabeta-72".
- Warna token: hitam #111 / #000; hijau #87cd9b; kertas #f2f2f2.
- Durasi & easing: animation page_flicker 1s infinite; animation page_mediaLoader 4s linear infinite (2×); transition transform .15s ease. Easing: linear (4×), ease (1×). Keyframes: page_flicker, page_mediaLoader.
- Layout & mobile: breakpoint max-width 600 (12×), max-width 1024 (7×); radius 200px, 50%; ukuran teks 8px (satu-satunya yang terekstrak); prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 1 — "Creating for a higher purpose"; browser membaca H1 "CREATIVE DESIGNER + DEVELOPER" ("CREATIVE DESIGNER" tidak ada di HTML mentah — dirender JS); build mengikuti browser. 11 &lt;video&gt; di HTML mentah (autoplay playsinline loop muted, poster Storyblok) — tidak teramati di browser, tidak dibangun sebagai video. 0 &lt;iframe&gt;, 0 "USD" di HTML mentah.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Kertas (#f2f2f2) dengan teks hitam (#111) dan aksen hijau (#87cd9b); halaman 404 hitam penuh; tipografi forma-djr-display untuk display, neue-haas-grotesk untuk teks.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Beacon Labs 96 homepage (beaconlabs96.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Intro loader: pale full-screen "Beacon Labs 96" + "© 2025" covering the page briefly, then lifting (script.js hides it after a short delay).
- Header: logo "Beacon Labs 96", "ABOUT", "LOOKBOOK", "WORK", "CONTACT"; scroll indicator top right counting 000 → 100 with scrolling.
- Hero: labels "DESIGNER+DEV", "FRAMEWORKS", "DATE PUBLISHED"; H1 "CREATIVE DESIGNER + DEVELOPER"; H2 "Beacon Labs 96"; "NEXTJS | STORYBLOK | FRAMER MOTION"; "SEPTEMBER 2024". Note panel about the raw-HTML H1 "Creating for a higher purpose" vs the browser H1.
- Sky image: large teal sky image as a labelled panel; "Main Video Thumbnail" as a labelled panel (video not built — not clicked or played).
- ABOUT ME (H2 "ABOUT ME"): summary "Freelance creative designer & developer who builds custom digital experiences… (statement summarised in the report: work driven by purpose and rooted in faith in Jesus)."
- MY SERVICES (H2 "MY SERVICES"): "WEB DESIGN + DEVELOPMENT", "BRANDING + IDENTITY", "PRINT + GRAPHIC DESIGN", "DIGITAL MARKETING". Note panel: in one screenshot "PRINT + GRAPHIC DESIGN" appeared inverted/black, consistent with a hover state where the pointer rested; it was not clicked.
- SELECTED WORK (H2 "SELECTED WORK"): label "FEATURED"; work cards "ERB", "STEVENS & STEVENS", "SOFI", "LIVE MORE" with labelled image panels (black rectangles / pale blank card with an eye icon while pending); note panel about the transient pending images; "MORE PROJECTS" button.
- Footer: "LET'S WORK TOGETHER", "LET'S TALK", hello@beaconlabs96.example, (610) 945-6486; links Instagram, LinkedIn, X, Github, Email; footer nav HOME, ABOUT, WORK, CONTACT; wordmark "Beacon Labs 96 GROSSMANCO"; "©2025".

SUB-PAGES (pricing.html, about.html, blog.html, contact.html, careers.html — identical custom black 404):
- Blank/empty browser title. Labels "DESIGNER+DEV", "FRAMEWORKS", "DATE PUBLISHED". H1s as three separate lines: "PAGE", "NOT", "FOUND". H2s: "Beacon Labs 96"; "NEXTJS | STORYBLOK | FRAMER MOTION"; "SEPTEMBER 2024"; "HELLO@beaconlabs96 Beacon Labs 96.CO"; "(610) 945-6486"; "TAKE ME BACK" (button). Labels "EMAIL", "PHONE". Intro loader covering the content on first view (script.js). Note panel: all five direct URLs returned this same custom black 404 page, with a blank browser title and no prices, cookie banner, video/iframe or images; the homepage navigation lists ABOUT, LOOKBOOK, WORK and CONTACT, but the direct /about and /contact URLs returned 404; the navigation links were not clicked, so whether they use different destinations was not tested.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b167-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Intro loader | loader pucat layar penuh "Beacon Labs 96 © 2025" menutupi halaman sebentar lalu terangkat (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Scroll indicator | indikator scroll menghitung naik 000→100 saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Sky image scroll | gambar langit mengisi viewport dan berubah skala/posisi saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Work images transient | 2–3 gambar pending sekaligus; dua persegi hitam solid + kartu kosong pucat berikon mata; lalu 0 pending, 2 decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | page_flicker | animation page_flicker 1s infinite ada di CSS | tidak tercatat | terverifikasi |
| 6 | page_mediaLoader | animation page_mediaLoader 4s linear infinite ada di CSS | linear | terverifikasi |
| 7 | Transition | transition transform .15s ease ada di CSS | ease | terverifikasi |
| 8 | Team carousel | carousel horizontal (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | 404 pages | kelima subpage 404 custom yang sama (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Video di HTML mentah | 11 &lt;video&gt; di HTML mentah (autoplay playsinline loop muted, poster Storyblok); browser hanya melihat "Main Video Thumbnail" | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9. H1 counts: 1/3/3/3/3/3 (index/pricing/about/blog/contact/careers).
