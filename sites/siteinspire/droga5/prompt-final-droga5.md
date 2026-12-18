# PROMPT FINAL — Northbound 776 (#863, SiteInspire, batch 173)

Replika 1:1 homepage Northbound 776 (https://northbound776.example) + 5 sub-halaman, dari laporan inspeksi visual batch 173 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (tidak ada testimoni yang teramati).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound776.example — dicek terminal 28 Nov 2026, homepage 49.627 byte.
- CSS: 1 file (183.370 karakter) /dist/app.min.css?1791830519.
- Font: DroteskNo5 (Bold/Medium/Regular), GT Pressura, GTPressuraMono, Gothic, Hiragino, NotoSansJP.
- Warna token: #000, #fff, #0000d5, #d05005, #959595, #f4f4f4, #9ea7aa.
- Ukuran teks: paling umum 14px, 16px, 28px, 20px; 42px; 100px.
- Durasi & easing: animasi slide 30s linear infinite; turn-on 3s linear 1s forwards; warm-up 1.5s ease-in 3s forwards + cycle 1s ease-in-out 6s alternate infinite; warm-up 1s ease-in 2.25s forwards; keyframes cycle, slide, turn-on, warm-up; transisi paling umum .12s ease-out, all .2s, all .3s, all .5s cubic-bezier(.19,1,.22,1); easing paling umum ease-out (22).
- Layout & mobile: breakpoint max-width 767px (188), 1024px (132); min-width 1025px (17); prefers-reduced-motion: 5 rules; radius 50% (10), 2px (2), 5px (1).
- 0 &lt;video&gt;; 0 &lt;img&gt;; 1 iframe; 0 "USD" di HTML mentah. Teks H1 tidak ada di HTML mentah (JS-rendered).
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks hitam, aksen biru #0000d5 dan merah #ef4346 di halaman 404. Tipografi DroteskNo5/GT Pressura.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Northbound 776 homepage (northbound776.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Sticky header: brand "Northbound 776" + replica navigation (About, News, Contact, Careers). Header hides while the pinned Emmy section is in view (scroll-driven, replica).
- H1 "When the world's biggest brands need their biggest ideas, they come to us."
- Hero video panel (labelled, not a real video): "Video (iframe)", "PA MOE4 HAIL_PATRICK", "Playing muted — progress 19 to 24 between views.", "Controls: Unmute, Pause, Play" + note panel "Note: at first load the hero was largely blank white (small blue line, tiny black mark, no headline or video frame); after a reload the headline and a video frame rendered (characters including Sonic/Knuckles-style figures, Halo, a sheriff)."
- H2 "Our work" + work grid: "Paramount+" (tile — imagery not described in the report) and "Coors Light" (tile first showed a large black blank area above the image, then filled in) + note panel "Note: work images zoom and scale as you scroll (scroll-driven)."
- H2 "The most awarded agency of 2025."
- H2 "News" + summary list: why Northbound 776 works, winning at Cannes Lions, Agency of the Year, The One Show, Emmy nominations + note panel "Note: the news items above are summaries of the reported headlines, not verbatim headlines."
- Emmy section (black, id="emmy-section"): H2 "2025 Emmy Awards Nominations" + "Full-screen Emmy Awards group photo, slowly zooming in, pinned while scrolling."
- Note panel "Note: the footer was not reached visually — after about 20 scrolls of 0.7 screen the final full-screen Emmy Awards group photo stayed pinned, slowly zooming in. The footer below is from the page content, not visually verified."
- "TOP" back-to-top button (appears after scrolling).
- Footer (from page content): "©now Northbound 776, LLC. All rights reserved." + Contact, Privacy Policy, Terms and Conditions, Sitemap, "Do Not Sell My Personal Information (for CA)".
- Cookie bar (sticky bottom, black): "We use cookies to enable website functionality, understand the performance of our site, provide social media features, and serve more relevant content to you… Privacy Policy · Cookie Policy" + "Decline" and "Accept" buttons (hide the bar in the replica; NOT dismissed during the observation).

SUB-PAGES:
- pricing.html, about.html, blog.html, contact.html — IDENTICAL 404, no redirect, title "404 | Northbound 776": red scissors glyph, H1 "404 error. Page not found.", H2 "Speaking of “not found”, here are a few other items we can’t find.", link list (summaries): The One Show, Cannes Lions, Fast Company, Adweek, Others + note panel about the flagged unavailable image at (520, 603), 864×495 px, even though the scissors image was visible.
- careers.html — URL /careers/ (trailing slash), title "Careers | Northbound 776": styled text "Come work with us." (NOT an H1 — it is not labelled as an H1 in the page view) + note panel explaining this + intro summary (staff smart, driven, genuine, caring about each other and the work; Northbound 776 one of the best and most innovative places to work) + office photo panel ("Office photo: bright office — people on blue sofas, stairs.") + note that at first the area below the intro was large blank white + 8 job cards (H2 titles, all "USA, NY - New York City, Full time"): "Northbound 776 Account Supervisor", "Northbound 776 Group Account Director", "Northbound 776 Account Manager", "Northbound 776 Executive Group Account Director", "Northbound 776 PR & Communications Manager", "Northbound 776 Creative Director", "Northbound 776 - Associate Creative Director, Copywriting", "Northbound 776 Associate Creative Director, Art" + note panel "Note: the job cards stayed below the fold; no salary was shown on any job card."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b173-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero video iframe playing muted | progress 19 → 24 antar view, video playing muted (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | First load hero blank white | hero putih kosong, setelah reload headline + video frame render (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Coors Light tile black then loaded | tile hitam kosong lalu terisi (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Scroll-driven zooming/scaling | gambar work zoom/scale mengikuti scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Header hid saat pinned section | header sembunyi saat pinned section (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Tombol TOP muncul akhir scroll | tombol "TOP" muncul akhir scroll, durasi tidak tercatat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | slide | 30s linear infinite | linear | terverifikasi |
| 8 | turn-on | 3s linear, delay 1s, forwards | linear | terverifikasi |
| 9 | warm-up + cycle | warm-up 1.5s ease-in, delay 3s, forwards; cycle 1s ease-in-out, delay 6s, alternate infinite | ease-in / ease-in-out | terverifikasi |
| 10 | Transisi all .5s | .5s | cubic-bezier(.19,1,.22,1) | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10. H1 counts: 1/1/1/1/1/0 (index/pricing/about/blog/contact/careers).
