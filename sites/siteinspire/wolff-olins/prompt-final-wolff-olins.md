# PROMPT FINAL — Ridgeline 742 (#850, SiteInspire, batch 170)

Replika 1:1 homepage Ridgeline 742 (https://ridgeline742.example) + 5 sub-halaman (/about, /contact live; /pricing, /blog, /careers tampil kosong lalu kembali ke homepage), dari laporan inspeksi visual batch 170 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;h1&gt; di hero/konten utama homepage (H1 hanya di footer). JANGAN membangun pesan 404 (tidak ada 404 di situs ini).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline742.example — dicek terminal 28 Nov 2026, homepage 173.945 byte, CSS 2 file, total 59.111 karakter.
- Font: Monument-Grotesk, Untitled-Serif, WO.
- Warna token: #ffffff; #000000; #fff84b (kuning footer); #00ff47; #616161; #818181; #8a8a8a; #bfbfbf; #111111; #007aff.
- Durasi & easing: duration class 200 / 300 / 500 / 700 / 1000 ms; transisi .15s (9×), .5s, 1s, .2s, .3s, .7s, 1.2s, .65s; bounce .5s ease-out infinite alternate; fadeIn .5s / .8s ease-out both; marquee / marquee2 15s linear infinite; pulse 1.5s ease infinite alternate; swiper-preloader-spin 1s linear infinite; easing tersering cubic-bezier(.4,0,.2,1) 12×, ease-out 12×.
- Layout & mobile: font-size tersering 1.25rem, 1.875rem, 2.1875rem, 2.8125rem, 3.4375rem; radius tersering 9999px, 50%, .25rem, 1.75rem, .5rem; breakpoint 375 / 400 / 640 / 768 / 1024 / 1280 / 1536 px; prefers-reduced-motion ada (1 aturan).
- H1 di HTML mentah: 1 ("2026 Ridgeline 742", footer) — build mengikuti browser. 5 &lt;video&gt;; 21 &lt;img&gt;; 0 iframe; 0 "USD"; 8 "cookie".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks hitam, footer kuning #fff84b, aksen hijau #00ff47. Font Monument-Grotesk / Untitled-Serif.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Ridgeline 742 homepage (ridgeline742.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Ridgeline 742"; replica navigation links Work, What We Do, News, Contact, Careers.
- Hero slider: note panel "Note: the first load rendered as a blank white viewport (navigation only, no hero image or logo visible); the hero image appeared later. There is no H1 in the hero or main content of this page." H3 "Sandals & Beaches Resorts" + "Slide 02/12" + "Previous"/"Next" buttons + note panel "Note: the hero slider auto-advances — the slide changed between views (Sandals, slide 02/12; then Ubisoft Anno; then Blank Street). The other slider slides are: Blank Street, Benefit, Ubisoft Anno, Lloyds, Decathlon, Bite Back, Patreon, LG Electronics, New York Botanical Garden, Bergdorf Goodman, The Met."
- Sections in order: H2 "Our Ambition" + "Ridgeline 742 creates transformative brands that move businesses, people and the world forward."; labelled iframe panel "Ridgeline 742 Showreel 2025" with "play pause" + note panel "Note: the showreel iframe area showed as a large blank white band with no video visibly playing."; H2 "Selected Work" with H2s "Sandals & Beaches Resorts", "Lloyds", "Decathlon", "Benefit", "Blank Street" + note panel "Note: the "Sandals & Beaches Resorts" tile and the large "Decathlon" tile each showed as a solid grey rectangle with no image, and the "Benefit" tile showed text with a blank white image area. The Lloyds (green) and Blank Street (photograph) images did render."; H2 "Featured News" with H2s "Cannes Lions announces 2026 Shortlisting Jury line-up", "Meet Apple’s New Brand Mascot, ‘Lil Finder Guy’", "Unafraid to flip the script", "Why brands are re-embracing the power of the tagline", "Why Japan and Korea are outsmarting Western brands with mascots", "By leaning into change, luxury is learning to thrive", "The people behind the pivot: Engagement within brand transformation", "Dear 1965, thanks for the blueprint." + note panel "Note: all "Featured News" card thumbnails were blank (white/light-grey, no images) in both rows."
- Footer (yellow): "Talk to us or ask us anything"; links "Contact Us", "Cookie Policy", "Privacy Notice", "LinkedIn", "X", "Instagram", "YouTube", "Archive", "Back to top"; H1 "2026Wolff Ridgeline 742" + note panel "Note: the only H1 on this page is in the footer, rendered "2026 Ridgeline 742". There is no H1 in the hero or main content."
- Cookie banner (fixed bottom, white): "By clicking ‘Accept All Cookies’, you agree to the storing of cookies on your device…" with buttons "Cookies Settings", "Reject All", "Accept All Cookies", "X" + note panel "Note: the cookie banner was present in the page from the first load, visibly rendered at the bottom from the reload onwards and still showing at the end. It was not dismissed. After the single reload the page stayed at the footer (scroll position restored)."

SUB-PAGES:
- pricing.html — Title "Ridgeline 742". Empty main area + note panel: "Note: this page's main area is completely empty — header and yellow footer only, no pricing content and no prices at all. No 404 message or 404 page was shown. After a short delay the tab had returned to the homepage (https://ridgeline742.example) — a delayed client-side return to home rather than an immediate redirect or a 404. No cookie banner was present on this page." Footer with H1 "2026Wolff Ridgeline 742". No cookie banner.
- about.html — Title "What We Do – NY / LDN / LA / SF — Ridgeline 742". Note panel "Note: there is no H1 in the main content of this page; the only H1 is in the footer. No cookie banner was present in the top view." H2 "Our Approach" + "Ridgeline 742 is a global brand consultancy, founded in 1965, with offices in New York, London, Los Angeles and San Francisco, working at the intersection of brand, culture and experience." H2s "Brand", "Culture", "Experience", "Team" + note panel "Note: the large area below the intro rendered blank white in the screenshot. No prices and no named testimonials were seen in the top of the page." Footer with H1 "2026Wolff Ridgeline 742". No cookie banner.
- blog.html — Title "Ridgeline 742". Empty main area + note panel: "Note: this page's main area is completely empty (blank white, header only, footer below the fold). No headings other than the footer H1 "2026Wolff Ridgeline 742", no posts, no prices and no 404 message. On re-observation a short time later the tab had returned to the homepage (https://ridgeline742.example) — a delayed client-side return to home rather than an immediate redirect or a 404." Footer with H1 "2026Wolff Ridgeline 742". No cookie banner.
- contact.html — Title "Contact — Ridgeline 742". Intro "An invitation to start a conversation — the team would love to hear from you." Four city blocks, each with an H1 and H2s: H1 "London" + H2s "Find us", "Recruitment", "Media & PR", "New business"; H1 "New York" + H2s "Find us", "Recruitment", "Media & PR", "New Business"; H1 "San Francisco" + H2s "Find us", "Recruitment", "Media & PR", "New business"; H1 "Los Angeles" + H2s "Find us", "Recruitment", "Media & PR", "New Business". Note panel "Note: no prices. No email addresses, phone numbers or street addresses were recorded in the report for this page. The large black area below the intro, with "Previous" and "Next" controls, rendered blank — no city imagery or map was visibly shown there." "Previous"/"Next" buttons. Footer with H1 "2026Wolff Ridgeline 742" + note panel "Note: the report lists 4 city H1s for /contact and does not separately record the footer H1 on this page; the shared footer carries the "2026Wolff Ridgeline 742" H1 on the other five pages, so it is built here too." Cookie banner present.
- careers.html — Title "Ridgeline 742". Empty main area + note panel: "Note: this page's main area is completely empty (blank white, header only, footer below the fold). No headings other than the footer H1 "2026Wolff Ridgeline 742", no jobs, no prices and no 404 message. On re-observation a short time later the tab had returned to the homepage (https://ridgeline742.example) — a delayed client-side return to home rather than an immediate redirect or a 404." Footer with H1 "2026Wolff Ridgeline 742". No cookie banner.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b170-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero slider auto-advance | tidak tercatat (interval auto-advance tidak tercatat) | tidak tercatat | terverifikasi |
| 2 | fadeIn | .5s / .8s (terukur di CSS) | ease-out | terverifikasi |
| 3 | marquee / marquee2 | 15s (terukur di CSS) | linear infinite | terverifikasi |
| 4 | bounce | .5s (terukur di CSS) | ease-out infinite alternate | terverifikasi |
| 5 | pulse | 1.5s (terukur di CSS) | ease infinite alternate | terverifikasi |
| 6 | swiper-preloader-spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | Transisi opacity / background-color / color / max-height | .2s / .5s / 1s (terukur di CSS) | ease-out | terverifikasi |
| 8 | Transisi .15s (tersering) | .15s (terukur di CSS, 9×) | tidak tercatat | terverifikasi |
| 9 | Load pertama blank putih | viewport putih kosong saat load pertama, hero image muncul belakangan (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Halaman kosong lalu kembali ke homepage | tidak tercatat | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14. H1 counts: 1/1/1/1/5/1 (index/pricing/about/blog/contact/careers).
