# PROMPT FINAL — Module Nine West (#777, Lapa, batch 156)

Replika 1:1 homepage Module Nine West (https://moduleninewest.example) + 5 sub-halaman, dari laporan inspeksi visual batch 156 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. TIDAK ADA testimoni di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://moduleninewest.example — dicek terminal 28 Nov 2026, homepage 192.630 byte, CSS 2 file (Webflow 156.001 karakter; locomotive-scroll.css 404 Not Found), total 156.015 karakter.
- Font: ABC Social, ABC Social Condensed, GT America Mono.
- Warna token: #b9d5e6 (biru pucat), #475e3d (hijau olive), #f7f7f5, #222, #c2c9be.
- Durasi & easing: marquee animation scroll 5s linear infinite (inline &lt;style&gt;); transition all .3s (17×); transform .6s; opacity .15s; underline transition transform 0.4s ease-out (inline &lt;style&gt;); animation spin .8s linear infinite; keyframes spin. Easing: ease-out (underline), selebihnya tidak tercatat.
- H1: &lt;h1 class="site-logo logo-text"&gt; "Module Nine West" di HTML mentah; font-size 14.49vw (site-logo) / 15.3vw (logo-text), letter-spacing -5px, line-height 100%, warna var(--blue) #b9d5e6. Hero intro: .logo-text opacity:0; .transition-handler transform:translate(0px,100%) — tanpa durasi tercatat.
- Layout & mobile: breakpoint 991px, 767px, 479px. Radius tersering: 2px, 3px, 4px. Ukuran teks tersering: 11px, 16px, 24px, 40px. prefers-reduced-motion: 0 aturan.
- 3 &lt;video&gt; di HTML mentah (autoplay, loop, muted, playsinline, poster); 1 &lt;iframe&gt; = Google Tag Manager tersembunyi; 0 "loader"; 0 "cookie" di HTML mentah.
- Folder ~/workspace/b156-work/cek/Module Nine West sudah dipakai untuk inspeksi; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hijau olive #475e3d, biru pucat #b9d5e6, krem #f7f7f5, teks #222. Font ABC Social Condensed untuk heading, ABC Social untuk body, GT America Mono untuk label. Radius 2px. Header hijau olive dengan nav biru pucat.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Module Nine West homepage (moduleninewest.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header (olive): dotted logo + "WORK", "STUDIO", "NEWSLETTER", "CONTACT".
- Hero (olive): H1 "Module Nine West" (huge pale-blue, letter-spaced) + a large empty green area below the H1. Note panel: on returning to the homepage the hero was briefly solid green with no text before the H1 rendered.
- Three-column strip: "WORKING WITH..." / "NEWS" ("Welcome to Windsor Hardware, Studio HENRY WILSON, Papinelle, Flo &amp; Frankie..." + "1 MIN READ") / "WHAT WE DO" ("WE HELP LIFESTYLE BRANDS ON SHOPIFY POSITION THEMSELVES AS THE PREMIUM SOLUTION TO THEIR IDEAL CUSTOMERS.").
- Repeating marquee "STUDIOHENRYWILSON" + note panel: beside a photograph of a sculptural stone lamp against a concrete wall.
- "RESOURCES" (H2) — 9 numbered items 001–009: "CHOOSING THE RIGHT ECOMMERCE PLATFORM", "VETTING YOUR DESIGN + DEVELOPMENT PARTNERS", "THE ECOMMERCE BRAND'S GUIDE TO UX", "UTILISING UI DESIGN FOR ECOMMERCE SUCCESS", "HOW TO WORK WITH A SHOPIFY DEVELOPER", "QA + TESTING YOUR NEW WEBSITE", "ACHIEVING DIGITAL AUTONOMY POST-LAUNCH", "A GUIDE TO EFFECTIVE CHANGE MANAGEMENT", "TROUBLESHOOTING WEBSITE BUGS".
- "INSIGHT" (H2) — carousel 1 of 2: "How To Create Viral Compounding Profits - Without Any Ad Spend", "4 MIN READ", Previous/Next controls.
- "FEATURED" (H2) — carousel 1 of 3: "HEIREST - DESIGN - BUILD - SHOPIFY PLUS - 100k CONFIGURATIONS - BUILD YOUR OWN". Note panel: three autoplay background videos are present in the raw HTML but no video was observed playing in the browser. Statement "Through innovation and artful design, we lead lifestyle brands towards their ecommerce independence." + prose beginning "An aesthetically pleasing interface is just one part of a well-designed website. Strategic content e..." + "GET IN TOUCH" link.
- "SELECT CLIENTS" (H2) — Abel (AB-01, ACCESSORIES, NZ, SHOPIFY PLUS), ACME, Becuming, Blunt Umbrellas, Deadly Ponies, Elle &amp; Riley, Flooring Xtra, Halcyon, Leif, Muse, Nodi, RUBY, Two Islands, Woodwrights. Note panel: full-bleed studio/team photograph; 8 images reported unavailable at one scroll step although visible in the screenshots. "OUR APPROACH" and "OUR FOCUS" with "FIND OUT MORE" links.
- Newsletter: "IMPOSSIBLY PERSUASIVE ECOMMERCE" + "Sign up to our newsletter for ecommerce tools and features, marketing ideas and data-led strategies." + "SIGN UP TO NEWSLETTER".
- Footer (olive): "L1/36 KARAKA ST EDEN TERRACE AUCKLAND 1010 NEW ZEALAND", "INSTAGRAM", "LINKEDIN", "NEWSLETTER", "SCORECARD", "PRIVACY POLICY", "Module Nine West LABS", "ROADMAP", "2026 S/A", giant cropped pale-blue "Module Nine West" wordmark at the bottom. Note panel: the page content contains "Verification failed" with "Troubleshoot" / "Cloudflare" links at the very end; no visible challenge. NO cookie dialog, NO prices.

SUB-PAGES:
- pricing.html, about.html, blog.html — IDENTICAL plain white 404 pages: H1 "Page not found" only. No H2s, no navigation, no footer, no other copy. Title "404 - Page not found".
- contact.html — dark charcoal page. NO H1. H2s "FIND US" and "GET IN TOUCH". H3 intro: "If you're a brand on Shopify (or keen to switch), we'd love to hear from you." Two columns: left, pug-dog photograph (labelled panel) + "FIND US" with "L1/36 KARAKA ST, EDEN TERRACE, AUCKLAND 1010, NEW ZEALAND", "+64 9 889 2025", "hello@moduleninewest.example"; right, enquiry form "SA Website Contact Form" with fields "Name*", "Email*", "Company Name", "Website URL*", "How can we help?", "Select one" / "Select project type", "Budget", "What is your current platform?", "Start date", and a disabled "Let's Talk" button + note that the form was observed only, not filled. Same newsletter block and footer as the homepage + the "Verification failed" / Cloudflare note.
- careers.html — replicates /studio (the /careers URL redirects there). NO H1. H2s "ABOUT", "OUR PROCESS", "OUR SERVICES", "THE TEAM". Copy: "We're Module Nine West, a premium ecommerce studio...", "We partner with lifestyle brands that see their website as the most important asset of their business.", "We're a small, dedicated team...", "Design, development, and ongoing support...", "We're a fully remote team of dedicated ecommerce specialists." Note panel: this is an About/Studio page, not a careers page. "OUR PROCESS" and "OUR SERVICES" as note panels (details not recorded). "THE TEAM" — Sophie (Director), Matt (Director), Alex (Ecommerce Strategist), Ash (Design Director), Dan (Head of Design), Lauren (Design Lead), Lana (Head of Development), Callum (Developer), Roshni (Ecommerce Strategist), Shaan (Ecommerce Strategist). Same newsletter block and footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b156-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 intro (huruf translate + opacity 0) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Marquee "STUDIOHENRYWILSON" | animation scroll 5s linear infinite ada di CSS (inline &lt;style&gt;) | linear | terverifikasi |
| 4 | Carousel INSIGHT | transition all .3s ada di CSS | tidak tercatat | terverifikasi |
| 5 | Carousel FEATURED | transition all .3s ada di CSS | tidak tercatat | terverifikasi |
| 6 | Underline animation (hover tautan) | transition transform 0.4s ease-out ada di CSS (inline &lt;style&gt;) | ease-out | terverifikasi |
| 7 | Tombol/hover umum | transition all .3s ada di CSS (17×) | tidak tercatat | terverifikasi |
| 8 | Video | 3 <video> di HTML mentah (autoplay, loop, muted, playsinline); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 9 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | tidak terverifikasi |
| 10 | Gambar pending | 8 gambar dilaporkan tidak tersedia di satu langkah scroll, tapi terlihat di screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (6V/2B/2X); sel Durasi/Easing terisi: 10. H1 counts: 1/1/1/1/0/0 (index/pricing/about/blog/contact/careers).
