# PROMPT FINAL — Solstice Works 69 (#790, Lapa, batch 158)

Replika 1:1 homepage Solstice Works 69 (https://solsticeworks69.example) + 5 sub-halaman, dari laporan inspeksi visual batch 158 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks69.example — dicek terminal 28 Nov 2026, homepage 21.651 byte, main.css 7.009 karakter + 1 blok &lt;style&gt; inline (4.004 karakter).
- Font: "soehne-buch", sans-serif. TIDAK ADA @solsticeworks69-face di CSS terunduh — font tidak terverifikasi.
- Warna token: --iron #2d2e2b, --palladium #71726d, #fff (11×), #000, #7b7c77, #3f403b, #d7d7d5, #a5a6a0, #1d1d1c, #f9f9f7, #444, #e0e0e0, #a11, #666. Background hero #home-intro: #2d2e2b.
- Durasi & easing: transition opacity .15s (2×), color .2s; TIDAK ADA @solsticeworks69 dan TIDAK ADA aturan animation di CSS terunduh.
- Layout & mobile: #home-intro padding 90px 6vw 3vw; .container padding 0 6vw; header padding 0 6vw; .grid-row padding 20px 6vw. Grid produk: repeat(2, minmax(0, 1fr)), gap 3vw; image aspect-ratio 1600/1061. Breakpoint: max-width 768px / 440px / 1075px / 640px / 800px.
- H1: "Here's a computer.&lt;br&gt;Now go change the world." (raw HTML, sama dengan observasi browser). H1 CSS: font-weight 400, font-size 4em, letter-spacing -.03em, line-height 1.4ch, color #fff. Section title: font-size 3em, line-height 1.3ch, letter-spacing -.03em, color var(--iron).
- 0 &lt;video&gt; / 0 &lt;iframe&gt; / 0 hit "cookie" / 0 hit "loader" di HTML mentah.
- Folder ~/workspace/b158-work/cek/Solstice Works 69/ dihapus setelah build selesai; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar gelap #2d2e2b untuk hero, latar putih untuk konten, teks abu-abu gelap #2d2e2b. Font soehne-buch / sans-serif.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Solstice Works 69 homepage (solsticeworks69.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Title: "Solstice Works 69 is a new computer company."
- Header/nav: "Shop c100" (/c100), "Download Workbench" (/workbench), "Schedule a Meeting" (/meeting), "Contact Us" (/contact) (sticky, stays at the top of the screen).
- Hero (dark #2d2e2b background): H1 "Here's a computer. Now go change the world." (line break after "computer.").
- Products: "c100" — "A Linux®-powered mini PC, made for making." and "From $1,400", buttons "Explore c100" and "Buy c100" (/c100). "Workbench" — "A better way to work." and "Runs on any PC" (no price), button "Download Now" (/workbench). Labelled panels, NOT images.
- Awards: H2 "Linux Foundation", "Academy Software Foundation", "IDEA 2026", "Core77 Design Awards 2026", "Dezeen Awards 2026".
- Labels "PRICING", "BLOG", "CAREERS" visible above the content (links to the sub-pages).
- Footer: "Solstice Works 69 Ltd", "Company number 14611566", "made for making".
- NO cookie dialog, NO video anywhere.

SUB-PAGES:
- pricing.html — SAME top-of-homepage content as the homepage (H1 "Here's a computer. Now go change the world." and the c100/Workbench cards). Note panel: "This page shows the top of the homepage — it is not a distinct pricing page, and it has no price table."
- blog.html — SAME top-of-homepage content as the homepage (H1 homepage and the c100/Workbench cards). Note panel: "This page shows the top of the homepage — it is not a distinct blog page."
- careers.html — SAME top-of-homepage content as the homepage (H1 homepage and the c100/Workbench cards). Note panel: "This page shows the top of the homepage — it is not a distinct careers page, and it lists no openings."
- about.html — Redirects to /about/. H1 "Computers for experts." H2 "Our Investors" (verified in raw HTML). Team: "Samuel Ainsworth — Founder & CEO", "Tom Samson — CTO", plus nine further first names only: "Samson, Tommy, Dan, Lars, Bryan, James, Daniel, Tom W, Annie" (only first names were observed in the browser). Links: "Read our manifesto" (#manifesto), "Read about the c100" (/c100). "We're hiring! See open roles" with link "See open roles". Note panel: "1 image was pending in the top view of /about (reported twice; size not recorded)."
- contact.html — Redirects to /contact/. H1 "Contact Us" (browser title "About Solstice Works 69"). Details: "hello@solsticeworks69.example", "+44 20 4525 9042", "20 Rivington Street, London EC2A 3DU", "Company Number 14611566". Note panel: "A large blank white area sits above the 'Contact Us' heading; the content below was not observed — it is not recorded whether an image failed to load."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b158-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Opacity transition | 0.15s (transition: opacity .15s, 2× di CSS) | tidak tercatat | terverifikasi |
| 2 | Color transition | 0.2s (transition: color .2s di CSS) | tidak tercatat | terverifikasi |
| 3 | Loader | 0 hit "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | terverifikasi |
| 4 | Video | 0 &lt;video&gt; di HTML mentah | tidak tercatat | terverifikasi |
| 5 | Cookie | 0 hit "cookie" di HTML mentah; tidak ada dialog cookie teramati di browser | tidak tercatat | terverifikasi |
| 6 | Animasi / keyframes | tidak ada @solsticeworks69 dan tidak ada aturan animation di CSS terunduh | tidak tercatat | terverifikasi |
| 7 | Gambar homepage (scroll) | 5 dari 7 gambar ter-decode saat scroll (2 gambar tidak dilaporkan), 0 pending, 0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Gambar homepage (scroll ke atas) | 3 gambar pending lalu 7 gambar decoded pada check berdekatan (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Gambar /about | 1 gambar pending (2× dilaporkan; ukuran tidak tercatat) di tampilan atas /about (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Area kosong /contact | area putih kosong besar di atas heading "Contact Us" — konten bawah halaman tidak diamati; tidak tercatat apakah gambar gagal dimuat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 9. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
