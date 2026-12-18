# PROMPT FINAL — Ridgeline 142 (#846, SiteInspire, batch 170)

Replika 1:1 homepage Ridgeline 142 (https://ridgeline142.example → ridgeline142.example) + 5 sub-halaman (/about, /contact, /careers live; /pricing + /blog 404), dari laporan inspeksi visual batch 170 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;h1&gt; di homepage (tidak ada H1 di DOM). JANGAN menulis ulang teks testimoni (nama saja).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline142.example — dicek terminal 28 Nov 2026, homepage 3.516.893 byte, CSS 2 file, total 94.697 karakter.
- Font: Instrument-Mono, Instrument-Sans, Instrument-Serif, Instrument-Serif-Italic.
- Warna token: #070708; #FFFFFF; #000000; #e8e8e9; #f1f1f1; #ffece8; #d7330f; #999999; #007aff.
- Durasi & easing: --timing .3s; --easing cubic-bezier(.73,.24,.68,.82); background-color .35s / .25s ease-in-out; all .3s; opacity .33s / .3s ease; transform .2s; color .3s linear; splide-loading 1s linear infinite; swiper-preloader-spin 1s linear infinite.
- Layout & mobile: container max-width 1024px (64rem); radius tersering 8px, lalu 50%, 999px, 24px; --border-radius 24px; header-height 60px; breakpoint 640 / 1024 / 1440 / 1920 px; font-size 1rem di CSS.
- H1 di HTML mentah: 0 — build mengikuti browser: homepage tanpa H1. 0 &lt;video&gt;; 10 &lt;img&gt;; 3 iframe; 0 "USD"; 7 "cookie".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks ink #070708, aksen #d7330f. Font Instrument-Sans / Helvetica; serif Instrument-Serif untuk hero statement.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Ridgeline 142 homepage (ridgeline142.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Ridgeline 142"; replica navigation links Work, About, Blog, Contact, Careers + note panel "Note: header navigation labels were not recorded in the report; the links above are the replica's own navigation to the six pages."
- Hero: display paragraph (NOT an h1) "We're a digital-first design agency where creativity meets technology." + note panel "Note: this page has no H1 — the hero statement above is display text, not a heading. No H1 was listed in the page DOM." Labelled video panel "[FINAL] Instrument_Reel_ambient-loop_0909_v02" with "Play / Pause" + note panel "Note: the homepage hero is an iframe reel with Play/Pause controls; no video picture or movement was discernible in the still views." Button "View All Work".
- Sections in order: H2 "RECENT WORK" with H3s "Google", "H&M", "PNC", "Lululemon" + note panel "Note: recent work projects are listed by client name only; project titles and images were not recorded in the report."; H2 "CLIENT ROSTER" + note panel "Note: the client roster scrolls as the page is scrolled; individual roster names were not recorded in the report."; H2 "SERVICES" with list Brand, Campaigns, Content, Social, Design, Motion & 3D, Product, Technology, Analytics & Insights; H2 "RECENT RECOGNITION" with list Awwwards, Webby Awards, Indigo Design Awards, Fast Company, Shorty Awards + note panel "Note: the recognition carousel showed award logos overlapping in one screenshot (Awwwards / Shorty Awards and CLIO / Indigo)."; H2 "OUR PURPOSE" with H3 "We make brands, products, and campaigns people love." and large scrolling text "Shape a better future." + note panel "Note: very large "Shape a better" text scrolls as the page is scrolled."; H2 "NEWS & NOTEWORTHY" with list "Sidewalks / designing with communities", "Brian Larson / AI", "Ridgeline 142 Playspace", "Jack De Caluwé returning as Chief Creative Officer" + note panel "Note: news items are summarised from the report; full headlines and dates were not recorded."; H2 "Testimonials" with names "Justin Sanders" and "Matt McCracken", each followed by a note panel "quote text not verified"; H2 "Keep up to date with our quarterly newsletter, “Liner Notes.”"
- Footer: H2s "GET IN TOUCH", "SEE MORE", "FOLLOW ALONG"; "Portland, 415 SW 10th Ave, Suite 1200, Portland, OR 97205"; "New York, 77 Greene Street, New York, NY 10012"; "© 2026, Ridgeline 142. All Rights Reserved."
- Cookie banner (fixed bottom, dark): "We use cookies to track website performance. View our Privacy Policy for details." with buttons "ENABLE COOKIES" and "DISABLE COOKIES" + note panel "Note: the cookie banner's appearance was inconsistent across pages and reads — present on first homepage load, absent from the DOM after the homepage reload and on /about; it was not dismissed during the observation."

SUB-PAGES:
- pricing.html — 404, no redirect. Title "404 Not Found | Ridgeline 142". H1 "Sorry, we can't find this page." Footer H2s only. Note panel: "Note: /pricing does not exist — no pricing content and no prices were shown. On re-read the screenshot showed a black top area and a white footer, and the 404 text was not visible in the screenshot, although the DOM listed it."
- about.html — Title "About Ridgeline 142 | Design and Technology Agency | Ridgeline 142". H1 "We make the complex simple." Note panel about the entirely black top screenshot on both reads. H3s "We are Ridgeline 142.", "We make brands people love.", "We stay lean and scrappy.", "We make it personal.", "We get things done.", "We learn from our mistakes." Note panel "Note: no H2 appeared in the main content of this page; the H2s are the footer headings only." Two labelled video panels "Unable to play media." (one with note "Note: two videos on this page were both listed as "Unable to play media." and disabled.") + labelled iframe panel "Meet our founder, Jack De Caluwé".
- blog.html — 404, no redirect. Title "404 Not Found | Ridgeline 142". H1 "Sorry, we can't find this page." Footer H2s only. Note panel: "Note: /blog does not exist — no blog content and no prices were shown. On re-read the screenshot showed only the navigation on a black background; the 404 text and footer were not visible in the screenshot, although the DOM listed them."
- contact.html — Title "Contact us | Ridgeline 142". H1 "Contact Us". Note panel about the solid orange screenshots. H2 "Portland, OR" + address; H2 "New York, NY" + address. List "Start a project", "Careers", "Press", "General enquiries" + note panel "Note: contact links for starting a project, careers, press and general enquiries were listed in the DOM; email addresses were not recorded in the report." Labelled iframe panel "20230523_instrument_cities_loop" + note "Note: a looping cities video plays on this page; no video was built."
- careers.html — Title "Careers at Ridgeline 142 | Design, Technology & Creative Jobs | Ridgeline 142". H1 "Be yourself. Work wherever." Note panel about the blank pale mint-green first screenshot and the fully rendered re-read. Text "Rather cut right to the chase?" + button "See open roles". H2 "Find Your Next Job" + note panel "Note: no salary figures were shown at the top; the page mentioned transparent salary bands in the "How we hire, pay, and grow" section. No open roles were listed at the top." Labelled iframe panel "Career_Page_Affinity_Groups" with "1 of 6" and "Play / Pause" + note panel "Note: a rotating affinity-group slideshow ("1 of 6") with a play/pause control; the rotation interval was not recorded."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b170-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero reel (iframe) | tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Client roster scrolling | bergerak mengikuti scroll (scroll-linked; tidak ada durasi jam) | tidak tercatat | terverifikasi |
| 3 | Recognition carousel | tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Teks "Shape a better" scrolling | bergerak mengikuti scroll (scroll-linked; tidak ada durasi jam) | tidak tercatat | terverifikasi |
| 5 | splide-loading | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 6 | swiper-preloader-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | Transisi background-color (var --timing / --easing) | .3s (terukur di CSS) | cubic-bezier(.73,.24,.68,.82) | terverifikasi |
| 8 | Transisi tombol / hover | .35s / .25s (terukur di CSS) | ease-in-out | terverifikasi |
| 9 | Video cities loop /contact | tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Slideshow affinity groups /careers | tidak tercatat (interval rotasi tidak tercatat) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10. H1 counts: 0/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
