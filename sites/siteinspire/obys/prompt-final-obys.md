# PROMPT FINAL — Beacon Labs 886 (#881, SiteInspire, batch 177)

Replika 1:1 homepage Beacon Labs 886 (https://beaconlabs886.example) + 5 sub-halaman (/pricing, /blog, /contact, /careers SEMUA 404; /about satu-satunya halaman live), dari laporan inspeksi visual batch 177 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada H1 di situs ini. Tidak ada harga di situs ini. Tidak ada testimoni di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs886.example — dicek terminal 28 Nov 2026, homepage 90.245 byte (HTTP 200).
- TIDAK ada file CSS yang direferensikan di HTML mentah — BELUM TERAMATI untuk nilai CSS (durasi, easing, keyframes, font, token warna, breakpoint, radius, ukuran teks, class H1/container/grid).
- Inline &lt;style&gt; 1.893 karakter: @beaconlabs886-face font-family "Beacon Labs 886" (src /font/ObysSans4.woff2), --white #fff, --black #000, body font-family Beacon Labs 886, serif; #preloader fixed z-index 9996, #preloader-bg background hitam, progress bar #prg 2.5px.
- H1 mentah: 0; 0 &lt;video&gt;; 0 &lt;iframe&gt;; 38 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan, teks hitam; font "Beacon Labs 886", serif; header sticky; bottom bar fixed; daftar kerja dengan nama proyek besar.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Beacon Labs 886 homepage (beaconlabs886.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Beacon Labs 886 Agency"):
- Header: logo "Beacon Labs 886®" + nav "Work", "About" + clock "CET 3:53 PM" + "Contact" button + note panel that the clock read "CET 00:00 AM" at load and after reload before it started, and that its tick interval was not measured.
- No H1 and no H2 anywhere on this page + note panel stating so.
- Intro paragraph (summarised): "A studio shaped by people who care deeply about design and the process behind it; each project becomes a new chapter." + note panel that the paragraph was truncated in the exposed view after "Each project bec", so it is summarised rather than quoted in full.
- Work list of 19 projects in order, each with number, name (link) and categories: 01 Makhno (Interior, Art Direction, 3D); 02 Source Unknown (Branding, Web Design/Dev, 3D); 03 Autex (Branding, Product, Web Design/Dev); 04 Odin's Crow (Web Design/Dev, Branding); 05 NDA (Branding, Web Design/Dev, 3D); 06 100% (Branding, Web Design/Dev, 3D); 07 Beacon Labs 886 (Branding, Web Design/Dev, 3D, Motion, Video); 08 St. Vincent (Branding, Web Design/Dev); 09 Buro247 (Branding, Web Design/Dev, 3D); 10 I am (Web Design/Dev, Branding); 11 Takt (Web Design/Dev, Art Direction); 12 Rejoice (Web Design/Dev, Art Direction, 3D); 13 Salience Labs (Technology, Web Design/Dev, 3D); 14 RAKETA (Branding, Web Design/Dev); 15 Dasha (Branding, Web Design/Dev); 16 Porsche Taycan (Art Direction, 3D, Motion, Video); 17 Odesa (Branding, Web Design/Dev, 3D); 18 The Future (Art Direction, Web Design/Dev, 3D); 19 Peter Lindbergh (Art Direction, Web Design/Dev, 3D) + note panel that the same 19 projects repeat in the page structure and scrolling loops back to "Makhno" after "Peter Lindbergh".
- Preloader panel (black, with the thin white outlined oval mark and a small number at the right edge) + note panel about the black preloader/overlay state (entirely black for the first five views; first rendered visibly only after the 3rd scroll; returned to black after reload).
- Fixed bottom bar: "Vertical · Horizontal · Grid" + "All rights reserved. ©2026 Beacon Labs 886".
- Footer: "Contact:" hello@beaconlabs886.example + links "Beacon Labs 886", "Work", "About".

SUB-PAGES:
- pricing.html / blog.html / contact.html / careers.html (title "404 — Beacon Labs 886 Agency") — 404s. Header + large "404" text + note panel that each 404 page's main content in the page structure is only the text "404" and the screenshot was black + bottom bar + footer.
- about.html (title "About - Beacon Labs 886 Agency") — the only live page. Header + note panel that no H1 was identified on this page, the headings below were exposed without a distinguished level so they are built as H2s, and the whole page was never seen visually (screenshot remained entirely black; the two founder portraits never decoded even after a 15-second wait) + summary paragraph about the studio (founded by Olha and Viacheslav Olianishyn in 2018, small team under 10, design as a language) + founders "Viacheslav Olianishyn, Design Director" and "Olha Olianishyna, Managing Director" + portrait panel (never decoded) + H2 "Services:" + services list (Art Direction, 3D, Branding, Web Design/Dev, Video, Motion, Product) + H2 "Industries:" + industries list (Technology, Automotive, Interior, Fashion, Beauty, Media, E-commerce) + H2 "Selected Awards:" + awards list (Awwwards Site of the Day ×3 (2021, 2019, 2018); Awwwards Site of the Month ×2 (2021, 2020); Awwwards Developer Award ×2 (2021, 2020); FWA of the Day ×2 (2020, 2019); The Webby Awards — Honoree (2020); Behance Featured ×3 (2019, 2018, 2017); CSSDA WOTD ×2 (2020, 2019)) + H2 "Latest Public Speeches:" (How to get hired in design? (2025); On the way to Beacon Labs 886 (2025); How to lead a small team to big results (2024)) + H2 "Featured Press:" (Clutch, Awwwards, CSS Design Awards, Webflow, Behance, 99 Percent, Dribbble, DesignRush) + H2 "Socials:" (Instagram, X, LinkedIn, Behance, Dribbble) + H2 "Typography:" (PP Neue Montreal) + bottom bar + footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b177-base" exactly once in style.css. No preview images. No H1 anywhere in the build.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Black preloader/overlay state on every page at load | black screen persisted through the initial load and the first two 0.7-screen scrolls; page first rendered visibly only after the 3rd scroll; /about still black after a 15-second wait (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Scroll-linked work-list change (centred project, bracket shapes, right-edge number) | terikat posisi scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Header clock CET live (placeholder "CET 00:00 AM" at load, then live time) | tidak tercatat (jam berjalan, interval tick tidak terverifikasi) | tidak tercatat | terverifikasi |
| 4 | Transisi CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 5 | Keyframes CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 6 | Easing CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 7 | 38 &lt;img&gt; di HTML mentah | 38 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 8 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 9 | 0 &lt;iframe&gt; di HTML mentah | 0 &lt;iframe&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | Tidak ada animasi timed lain teramati | tidak ada gerakan teramati di still screenshot selain perubahan terikat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 4. H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
