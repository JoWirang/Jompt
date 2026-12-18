# PROMPT FINAL — (dot)connect (#799, Lapa, batch 160)

Replika 1:1 homepage (dot)connect (https://lumencraft75.example) + 5 sub-halaman, dari laporan inspeksi visual batch 160 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Homepage punya 18 H1 (bangun semuanya); /about H1 "about"; /contact 3 H1; /pricing, /blog, /careers H1 "404".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft75.example — dicek terminal 28 Nov 2026, homepage 115.707 byte (HTTP 200), 20 h1, 16 &lt;video&gt; autoplay loop (32 referensi .mp4), 0 &lt;iframe&gt;, 58 "cookie", 15 "loader".
- CSS eksternal: Webflow shared (141.856 byte) + Swiper bundle (18.454 byte). Keyframe spin .8s linear infinite (Webflow); transisi all .2s/.3s, background-color .2s cubic-bezier(.25,.46,.45,.94), color .15s cubic-bezier(.25,.46,.45,.94).
- CSS inline (3 blok, 12.767 karakter): keyframe slide-up-loader 1s ease-in-out, fade-out-loader 1s, dot-animation-1..4 .75s, dot-animation-5 1s, fade-in-out.
- Font: "AeonikPro", "Lumen Craft 75". Warna: krem #FCFBF8, near-black #001011, oranye #FD5321, #fff, #ddd, #222. Ukuran teks: 18px (18×), 32px (15×), 24px (9×), 14px (8×), 16px (7×), 36px (6×), 48px (5×), 56px (4×). Border-radius 24px (15×), 12px (7×). Breakpoint 991px, 767px, 479px (+ 1100/1279/1600/1800/1919/2200px).
- Cookie: Finsweet cookie-consent (fs-cc) + komponen banner di HTML. 16 &lt;video&gt; autoplay loop di HTML mentah — browser TIDAK mengamati video; TIDAK dibangun sebagai video.
- Folder cek ~/workspace/b160-work/cek/Lumen Craft 75 sudah dihapus setelah selesai; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem #FCFBF8; teks near-black #001011; aksen oranye #FD5321; font AeonikPro/Lumen Craft 75; radius 24px; halaman 404 hitam dengan huruf Matrix oranye.

## GENERATION PROMPT
Build a pixel-faithful static replica of the (dot)connect homepage (lumencraft75.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Keep the spelling "spatial analitycs" exactly as shown. Build all 18 homepage H1s exactly as listed. NO footer on the homepage (the footer was never reached — the tab stopped responding twice at the team section; build a limitation note panel instead).

HOMEPAGE (index.html):
- Loading panel (cream #FCFBF8 with a small red dot at the top left): "Loading — the hero paints after about 15 seconds on the live site." (The live page first showed a blank cream screen with only a small red dot at the top left; the hero only painted after about 15 seconds, both on first load and after reload.)
- Header: nav links "about", "offer", "brainpower", "stories", "team", "philosophy", button "let's connect".
- Hero: &lt;h1&gt;We are an engineering-driven company that effectively delivers deep tech products.&lt;/h1&gt;; &lt;h2&gt;We combine engineering design, blitz learning and no box thinking together with our cross-functional team.&lt;/h2&gt;; sub-copy "We have years of experience, a multitalented and diverse team and most importantly our founder's zero tolerance for bullsh*t."; links/buttons "more". Glass-brain image with red particles as a LABELLED PANEL (not an image, not a video).
- Offer: &lt;h1&gt;offer&lt;/h1&gt;; cards &lt;h1&gt;corporates&lt;/h1&gt; — "We give large organisations a shot of entrepreneurial dynamism."; &lt;h1&gt;investors&lt;/h1&gt; — "We help venture investors generate real and tangible innovation."
- &lt;h1&gt;Ready to get straight to business?&lt;/h1&gt;
- Brainpower: &lt;h1&gt;brainpower&lt;/h1&gt;; topics "innovation as a service", "investment advisory", "legal engineering", "asset tokenization", "automations agents", "data driven cities", "artificial intelligence", "blockchain", "sensors".
- Stories: &lt;h1&gt;stories&lt;/h1&gt;; cards &lt;h1&gt;skillchain&lt;/h1&gt;, &lt;h1&gt;cityscanner&lt;/h1&gt;, &lt;h1&gt;spatial analitycs&lt;/h1&gt;, &lt;h1&gt;urban pulse&lt;/h1&gt; — the latter three marked "coming soon…"; carousel counter "1 / 4".
- Track record: &lt;h1&gt;Explore our track record.&lt;/h1&gt;; stats "100+ operators", "1 network", "30+ core team".
- Team: &lt;h1&gt;team&lt;/h1&gt;; &lt;h2&gt;It's the people (and AI) behind the scenes who truly make the magic happen.&lt;/h2&gt;; card &lt;h1&gt;join us&lt;/h1&gt; — "We're all about hard work, smart solutions, &amp; impossible deadlines. No fluff, just brilliance."
- Philosophy: &lt;h1&gt;philosophy&lt;/h1&gt;; &lt;h2&gt;When we say we'll deliver something, we deliver it.&lt;/h2&gt;
- Contact: &lt;h1&gt;let's connect&lt;/h1&gt;; &lt;h1&gt;talk to (human)&lt;/h1&gt;; &lt;h1&gt;ask our (AI)&lt;/h1&gt;; "Chat with Marla. Quick, efficient and always available…"; &lt;h2&gt;let's talk in open text&lt;/h2&gt; with link "unfiltered truth".
- Note panel: "The footer was not reached visually: after about 8–9 scroll steps the tab stopped responding to reads ('browser_error'), first in the original tab and again in a fresh tab, both at the team section. A fresh tab's full page text ends at the 'let's connect' / 'let's talk in open text' / 'unfiltered truth' section; no separate footer navigation or copyright line was visible. This is reported as a limitation, not as a footer seen."
- Cookie banner (bottom right): heading "cookie settings"; text "We use essential cookies to improve your website experience. With your permission, we also use additional cookies to analyze site performance. Learn more about your options in our cookie policy."; buttons "accept all cookies", "manage cookies", close "×".

SUB-PAGES:
- pricing.html, blog.html, careers.html — IDENTICAL black 404 pages (title "Not Found"): &lt;h1&gt;404&lt;/h1&gt;; "Neo, you are lost in the Matrix..."; links "no bullshit" and "corporate"; an animated orange Matrix-style random-letters strip across the top (build as a static strip of orange random letters with a note that on the live site the letters animate and differ between visits).
- about.html (title "about / (dot)connect"): &lt;h1&gt;about&lt;/h1&gt;; &lt;h2&gt;Who we are?&lt;/h2&gt;; &lt;h2&gt;We are venture creators.&lt;/h2&gt;; "We are a dedicated team of builders and thinkers that will bring your project to scale."; "over fifteen years worth of experience"; strap line "no bullsh*t"; lower headings "What we do?", "We put your ideas into practice.", "What we bring to the table?", "We usually overturn tables.", "define", "build", "refine", "deliver". Note panel: "The page first appeared blurred, then sharpened." Cookie banner as on the homepage (bottom right, partly covering the text).
- contact.html (title "let's connect / (dot)connect"): &lt;h1&gt;let's connect&lt;/h1&gt; ("(08)"); &lt;h1&gt;talk to (human)&lt;/h1&gt;; &lt;h1&gt;ask our (ai)&lt;/h1&gt;; "Dive into a conversation with our crew for guidance that's as unique as you. No templates, just real…"; "Chat with Marla: quick, efficient, and always available to provide you with the right answers for our most freq…"; lower "(etc)" group links: "imprint", "privacy policy", "cookies", "media kit". Note panel: "The cookie banner was present in the page data at load, but after waiting about 8 seconds the screenshot showed only the header on a blank cream page — the 'let's connect' content had not painted visually and no cookie banner was visible in that screenshot. This is a loading/painting failure for the top of this page, as observed."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no &lt;iframe&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b160-base" exactly once in style.css. No preview images. Do NOT build any Cloudflare verification box (it appears only in page data, never visibly). Do NOT build a footer on the homepage.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Site loader slide-up | slide-up-loader 1s, fade-out-loader 1s (terukur di CSS inline) | ease-in-out | terverifikasi |
| 2 | Loader dots | dot-animation-1..4 .75s, dot-animation-5 1s (terukur di CSS inline) | tidak tercatat | terverifikasi |
| 3 | Entrance blur/fade hero | entrance blur/fade di hero (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Hero paint delay | hero baru ter-paint setelah ~15 detik setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Glass-brain dissolve | gambar glass-brain dengan partikel merah berubah/dissolve antar posisi scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 6 | Potret team dissolve | potret team pixelated/dissolving di beberapa tempat (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Carousel stories | carousel stories "1 / 4"–"4 / 4" saat scroll (terverifikasi observasi); tanpa durasi tetap | tidak tercatat | terverifikasi |
| 8 | Huruf Matrix 404 | huruf Matrix oranye beranimasi di atas halaman 404; huruf berbeda antar kunjungan (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 9 | Video | 16 <video> autoplay loop di HTML mentah; tidak ada video teramati di browser | tidak tercatat | terverifikasi |
| 10 | Cookie | 58 "cookie" di HTML mentah (Finsweet cookie-consent); cookie banner teramati di browser (accept all cookies / manage cookies) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 7. H1 counts: 18/1/1/1/3/1 (index/pricing/about/blog/contact/careers).
