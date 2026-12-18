# PROMPT FINAL — Cinder Works 34 (#855, SiteInspire, batch 171)

Replika 1:1 homepage Cinder Works 34 (https://cinderworks34.example) + 5 sub-halaman (/about, /contact, /careers live; /pricing, /blog 404), dari laporan inspeksi visual batch 171 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. TIDAK ada section testimoni. Bangun hanya nama klien yang tercatat di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks34.example — dicek terminal 28 Nov 2026, homepage 395.028 byte, CSS 35 tag &lt;style&gt; di HTML, total 242.777 karakter (tidak ada file CSS eksternal).
- Font: Inter, Roboto; fallback -apple-system, "Open Sans".
- Warna token: #f7f7f7, #32373c, #000000, #abb8c3, #ffffff, #f78da7, #cf2e2e, #ff6900, #fcb900, #7bdcb5, #00d084, #8ed1fc.
- Durasi & easing: gradientShift 8s ease infinite; moveBackground 10s alternate infinite; transisi block-size .3s ease + content-visibility .3s ease allow-discrete, transform .3s ease, transform .4s ease, opacity .4s, background 0.2s + border-color 0.2s, transition-delay .6s; keyframes Gutenberg (fade-in, rotate, pulse, shake, fade-out, skeleton-pulse, fade-in-scale) + "scale" 0%→100% transisi 300ms ease-in-out.
- Layout & mobile: font-size tersering 14px, 18px, 16px, 26px, 20px, 30px, 40px, 12px; radius 8px, 999px, 9999px, 10px, 50%, 4px, 99px; breakpoint max-width 767 / 1024 / 360 px, min-width 768px; container max-width 1024px; hero banner rasio 16/9; hero image 1904×1071.
- H1 di HTML mentah: "Dive Deeper.<br> Surface Brilliance." (sesuai observasi browser). 3 &lt;video&gt; (autoplay muted loop background); 183 &lt;img&gt;; 0 iframe; 0 "USD".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar #f7f7f7, teks #32373c, hitam #000000, aksen pink #f78da7 / merah #cf2e2e. Font Inter / Roboto.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Cinder Works 34 homepage (cinderworks34.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header (sticky): logo "Cinder Works 34."; replica navigation links Work, About, Contact, Careers.
- Hero (dark panel): H1 "Dive Deeper. Surface Brilliance." + "Hero carousel (3 slides): BYOMA, McDonald’s, Seedlip" + note panel "Note: the hero carousel auto-rotated between captures (McDonald’s fries, then BYOMA products; bottom band pink, then red on a later return). A large white circle intermittently appeared over the top-left header, obscuring part of the “Cinder Works 34.” logo in one capture and absent in the next." + note panel "Note: on first load the large hero image was pending (1904 × 1071) and the hero showed dark grainy texture with a coloured band and no underwater photograph; it later loaded as an underwater diver in a shaft of light. No <video> or iframe element was listed on any page visited."
- Sections in order: H2 "Dive into new possibilities. We go deep into insights, strategy, culture, and craft. To raise your brand's influence, impact, and ambitions."; section label "Our work" + work carousel "Absolut Haring", "Skinny Pop", "Driscoll’s", "Hum", "CVS", "Lucozade" (dark tiles) + controls "Previous" (disabled) / "Next" + note panel "Note: the work-carousel card images showed as blank dark grainy areas while scrolling, with only project titles and category pills visible. The work/latest/client areas are carousels/marquee with Previous/Next controls; Previous is disabled at the first position."; section label "Latest from the studio" + H2 "The Latest" + "Rosalind Michaluk for Happi Magazine", "Matt Sia on AI and Creative Instinct", "Chloé Templeman at London Packaging Week", "Dieline on InDepth: Private Label", "Natalie Prout joins Cinder Works 34 LDN", "Introducing InDepth: Private Label", "SXSW London: No Grit. No Pearl.", "InDepth: The Future Face of Beauty" + note panel "Note: “The Latest” card images showed as blank dark grainy areas while scrolling."; section label "Our clients" + "McDonald’s", "ALDI", "Beiersdorf", "The Hershey Company", "Driscoll’s", "T-Mobile", "AB InBev" + note panel "Note: the client-logo row showed as blank, with 7 logo images pending at a time; the client list has 73 items in total — only the 7 names recorded in the report are built here. No unavailable images were reported."; H2 "FAQs" + details open "Where are you based?" + note panel "Note: the first FAQ item, “Where are you based?”, was expanded; its answer text was not recorded in the report and is not built here."
- Footer: wordmark "Cinder Works 34", "© Cinder Works 34 1992 - 2026", "Privacy Policy", "Cookie Policy", "LinkedIn", "Instagram", "Certified B Corporation".
- Cookie banner (fixed bottom): "We value your privacy" + "We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking “Accept All”, you consent to our use of cookies." + buttons "Customise", "Reject All", "Accept All" + note panel "Note: the cookie banner was present and not dismissed, and was still present after the single reload, at the footer."

SUB-PAGES:
- pricing.html — 404. Title "Page not found - Cinder Works 34". H1 "Oops! That page can’t be found." + H3 "404" + note panel "Note: /pricing is a 404 — no pricing information or prices. The top viewport in the screenshot showed only the header and a blank dark textured area; the 404 heading listed in the page content was not visible in that first screenshot. Cookie banner absent in the captured view." + H3 "The Latest" + note panel "Note: “The Latest” cards below also showed blank dark image areas." + H2 "FAQs" + details open "Where are you based?" + note panel (same as homepage). NO cookie banner.
- about.html — Title "About Us | Brand Design in London & New York | Cinder Works 34". NO H1. H3 "Our story" + H2 "No grit, no Cinder Works 34." + note panel "Note: /about has NO H1 — “Our story” is an H3 and “No grit, no Cinder Works 34.” is an H2. The top viewport in the screenshot showed only the header and a blank dark textured area, with a large white circle obscuring the logo at the top left; the “Our story” / “No grit…” text was not visible in that first screenshot. Cookie banner absent in the captured view." + H2 "The Latest" + the 8 "The Latest" items (same as homepage) + H2 "FAQs" + details open "Where are you based?" + note panel (same as homepage). NO cookie banner.
- blog.html — 404. Title "Page not found - Cinder Works 34". H1 "Oops! That page can’t be found." + H3 "404" + note panel "Note: /blog is a 404 — no blog listing or prices. The top viewport, as for /pricing, showed only the header and a blank dark textured area, with a large white circle obscuring the logo at the top left. Cookie banner absent in the captured view." + H3 "The Latest" + note panel "Note: “The Latest” cards below also showed blank dark image areas." + H2 "FAQs" + details open "Where are you based?" + note panel (same as homepage). NO cookie banner.
- contact.html — Title "Contact Us | Brand Design Experts | Cinder Works 34". H1 "Ready to dive deeper? Studios in London and New York. Let’s talk." + note panel "Note: the H1 text was not visible in the first screenshot — the top viewport showed a blank dark area above two studio photographs (New York subway and London Tube scenes, one with a person holding an iridescent bubble-like head)." + H3 "Get in touch" + H2 "New York" + H2 "London" + H2 "FAQs" + details open "Where are you based?" + note panel (same as homepage). Cookie banner present (same text/buttons as homepage).
- careers.html — Title "Careers | Brand Designer Jobs | Cinder Works 34". H3 "Careers" + H1 "We are the Pearlfishers." + note panel "Note: the top viewport showed only the header and a blank dark textured area; the H1 was not visible in that first screenshot. Cookie banner present, not dismissed." + H2 "Ready to dive in?" + H2 "FAQs" + details open "Where are you based?" + note panel (same as homepage). Cookie banner present (same text/buttons as homepage).

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b171-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel auto-rotate | hero auto-rotated antar capture (McDonald's fries → BYOMA products; band bawah pink → merah) (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | gradientShift | 8s (terukur di CSS) | ease infinite | terverifikasi |
| 3 | moveBackground | 10s (terukur di CSS) | alternate infinite | terverifikasi |
| 4 | Transisi transform | .3s / .4s (terukur di CSS) | ease | terverifikasi |
| 5 | Transisi opacity | .4s (terukur di CSS) | tidak tercatat | terverifikasi |
| 6 | Transisi background + border-color | 0.2s (terukur di CSS) | tidak tercatat | terverifikasi |
| 7 | Lingkaran putih di atas logo | lingkaran putih besar kadang muncul di atas logo kiri atas (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Hero image pending lalu termuat | hero image pending (1904×1071) lalu termuat sebagai penyelam bawah air (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Client-logo row pending (7 pending) | 7 logo pending sekaligus, area blank (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Carousel/marquee Previous/Next | kontrol Previous/Next; Previous disabled di posisi pertama (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10. H1 counts: 1/1/0/1/1/1 (index/pricing/about/blog/contact/careers). (Koreksi Agot 28 Nov 2026: koordinator menulis 13; R1/R7/R10 tidak terisi — lihat spec.)
