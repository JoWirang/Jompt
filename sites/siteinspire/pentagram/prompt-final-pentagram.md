# PROMPT FINAL — Clearway 36 (#844, SiteInspire, batch 169)

Replika 1:1 homepage Clearway 36 (https://clearway36.example → clearway36.example) + 5 sub-halaman (/about, /contact, /careers live; /pricing + /blog 404 merah), dari laporan inspeksi visual batch 169 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;video&gt; (video homepage disabled "Unable to play media."). JANGAN menulis ulang teks testimoni (nama saja).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway36.example — dicek terminal 28 Nov 2026, homepage 1.190.847 byte, CSS 1 file, 533.249 karakter.
- Font: NeueHaas, Plain, Helvetica Neue / Helvetica / Arial.
- Warna token: --white #FFFFFF; --black #000000; #1a1a1a; #767676; #e3e4e5; #e61428 (merah).
- Durasi & easing: fadeIn .5s/1.5s ease; fadeinout 2s steps(1) infinite; scaleIn 1.5s ease-in-out; slideInTop 1.5s ease-in-out; swiper-preloader-spin 1s linear infinite; updown 2s cubic-bezier(.59,.01,.28,1) infinite; updownNumber1 19.5s, updownNumber2 20s, updownNumber3 18.5s (easing sama); easing tersering cubic-bezier(.59,.01,.28,1) 26×, cubic-bezier(.4,0,.2,1) 18×; transisi opacity .25s, transform .3s ease, opacity .4s cubic-bezier(.59,.01,.28,1), transform .6s.
- Layout & mobile: container max-w 1728px; grid 2 / md:3 / lg:4; radius tersering 20px, 9999px; breakpoint 599 / 600–799 / 800–1039 / 1040–1599 / 1600+.
- H1 di HTML mentah: 2 (keduanya "Clearway 36") — build mengikuti browser: 1 H1. 27 &lt;video&gt;; 207 &lt;img&gt;; 1 iframe; 0 "USD"; 17 "cookie".
- Catatan: /dist/styles/html4css.css mengembalikan 404 dengan body halaman error — DIKECUALIKAN dari analisis.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks hitam, aksen merah #e61428. Font NeueHaas / Helvetica.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Clearway 36 homepage (clearway36.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header (sticky): logo "Clearway 36"; links "Work", "About", "News", "Contact", "Search", "Archive". Sticky pill bottom centre: "We design Brand Identity for Arts & Culture" + note panel "Note: the sticky pill read 'We design Everything for Everyone' on first load and 'We design Brand Identity for Arts & Culture' after reload; the later value is built."
- Hero: H1 "Clearway 36" (wordmark). H2 "Poetry Foundation" + note panel "Note: the hero is a carousel of 12 dots; the slide was 'Design Doha Biennial' on first load and 'Poetry Foundation' after reload — the later slide is built. The hero was a large blank white area on first load (0 decoded images, 5 pending); images appeared only after scrolling or waiting." Video panel labelled "Video panel (video not built)" with "Unable to play media." + note panel "Note: several homepage video elements were shown disabled with 'Unable to play media.'; no video was seen playing."
- Sections in order: H2 "Design Doha Biennial"; H2 "The Secret Life of Things" + note panel "Note: the black 'The Secret Life of Things' module appeared as a blank black area at first; images filled in on scroll."; H2 "8 latest Brand Identity projects" with tile H2s "BFI", "MTA", "Kyoto University", "Storefront for Art and Architecture", "Parker Institute", "Philharmonia", "Saturday Night Live", "The Metropolitan Museum of Art" + note panel "Note: project tiles appeared as blank white or black areas with only title and category text at first (for example the 'BFI' and 'MTA' rows); images appeared only after scrolling to them or waiting." + "Show more +"; H2 "Our Future is the Ultimate Project"; H2 "8 latest Motion projects" + "Show more +"; H2 "Past as Prologue" (horizontal scroll-driven) + note panel "Note: this section moves horizontally as the page is scrolled vertically."; H2 "8 latest Data Driven Experiences projects" + "Show more +"; H2 "London Calling" (horizontal scroll-driven) + same note panel; H2 "8 latest Industrial/Product Design projects"; H2 "Retrospective: London Design Festival"; H2 "8 latest Signage & Environmental Graphics projects"; H2 "See latest projects" + "Show more +".
- Testimonials (H2 "Testimonials"): 5 cards with names only — Luke Powell, Natasha Jen, Gianni Piacentino, Abbott Miller, Harry Pearce — each with a note panel "quote text not verified".
- News (H3 "News"): "Parker Institute — Nov 20, 2026"; "Philharmonia — Nov 19, 2026"; "Samar Maakaroun at Baku Flames 2027 — May 06, 2027"; "Marina Willer at DK Festival 2027 — May 06, 2027" + labelled panel "News image panel (image not built)" with text "A large black area on the left of the News section remained blank, with no image visible in it."
- Footer: "Clearway 36 is a multi-disciplinary, independently owned design studio with 23 partners." H3s "News", "New Business Inquiries" (+ note panel "Note: new-business email addresses for London, New York, Austin and Berlin were not recorded in the report."), "Open Positions", "About", "Footer navigation". "© 1972 – 2026 Clearway 36".
- Cookie banner bottom right, present throughout: "We value your privacy" with buttons "Customise", "Reject All", "Accept All" + note panel "Note: cookie banner present throughout, bottom right, overlapping page content; left untouched."

SUB-PAGES:
- pricing.html — 404, no redirect, no prices. Title "404 error | Clearway 36". Red page, giant "404", H4 "Error 404". Text: "The page you were looking for doesn't exist. You may have mistyped the address or the page may have moved." Note panel: "Note: this page has no H1 — the giant '404' is display text, not a heading. No redirect occurred; the URL stayed at /pricing. No prices were shown. The usual News and footer sections appeared below."
- about.html — Title "About". H1 "About Clearway 36". Text: "Clearway 36 is a multi-disciplinary, independently owned design studio, founded in London in 1972, now with offices in London, New York, Austin and Berlin and 23 partners." H2s "Partners", "Consulting Partner", "Associates", "Partners Emeriti". Note panel "Note: partner portraits are black-and-white photographs; 1 image was decoded and 3 were pending when sampled at the top. Partner names were not recorded in the report."
- blog.html — 404, no redirect. Title "404 error | Clearway 36". Same red 404 template as /pricing. Note panel: "Note: this page has no H1 — the giant '404' is display text, not a heading. Same red 404 template as /pricing; no redirect occurred; the URL stayed at /blog. The site's navigation calls this section 'News', not 'Blog'."
- contact.html — Title "Contact". H1 "Contact". H3s "New York 6:10 am", "London 11:10 am", "Austin 5:10 am", "Berlin 12:10 pm". Note panel "Note: the four offices show live local times as observed at the time of viewing — the times above are the static observed values, not live clocks. Postal addresses, telephone numbers and email addresses for the four offices were not recorded in the report." Labelled panel "Office photograph panel (image not built)" with text "Building photographs for the four offices (2 images decoded, 0 pending at the top)."
- careers.html — Title "Clearway 36". H1 "Working at Clearway 36". H2 "We're looking for those who challenge the status quo and are ready for an extraordinary experience." Text: "Every designer works on a team led by a partner." H3 "Open Positions" + note panel "Note: an 'Open Positions' heading was shown, but no individual roles were visible in the top content." Labelled panel "Office photograph panel (image not built)" with text "A large office photograph loaded fully (1 image decoded, 0 pending)." Footer H3s "News", "New Business Inquiries", "Open Positions", "About", "Footer navigation".

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b169-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel | slide berubah antar kunjungan ("Design Doha Biennial" → "Poetry Foundation"); interval tidak tercatat | tidak tercatat | terverifikasi |
| 2 | fadeIn | .5s / 1.5s (terukur di CSS) | ease | terverifikasi |
| 3 | fadeinout | 2s (terukur di CSS) | steps(1) infinite | terverifikasi |
| 4 | scaleIn / slideInTop | 1.5s (terukur di CSS) | ease-in-out | terverifikasi |
| 5 | updown | 2s (terukur di CSS) | cubic-bezier(.59,.01,.28,1) infinite | terverifikasi |
| 6 | updownNumber1/2/3 | 19.5s / 20s / 18.5s (terukur di CSS) | cubic-bezier(.59,.01,.28,1) | terverifikasi |
| 7 | swiper-preloader-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 8 | Header / filter pill sticky | header dan filter pill sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Carousel horizontal scroll-driven | "Past as Prologue" dan "London Calling" bergerak horizontal saat scroll vertikal (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Loading gambar lambat/lazy | gambar muncul setelah scroll/menunggu; load pertama 0 decoded / 5 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15. H1 counts: 1/0/1/0/1/1 (index/pricing/about/blog/contact/careers).
