# PROMPT FINAL — Lumen Craft 274 (#852, SiteInspire, batch 171)

Replika 1:1 homepage Lumen Craft 274 (https://lumencraft274.example → www) + 5 sub-halaman (/about, /types/blogs, /contact, /careers live; /pricing 404), dari laporan inspeksi visual batch 171 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (tidak ada testimoni yang teramati).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraft274.example — dicek terminal 28 Nov 2026, homepage 187.133 byte, CSS 29 tag &lt;style&gt; di HTML, total 78.485 karakter (tidak ada file CSS eksternal).
- Font: Suisse, Helvetica Neue, Helvetica, Arial.
- Warna token: #313131; #00d084; #0693e3; #7a00df; #007cba; #006ba1; #005a87; #34e2e4; #4721fb; #ab1dfe; #faaca8; #dad0ec (mayoritas token WordPress).
- Durasi & easing: transisi background-size .4s; background-size .4s ease .1s, color .4s ease .1s; transform .25s ease-in-out; opacity .5s ease-in-out, transform .5s ease-in-out; transform .5s ease; background .25s ease-in-out. Tidak ada @lumencraft274 / animation shorthand di CSS homepage.
- Layout & mobile: H1 .text__heading-1 font-size 2.625rem, weight 700, line-height 2.875rem; font-size tersering 1.125rem, .875rem, 1.5rem, 2rem, 1.375rem, 2.25rem, 2.5rem; container max-width 100.625rem / 90rem / 72.75rem; breakpoint min-width 48rem / 61.25rem / 75rem / 90rem, 768px, 1440px.
- H1 di HTML mentah: "Simple is smart." (inline style color #ffffff) + H1 kedua tersembunyi "Thanks for reaching out." (state sukses form). 6 &lt;video&gt;; 8 &lt;img&gt;; 0 iframe; 0 "USD".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam-putih minimal, teks hitam #000000. Font Suisse / Helvetica Neue.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Lumen Craft 274 homepage (lumencraft274.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header (sticky): logo "Lumen Craft 274"; replica navigation links Work, About, Blog, Contact, Careers.
- Hero (first state: white background, black text): H1 "Simple is smart." + intro "Lumen Craft 274 is a global brand strategy, design and experience firm." + "Pause video" button + note panel "Note: a “Pause video” button is present in the hero, but no moving imagery was visible. After the single reload, the hero had changed from a white background with black text to a black background with white text."
- Sections in order: H2 "Focus 2025: The 25 Simplest Brands In The World" + "The Focus section promotes the 2025 ranking of the world’s simplest brands." + note panel "Note: after the reload, the Focus card below the hero showed large white/grey blank blocks."; H2 "The Simplest Ideas" + "Short films from leading brands." + featured-work list "State Street", "American Express", "Darden Restaurants", "Bank of America", "Bank of America" (each with a "Pause video" button) in a black panel + note panel "Note: the featured-work stretch rendered as solid black for about seven consecutive 0.7-screen scroll steps, with only a small pause icon at the right edge; no video imagery, titles or captions were visible in that stretch, although the titles exist in the page content."; H2 "What’s next?" with H3s "Simplest Brands in the World | Lumen Craft 274", "Weighing the Costs of Complexity | Lumen Craft 274", "Lumen Craft 274 Launches First Global Brand Health Assessment: Brand Resilience | Lumen Craft 274", "Brand resilience: a brand health metric for a volatile world | Lumen Craft 274" + note panel "Note: the “What’s next?” thumbnails first appeared as black rectangles, then loaded as colour images on the next scroll step (lazy loading)."; H2 "Keep exploring".
- Footer: H2 "Let’s talk"; "Offices: New York, Los Angeles, San Francisco, London, Dubai, Shanghai, Tokyo."; "622 Third Avenue 26th Floor New York, NY 10017"; "+1 212 453 0400"; "© Lumen Craft 274 2026" + note panel "Note: the cookie banner covered the footer’s bottom line during the scroll."
- Cookie banner (fixed bottom): "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts." + links "Cookie Notice", "Privacy Notice" + buttons "Cookies Settings", "Reject All", "Accept All Cookies", "×" + note panel "Note: the cookie banner was present on the homepage and on every page opened afterwards, and was never dismissed. In the screenshot taken immediately after the homepage reload, no banner was visible at the foot of the viewport."

SUB-PAGES:
- pricing.html — 404, no redirect. Final URL https://lumencraft274.example Title "Page not found - Lumen Craft 274". H1 "Unfortunately, this page has joined the circus." + "The page apologises and invites the visitor to explore the site." + links "Let’s talk" and "Discover our Focus" + note panel "Note: /pricing is a 404 with no redirect (final URL https://lumencraft274.example no www and no trailing slash added). There is no pricing information. No video/iframe, no pending images (1 image decoded). Cookie banner present." Footer H2 "Let’s talk". Cookie banner present.
- about.html — Title "Branding Agency | About Lumen Craft 274". H1 "We believe the simplest brands always win." H2 "At Lumen Craft 274, we make brands easier to understand and impossible to ignore." + "Lumen Craft 274 is a global branding agency founded in 1969, working across brand strategy, naming, design and experience." + "Pause video" button + note panel "Note: a “Pause video” control is present in the page, but the top view below the heading/intro was a large blank white area, with no video visible. No iframe at the top. 1 image decoded." H3s "Brand Strategy", "Brand Experience", "Brand Communication", "Brand Management". Cookie banner present.
- blog.html — Title "S+G Blog - Lumen Craft 274". NO H1. Page label link "S+G Blog" + note panel "Note: /blog redirects to /types/blogs/; this page replicates /types/blogs/. No H1 was shown at the top; the top heading is the “S+G Blog” link, followed by article H3s." Filters "All", "Blog", "News", "Podcast". Article H3 "How to make your brand easier to buy" ("26 November 2026 — 3–5 minutes") + note panel "Note: the left-hand image area of this article card was blank white when sampled (2 pending images at the top)."; article H3 "How an identity launch can change your trajectory" ("24 November 2026 — 3–5 minutes") + note panel "Note: the left-hand image area of this article card was blank white when sampled." + "Authors on this page include Marc Cloosterman, Michael Flanagan, Margaret Molloy, Brian Rafferty, David Srere and Jared Stanger." H2 "Posts" + note panel "Note: the “Posts” H2 appears in the page content (pagination area). No video/iframe at the top. Cookie banner present. No prices." Cookie banner present.
- contact.html — Title "Contact Us - Lumen Craft 274". NO H1. H2 "Let’s talk" + "The firm will keep in touch about what is happening in the world of branding; details can be opted out of at any time." + black blank area (div) + note panel "Note: no H1 was shown at the top. The area below the “Let’s talk” heading was a large black blank space, with no form fields visible at the top of the page. No video/iframe at the top. 1 image decoded. Cookie banner present." Footer H2 "Let’s talk". Cookie banner present.
- careers.html — Title "Careers – Work at Lumen Craft 274". H1 "Why Lumen Craft 274?" + "Lumen Craft 274 is a global team of brand builders, building brands since 1969." H2s "We value what makes us us", "We get invested", "We know our business", "We breathe purpose", "Our values" + "An inclusive culture and its values." H2 "Sound good to you?" + links "Join us" and "See open positions" + note panel "Note: no video/iframe at the top, no pending images (1 decoded), cookie banner present, no prices." Cookie banner present.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b171-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Video hero ("Pause video") | tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Featured-work hitam solid | area video hitam solid ~7 langkah scroll tanpa gambar/judul terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Hero berubah putih→hitam setelah reload | hero berubah dari background putih/teks hitam ke background hitam/teks putih setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Thumbnail "What’s next?" lazy load | thumbnail tampil persegi hitam lalu termuat sebagai gambar warna (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Focus card blank setelah reload | Focus card tampil blok kosong putih/abu besar setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Area blank putih /about | area putih kosong besar di bawah heading/intro, tanpa video terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Area hitam kosong /contact | area hitam kosong besar di bawah "Let’s talk", tanpa form terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | 2 pending images /blog | 2 gambar pending di atas — area kiri dua kartu artikel blank putih (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Transisi background-size / color | .4s (terukur di CSS) | ease, delay .1s (terukur di CSS) | terverifikasi |
| 10 | Transisi transform / opacity | .5s (terukur di CSS) | ease-in-out | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 11. H1 counts: 1/1/1/0/0/1 (index/pricing/about/blog/contact/careers).
