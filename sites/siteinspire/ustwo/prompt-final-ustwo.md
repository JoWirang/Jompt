# PROMPT FINAL — Beacon Labs 24 (#890, SiteInspire, batch 178)

Replika 1:1 homepage Beacon Labs 24 (https://beaconlabs24.example) + 5 sub-halaman (/pricing, /contact, /careers 404 "Four, Oh! Four"; /about halaman server 403 polos; /blog load), dari laporan inspeksi visual batch 178 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Testimoni hanya nama Jasmine Skee (teks tidak dikutip).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs24.example — dicek terminal 28 Nov 2026, homepage 185.615 byte (HTTP 200), CSS eksternal TIDAK ADA yang direferensikan di HTML mentah; 6 blok &lt;style&gt; inline, total 64.520 karakter.
- Font: ABC Diatype (Condensed), DM Mono, Georgia, Noto Sans JP, ZenKakuGothicAntique.
- Warna token: #fff, #2b2b2b, #f6f6f6, #000, #0fa (mint), #2306eb (biru), #ff4d00 (merah), #9913ff, #e04300, #fa99ff, #5e5e5e, #ff9214, #ffe70a, #18049f, #18ffff, #006618, #d0ff14.
- Durasi & easing: placeholder-reveal .6s ease-out (0% {--placeholder-blur:16px}); animate-in var(--duration) var(--timing) var(--delay) both (0% translate3d); animate-fade-in (0% opacity:.01); --transition: all .3s ease-out; transisi all .2s/.3s ease-in-out/ease-out/linear, background .3s, fill .2s, opacity .15s/.2s/.25s/.3s/.4s, transform .2s, padding .25s, visibility .2s; easing tersering ease-in-out (×26), ease-out (×9).
- Keyframes: animate-fade-in, animate-in, placeholder-reveal.
- Layout & mobile: breakpoint 430/768/769/1023/1024/1025/1250/1550px; prefers-reduced-motion: reduce (×3); radius 5rem, 50%, 10px, 4rem, 1.75rem, 2rem, 3rem, 6rem; font-size 1em, 100px, 200px, 2em, 16px, 15px, 18px.
- H1 mentah: 1; 0 &lt;video&gt;; 0 &lt;iframe&gt;; 13 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan dengan teks hitam #2b2b2b; aksen mint #0fa, biru #2306eb, merah #ff4d00; footer hitam; font "ABC Diatype" untuk display dan body.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Beacon Labs 24 homepage (beaconlabs24.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Beacon Labs 24 | Digital Product Studio"):
- Cookie banner (fixed at the top, on every ustwo-branded page): "We use optional analytics cookies to understand how people use our site. Read more." + buttons "Allow" and "No, thanks" + note panel that it was present on the homepage and on every ustwo-branded sub-page, never dismissed, fixed at the top and remained visible in every homepage screenshot, including at the footer.
- Header: handwritten-style "Beacon Labs 24" logo + nav "Services", "Work", "AI", "Insights", "Our story", "Contact us".
- H1 (visible, large, over several lines): "DIGITAL PRODUCTS PEOPLE STICK WITH".
- Intro: "We design and build digital experiences with human centred design and deep technical expertise." + summarised intro (the studio designs and builds digital experiences with human-centred design and deep technical expertise, and for 20 years its global studio has partnered with organisations to build products used by millions).
- Client feedback: "9.6/ 10" + "Our client feedback score in our most recent independent survey, June 2026."
- Client-logo strip (static list + note panel that each logo appears twice in the page structure and the strip is presented as a continuous strip, but movement itself was not confirmed in the still views): Google, DeepMind, Reuters, HSBC, Samsung, Lilly, Peloton, L’Oréal, National Grid.
- "WHAT WE DO" (plain text label) + H2 "Our breadth of capabilities and the depth of our expertise will help you build more impactful products."
- Capabilities (H2 + summarised copy): "People-first AI" (building AI-enabled experiences and using AI in the toolkit to better serve end users); "Full stack" (a comprehensive design and development studio with cross-functional teams); "Play Thinking" (game-design principles to make products people want to engage with); "Behavioural science" (designing for intrinsic motivation to drive lasting change).
- "OUR APPROACH" (plain text label) + work items: "RVO HEALTH" — H3 "Transforming health coaching in the US with human centric AI"; "NEWS" — H2 "Google DeepMind’s Simon Bouton joins Beacon Labs 24 Board"; "MAVIE" — H3 "Expert wellness support for modern motherhood"; "THE I PAPER" — H3 "Translating impartial journalism into a distinctive digital experience"; "AI" — H2 "AI makes good design systems faster and bad ones messier". No dates or categories were shown.
- Testimonial: name "Jasmine Skee" only + panel "quote text not verified" + button "Show another quote" (not clicked).
- "RESPONSIBILITY" (plain text label) + H2 "We’re a Certified B Corp and employee-owned, guided by our sustainability and net-zero commitments." + link "How we work responsibly" + group photo of employees at an annual social day (labelled panel).
- Footer (black): links "Services", "Work", "AI", "Insights", "Our story", "Employee owned", "Responsibility", "Join us", "Contact us"; "Follow us" with Instagram and LinkedIn; "Sign up to our newsletter"; green-servers and accessibility statements; "Cookie Policy | Website Terms of Use" and "Our Policies | Legal"; badges "Proudly employee owned", "Crown Commercial Service Supplier", "Cyber Essentials Certified Plus", "ISO 27001 Information Security Management", "Certified B Corp Corporation"; "Copyright © Beacon Labs 24 Ltd 2026. All rights reserved."; very large footer wordmark "LONDON HELLO MALMÖ HEJ OLÁ HEY LISBON HI NEW YORK HALLO" with a circular "@" button in the centre + note panel that the city names are shown without street addresses and the wordmark is presented as a continuous strip cropped at the left and right edges of the viewport, but movement itself was not confirmed in the still views. No email, address or phone in the footer.

SUB-PAGES:
- pricing.html / contact.html / careers.html (title "Beacon Labs 24 | Digital Product Studio") — 404s. Header + cookie banner + H1 "Four, Oh! Four" + "Sorry, can't find the page you're looking for." + links "Take me home", "Services", "Work", "Our story", "Join us", "Contact us" + normal black footer. No contact form, email, address or phone on /contact; no jobs or careers content on /careers.
- about.html (title "403 Forbidden") — plain white server page ONLY: H1 "Forbidden" + "You don't have permission to access this resource." No Beacon Labs 24 header, navigation, cookie banner, H1 about the company, or footer. Note panel that /about returned a plain server 403 page, not a 404 and not ustwo-branded content — no Beacon Labs 24 copy is built here.
- blog.html (title "Beacon Labs 24 Insights - Page 1") — header + cookie banner + label "INSIGHTS" + H1 "Ideas and perspectives from the work we do and the things we care about." + article cards, the first three headed "AI has moved the bottleneck from making to thinking", "AI makes good design systems faster and bad ones messier" and "Build brand authority to improve how you show up in AI-generated answers" + note panel that three article thumbnails were pending at sampling; in the screenshot the left and right cards in the first row were blank pale-grey rectangles, while the middle card showed a purple/teal graphic with the text "AI MAKES GOOD DESIGN SYSTEMS FASTER AND BAD ONES MESSIER".

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b178-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Placeholder-reveal (gambar menajam saat load) | .6s ease-out (terukur di CSS, placeholder-reveal) | ease-out (terukur di CSS) | terverifikasi |
| 2 | Animate-in | var(--duration) var(--timing) var(--delay) both (terukur di CSS; nilai variabel tidak tercatat) | tidak tercatat | terverifikasi |
| 3 | Transisi umum (--transition) | .3s ease-out (terukur di CSS, --transition: all .3s ease-out) | ease-out (terukur di CSS) | terverifikasi |
| 4 | Transisi opacity | .15s/.2s/.25s/.3s/.4s (terukur di CSS) | ease-in-out / ease-out / linear (terukur di CSS) | terverifikasi |
| 5 | Transisi transform / background / fill | .2s/.3s (terukur di CSS) | ease-out / ease-in-out (terukur di CSS) | terverifikasi |
| 6 | Strip logo klien (strip kontinu) | strip kontinu, gerakan tidak terkonfirmasi di still (terverifikasi observasi) | durasi tidak diketahui (tidak tercatat) | terverifikasi |
| 7 | Wordmark footer kota (strip kontinu) | strip kontinu, gerakan tidak terkonfirmasi di still (terverifikasi observasi) | durasi tidak diketahui (tidak tercatat) | terverifikasi |
| 8 | Cookie banner fixed di atas | banner tetap di atas viewport sepanjang scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 13 &lt;img&gt; di HTML mentah | 13 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 11. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
