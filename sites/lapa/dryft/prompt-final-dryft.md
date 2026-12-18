# PROMPT FINAL — Clearway 66 (#833, Lapa, batch 167)

Replika 1:1 homepage Clearway 66 (https://clearway66.example) + 5 sub-halaman (/blog hidup; /pricing, /about, /contact, /careers 404 Framer), dari laporan inspeksi visual batch 167 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;video&gt; (0 &lt;video&gt; di HTML mentah; link "WATCH VIDEO" tidak diklik). TANPA harga produk (satu-satunya angka moneter adalah putaran pendanaan $5M — bukan harga).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway66.example — dicek terminal 28 Nov 2026, homepage 747.151 byte, TIDAK ADA file CSS eksternal — CSS inline di 5 blok &lt;style&gt; (222.153 karakter total).
- Font: "Alpha Lyrae Medium", "Inter", "Manrope", "Fragment Mono", "Geist Mono", "IBM Plex Mono".
- Warna token: hitam #000; biru #264aff; biru muda #7b90fd; kertas #fdfcfc; abu #ccc8c4; abu hangat #9e978e; off-white #fbfaf9.
- Durasi & easing: tidak tercatat di CSS (Framer JS-driven). Tidak ada @clearway66, animation shorthand, atau transition di CSS inline. Easing yang muncul: linear (2×), ease (1×).
- Layout & mobile: breakpoint Framer max-width 809.98; 810–1199.98; 1200–1919.98; min-width 1920; radius 8px, 12px; ukuran teks 16px, 12px (yang terekstrak); prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 7 (3× "Intelligence that Runs Manufacturing Operations" + 4× "Clearway 66 does." — duplikat antar breakpoint); browser mengekspos 2 H1; build memakai 2 H1. Varian load pertama "The Operating System for Physical AI" TIDAK ada di HTML mentah. 0 &lt;video&gt;, 0 &lt;iframe&gt;, 0 "USD" di HTML mentah. data-framer 857 kemunculan.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Kertas hampir putih (#fdfcfc) dengan teks hitam dan aksen biru (#264aff); section blueprint biru penuh; tipografi Alpha Lyrae Medium untuk display, Inter untuk teks, Fragment Mono untuk kotak chat.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Clearway 66 homepage (clearway66.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Clearway 66", "MANIFESTO", "TEAM", "BLOG", "CAREERS".
- Hero: announcement "Announcing our $5M round led by General Catalyst, ..."; H1 "Intelligence that Runs Manufacturing Operations"; link "WATCH VIDEO" (not clicked — no video player); Hugo AI chat box ("Hugo AI: We have 3 late items", "Thinking...", "Hugo AI: Follow up with suppliers", "Hugo AI: Increase safety stock by 5"); ASCII-art panel. Note panel: on the first load the large headline read "The Operating System for Physical AI"; on later loads it read "Intelligence that Runs Manufacturing Operations"; the first-load variant is not present in the raw HTML.
- ABOUT (H4 "ABOUT"): H4 "Your ERP doesn’t think," + H1 "Clearway 66 does."; "Every few decades, technology rewrites the rules."; "Clearway 66 is changing that."; summary "ERPs were built on mainframes in the 1970s, and interaction with them was not reimagined for half a century. Clearway 66 combines agent-based intelligence with mathematical optimisation as what comes after ERPs." Note panel: the ABOUT text fades in on scroll and was partly low-contrast light blue on blue while animating.
- Blueprint section (blue): mark "01"; ASCII-art panel (machinery, a car, a turbine); note panel that the logo strip and blueprint drawings fade in during scrolling.
- Logo strip: "TUM · MIT · NVIDIA · amazon · PORSCHE".
- JOIN THE TEAM (H4 "JOIN THE TEAM"): H2 "We are Hiring"; hiring summary (recruiting a small number of people; all-technical team); "GET IN TOUCH".
- Compliance: "ISO 27001:2022", "CERTIFIED", "GDPR", "COMPLIANT", "TRUST CENTER".
- Footer: H5 "Find Us", "Navigate"; links MANIFESTO, TEAM, BLOG, CAREERS, LINKEDIN, X, Imprint, Privacy Policy, Terms & Conditions/AGB; "Cookie Settings" button; "Made with in San Francisco".
- Cookie banner, bottom-right: H2 "Cookie Settings"; "We use cookies to enhance your experience, analyze site traffic and deliver personalized content. Read our Privacy Policy."; "REJECT", "ACCEPT".

SUB-PAGES:
- pricing.html / about.html / contact.html / careers.html — identical Framer 404: title "Page Not Found | Framer"; H1 "Page not found"; "This page doesn’t exist or has moved."; cookie banner present. pricing.html note: no prices were found.
- blog.html — title "Clearway 66"; H1 "BLOG"; H3 "Read more about us here"; article image as a labelled panel (solid blue rectangle while pending at capture); H2 "Introducing Clearway 66 and announcing our $5M round led by General Catalyst"; "Nov 11, 2025"; "Anna-Julia Storch, CEO & Co-founder"; author avatar as a labelled panel (blank at capture); note panel that the only monetary figure seen anywhere was that $5M funding round, not a product price. Cookie banner present.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b167-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero headline changed | headline hero berubah antar load ("The Operating System for Physical AI" lalu "Intelligence that Runs Manufacturing Operations") (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Hugo AI chat box | kotak chat Hugo AI dengan "Thinking..." (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | ABOUT fade-in | teks ABOUT fade-in saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Logo strip + blueprint fade-in | strip logo dan gambar blueprint fade-in saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Framer JS-driven | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 6 | Blog pending images | gambar 460×345 tampil persegi biru solid + area avatar penulis kosong saat capture (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Footer images transient | 5 gambar unavailable di satu posisi scroll, lalu 5 decoded di tampilan berikutnya (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Cookie banner | banner "Cookie Settings" ada di semua halaman (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | 404 Framer pages | 4 subpage 404 Framer (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Video/iframe di HTML mentah | 0 &lt;video&gt;, 0 &lt;iframe&gt; di HTML mentah; 7 &lt;h1&gt; mentah (3× "Intelligence that Runs Manufacturing Operations" + 4× "Clearway 66 does." — duplikat breakpoint) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 4. H1 counts: 2/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
