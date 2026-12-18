# PROMPT FINAL — studio-freight (#900, SiteInspire, batch 180)

Replika 1:1 homepage Camber Design Collective (https://camberdesigncollective.example) + 5 sub-halaman (/contact live; /pricing, /about, /blog, /careers 404 "404" + "BACK TO HOME →"), dari laporan inspeksi visual batch 180 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini (form menanyakan budget, tanpa harga). Tidak ada testimoni. PENTING: TIDAK ADA H2 di homepage — jangan bangun H2 di homepage; 20 proyek HANYA nama link struktur, tanpa tahun/kategori/tagline — jangan invent; jangan bangun H1 di halaman 404 dan /contact (tidak ada H1 live).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://camberdesigncollective.example — dicek terminal 28 Nov 2026, homepage 175.425 byte (HTTP 200), CSS 3 file Nuxt (/_nuxt/: ALink 4.194 + Symbol 4.705 + entry 35.923 karakter = 44.825 total).
- Font: jjannon-regular, publico-text-mono-roman/semibold.
- Warna token: tidak tercatat (tidak ada daftar token warna yang diekstrak dari CSS yang diambil).
- Durasi & easing: TIDAK ADA @camberdesigncollective, TIDAK ADA animation shorthand. Transisi: opacity .1s, opacity .2s ease, transform .25s var(--ease-in-out-circ). Easing custom props --ease-* (termasuk --ease-in-out-circ cubic-bezier(.785,.135,.15,.86) dan keluarga ease lengkap).
- Keyframes: tidak ada.
- Layout & mobile: breakpoint 899/900px (max-width 899px / min-width 900px); H1 hingga 210px.
- H1 mentah: 1; 0 &lt;video&gt;; 1 &lt;iframe&gt; di HTML mentah (GTM noscript saja); 1 &lt;img&gt; (mark.png); 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan, teks hitam, font jjannon-regular untuk H1 besar, publico-text-mono untuk label; grid 2 kolom tile proyek; bottom bar slim fixed; halaman /contact berlatar hitam.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Camber Design Collective homepage (camberdesigncollective.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Do NOT invent copy, years, categories, or taglines.

HOMEPAGE (index.html, title "Camber Design Collective"):
- Header: nav Home / Work / Info / News / Aeon / Contact + centre page indicator "• Home".
- H1 "Moving Missions Forward" (shown in the page structure as "MovingMissionsForward" and spaced out visually) + note panel explaining the structure form and that the H1 text did not change during observation.
- Grid of 20 project tiles, each a labelled photo panel + name only (link names from the page structure; no visible text label on the tile itself, no year, category or tagline shown): Esther, Battleface, Morph, Brex, zkPass, Irys, IYO, Tabs, Perplexity Comet, Argus Labs, Legend, Hyperbolic, Patrick Mahomes, Orderful, RRE, La Marzocco, Telemetric, Path Robotics, Psyop, Pelé Foundation.
- Note panel: some brand words appear inside the images (for example "tabs", "Morph", "MAHOMES", "IRYS", "Brex" and "la marzocco"); no years, categories or taglines were shown for any project; tiles appeared progressively as the homepage loaded and as it was scrolled, shifting position slightly between steps, consistent with a scroll-linked reveal/parallax effect on the image grid, while the H1 stayed centred and the top navigation and bottom bar stayed in place; no durations were measured; pending tiles were white/blank only while loading; no image was ever reported unavailable.
- Fixed bottom bar: "IG / LI" left, "Camber Design Collective" centre, "©2026 / Terms" right. No email, postal address or phone number is shown in the footer.

404 PAGES (pricing.html, about.html, blog.html, careers.html — title "Not found"):
- NO &lt;h1&gt; and NO &lt;h2&gt;. Display text "404" + very large "BACK TO HOME →" (link to homepage) + labelled image panel (black-and-white image of discs/cassettes, image label "Work Pre Footer") + centre navigation label "• Error" + note panel that no H1/H2 is in the structure at the top and the 404 pages are not loading failures in themselves — they rendered fully with the same "BACK TO HOME →" design.
- Same fixed bottom bar.

CONTACT (contact.html, title "Camber Design Collective"):
- Black background. NO &lt;h1&gt; and NO &lt;h2&gt;. Top label "Inquire" + note panel that no H1/H2 was identified in the structure at the top.
- Form with fields "Your name*", "Your email*", "Company name*", "Project description*", "What's your estimated budget?", "How did you find us?" and a "Submit" button + note panel that the form asks "What's your estimated budget?" but shows no price.
- "Links" — LinkedIn, Instagram, Twitter, Are.na, Vimeo. "Capabilities" with "Download (↓)" and "View (↗)" + labelled image panel (black-and-white line-art image beside "Capabilities").
- "FAQ" with collapsed headings "Job inquiries (+)", "Press inquiries (+)", "Collaboration inquiries (+)", "Food recommendations (+)", "Book recommendations (+)" + answers hello@camberdesigncollective.example (job inquiries), hello@camberdesigncollective.example (press inquiries), hello@camberdesigncollective.example (collaboration inquiries) + note panel that no answers were recorded for Food recommendations or Book recommendations.
- Same fixed bottom bar.

H1 counts: index 1, pricing 0, about 0, blog 0, contact 0, careers 0.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity | .1s / .2s (terukur di CSS) | ease (untuk .2s; .1s tanpa easing tercatat) (terukur di CSS) | Terverifikasi |
| 2 | Transisi transform | .25s (terukur di CSS) | var(--ease-in-out-circ) cubic-bezier(.785,.135,.15,.86) (terukur di CSS) | Terverifikasi |
| 3 | Reveal/parallax grid saat scroll | reveal/parallax saat scroll, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 4 | Easing vars --ease-* | tidak tercatat (daftar --ease-* terukur di CSS) | cubic-bezier(.785,.135,.15,.86) dst. (terukur di CSS, --ease-*) | Terverifikasi |
| 5 | 0 <video> di HTML mentah | 0 <video> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 6 | 1 <img> di HTML mentah | 1 <img> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 7 | 1 <iframe> di HTML mentah (GTM noscript saja) | 1 <iframe> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 8 | 1 <h1> di HTML mentah | 1 <h1> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 9 | Grid tile muncul progresif saat load/scroll | muncul progresif, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 10 | H1 tetap di tengah, nav + bottom bar fixed | H1 tetap di tengah; nav + bottom bar fixed (terverifikasi observasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7. H1 counts: 1/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
