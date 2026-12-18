# PROMPT FINAL — Beacon Labs 90 (#769, Lapa, batch 154)

Replika 1:1 homepage Beacon Labs 90 (https://beaconlabs90.example) + 5 sub-halaman, dari laporan inspeksi visual batch 154 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. PENTING: H1 homepage diambil dari HTML mentah ("Human") — lihat §12.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs90.example — dicek terminal 28 Nov 2026, homepage 66.209 byte, CSS 1 file (Webflow shared), total 129.547 karakter.
- Font: Overused-Grotesk (primer), Helvetica Neue / Arial.
- Warna token: #fff, #3898ec, #ddd, #fafafa, #999, #e6e6e6, #222, #000, #333, #ffdede.
- Durasi & easing: animation .8s linear infinite spin (satu-satunya keyframe: spin); transition color .2s linear, box-shadow .1s linear, background-position .5s cubic-bezier(1,0,0,1), all .3s, background-color .1s; easing cubic-bezier(1,0,0,1) 1×.
- Breakpoint: max-width 479/767/991px. Radius tersering: 3px, 100%, 7rem. Ukuran teks tersering: 1.0625rem, 1rem, 1.25rem, 1.125rem, 14px, 1.5rem, 1.75rem. prefers-reduced-motion: 0 aturan.
- 0 <video> di HTML mentah; 0 <iframe>; 0 "loader"; 0 "cookie"; 1 <h1> di HTML mentah: &lt;h1 class="hero-title"&gt;Human&lt;/h1&gt;, dengan &lt;h2 class="hero-title"&gt;Beacon Labs 90&lt;/h2&gt; dalam struktur heading berputar (heading-rotation-wrapper, hero-heading-front/back, duplikat aria-hidden).
- Folder cek terminal di ~/workspace/b154-work/cek/human-interest/; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Editorial hitam-putih, background putih, footer hitam, tipografi sans besar (Overused-Grotesk / Helvetica Neue). Radius 3px. Badge melingkar "LET'S TALK • SAY HELLO •".

## GENERATION PROMPT
Build a pixel-faithful static replica of the Beacon Labs 90 homepage (beaconlabs90.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: nav "ABOUT", "SERVICES", "PORTFOLIO", "LATEST", "CONTACT"; circular badge "LET’S TALK • SAY HELLO •" top right (link to contact).
- Hero: labelled photo panel "Black-and-white photograph of a woman with bokeh lights, under the giant Beacon Labs 90 wordmark. Panel instead of the photograph."; H1 "Human" + H2 "Beacon Labs 90" (giant wordmark, from the raw HTML — the browser accessibility tree showed no H1; see §12); bottom-left list: FEATURE WRITING, COPYWRITING, EDITING, COMMUNICATIONS, PODCASTING.
- About: H2 "ACCOMPLISHED STORYTELLER, WORDSMITH AND JOURNALIST"; portrait panel "Portrait of Heather"; summarised copy (Heather is a journalist / storyteller with more than 25 years’ experience, formerly writing for magazines and newspapers and now working for businesses, organisations and individuals); button "READ MORE ABOUT HEATHER"; notebook panel "NOTES" with "READ ME …" text.
- Services: H2 "WRITE WITH INSIGHT FOR IMPACT" and H2 "SERVICES"; summarised copy (writing with insight, purpose and warmth); list FEATURE WRITING, COPYWRITING, EDITING, COMMUNICATIONS, PODCASTING; photo panel "Photograph of a man with a camera beside the Services list."
- Portfolio: H2 "PORTFOLIO"; nine items: "The Colourist", "Woven with Colour", "Art, Nature and Home", "My Life in Food", "The Natural Perfumer’s Almanac", "Paddling Through Life", "The Story of the Natural Perfumer", "New Zealand’s Great Walks", "The Little Book of Colour"; button "EXPLORE ALL WORK".
- Latest: H2 "DISCOVER THE LATEST"; featured article "Hernan Cattaneo: Lost in Sound", "DECEMBER 16, 2025" + DJ/performance photo panel; "The Art of Storytelling in a Digital Age: Why Human Connection Still Matters"; "The Power of Words: How Great Copywriting Transforms Brands"; button "SEE ALL ARTICLES".
- Footer (black): H2 "HAVE A PROJECT IN MIND? LET’S TALK"; "INSTAGRAM", "LINKEDIN", "BACK TO TOP"; large cropped wordmark as H2 "HUMAN" / "Beacon Labs 90"; "by Form Digital". NO cookie dialog, NO video, NO loader anywhere.

SUB-PAGES:
- pricing.html — 404. H1 "PAGE NOT FOUND"; "The page you are looking for doesn't exist or has been moved."; link "GO TO HOME PAGE ✦". Plain, mostly blank white page with centred black text; no header, footer, prices or other content.
- about.html — TWO H1s: "ABOUT" and "Beacon Labs 90". Large "ABOUT" heading top left, large portrait photograph panel on the right, short paragraph below (summarised generic template copy: the team specialises in "transforming bold ideas into extraordinary digital experiences", combining creativity, strategy and technology, with a passion for design, innovation and storytelling — it does not mention Beacon Labs 90, Heather, copywriting or New Zealand). Same footer as homepage. Title "About - Brave - Webflow Ecommerce website template".
- blog.html — H1 "LATEST /" + sub-text "ARTICLES, NEWS, FEATURES," + "(©2020—2025)" + "SCROLL DOWN". Only one article: featured card "Hernan Cattaneo: Lost in Sound", "DECEMBER 16, 2025", with DJ/performance photo panel. Note: "Only one article was present on the observed page — no article list, categories, search, pagination or other posts were visible." Same footer. Title "Blog - Brave - Webflow Ecommerce website template".
- contact.html — H1 "LET’S WORK / TOGETHER"; H2 "EMAIL US", "HUMAN", "Beacon Labs 90". Circular badge top right; contact form with required fields "Name *", "Email *", "Message *" and a disabled "SEND MESSAGE" button (empty form); contact details "EMAIL US" — "hello@beaconlabs90.example"; phone "+64 0223993175"; small print "By submitting this form, you agree to our Terms & Conditions and Privacy Policy." Same footer. Title "Contact - Beacon Labs 90".
- careers.html — 404, identical in wording/layout to pricing.html, link "GO TO HOME PAGE" (without ✦). H1 "PAGE NOT FOUND". No jobs. Title "Not Found - Brave - Webflow Ecommerce website template".

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b154-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero wordmark (rotasi) | rotasi heading teramati di browser; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Header | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Services pinned/sticky | section Services pinned/sticky selama beberapa langkah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Badge footer (teks melingkar) | teks melingkar bergaya rotasi (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 5 | Tombol/hover | transition color .2s linear; background-color .1s; all .3s ada di CSS | linear | terverifikasi |
| 6 | Spin keyframe | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 7 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Gambar pending | 1 gambar pending per halaman (/about, /blog, /contact), 2 di /careers; semua tampak termuat di screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog cookie teramati di browser | tidak tercatat | BELUM terverifikasi |
| 10 | Loader | 0 elemen loader/spinner di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (6V/3B/1X); sel Durasi/Easing terisi: 9. H1 counts: 1/1/2/1/1/1 (index/pricing/about/blog/contact/careers).
