# PROMPT FINAL — Beacon Labs 571 (#851, SiteInspire, batch 171)

Replika 1:1 homepage Beacon Labs 571 (https://beaconlabs571.example) + 5 sub-halaman (/about, /careers live; /pricing, /blog, /contact 404), dari laporan inspeksi visual batch 171 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (tidak ada testimoni yang teramati).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs571.example — dicek terminal 28 Nov 2026, homepage 43.467 byte, CSS 3 file, total 1.760.850 karakter.
- Font: HelveticaVariableforRGAW05, HelveticaNowDisplay, HelveticaNowMicro, HelveticaNowText, HelveticaNeue.
- Warna token: #3c3b3b; #4e4e4e; #000000; #ffffff; #e6e6e6; #f2f2f2; #d9d9d9; #b3d4fc.
- Durasi & easing: hero_fadeIn 1s ease-out delay 4s forwards; cannes-login spin 1s linear infinite; spinner square-loader 2s ease infinite / 2s ease-in infinite; logo-live blink 2.5s infinite; moveUp/moveDown .1s forwards; fadeIn .5s ease-in-out; transisi color/all .3s ease-in-out; transform .5s ease; all .25s/.2s ease-in-out.
- Layout & mobile: font-size tersering 1.6875rem, .894375rem, 1.04625rem, 1.198125rem, 1.501875rem, 2.244375rem, 3.00375rem, 1.125rem, 1rem; radius 8px; breakpoint min-width 768 / 1024 / 1280 / 1440 / 1920 / 2560 px.
- H1 di HTML mentah: "Beacon Labs 571, Marketing Agency" (class .layout_mainTitle__9gtlX, font-size 3rem, position absolute, left -9999px — H1 tersembunyi visual). Build mengikuti observasi browser (H1 "Beacon Labs 571"). 0 &lt;video&gt;; 4 &lt;img&gt;; 1 iframe (GTM noscript saja, bukan konten); 0 "USD".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam-putih minimal, teks ink #3c3b3b, hitam #000000. Font HelveticaNowDisplay / HelveticaNeue.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Beacon Labs 571 homepage (beaconlabs571.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header (sticky): logo "Beacon Labs 571"; replica navigation links Work, About, News, Contact, Careers.
- Hero: H1 "Beacon Labs 571" + strapline "We design intelligent brand systems that help businesses get ahead." + note panel "Note: the hero showed a large black band below the headline on the first scroll step. No video or iframe element was listed on the page."
- Sections in order: H2 "Work" with tiles "Google Health", "Nike", "TADA", "Verily", "Samsung" + note panel "Note: images loaded lazily with blurred placeholders — at one step the Nike tile area was blank white and the TADA tile showed a blurred purple placeholder; both resolved on later steps. No image was reported unavailable."; H2 "What we do" with "Brand", "Experience", "Media", "Content", "Technology", "AI" + note panel "Note: each service has sub-services in the page; the sub-service names were not recorded in the report and are not built here."; H2 "NEWS" with "FutureVision 2026" and "Beacon Labs 571 at the World Economic Forum"; H2 "Join Beacon Labs 571".
- Footer: giant "Beacon Labs 571" wordmark (div, not a heading) + note panel "Note: the footer’s giant Beacon Labs 571 wordmark was partly covered by the cookie banner during the observation."; country links AE, AR, AU, BR, DE, ID, JP, SG, UK, US; X, Instagram, LinkedIn; "Our companies", "Terms", "Cookies", "CCPA Privacy Notice", "Privacy Policy", "Press & Media", "Scam Alert".
- Cookie banner (fixed bottom): full banner text + buttons "Accept" / "Decline" + note panel "Note: the cookie banner was present throughout the homepage scroll and after reload, and was not dismissed."

SUB-PAGES:
- pricing.html — 404, no redirect. Title "Beacon Labs 571 | Page Not Found". H1 "404". "That page has left the building." + "Don’t worry, your next favorite page is just a click away." Buttons "Go to Homepage" and "Contact Us". Note panel: "Note: /pricing is a 404 — there is no pricing content at all. No cookie banner was shown on this page. No pending or unavailable images; the 404 template rendered fully." NO cookie banner on this page.
- about.html — Title "Beacon Labs 571 | About Us". H1 "Beacon Labs 571, MARKETING AGENCY" + note panel "Note: the hero image (1904 × 780) was still pending on a second observation, so the whole hero area above the grey band was blank white and the H1 text, present in the page, was not visible in the screenshot." H2 "Global Leadership" + the 18 names: Robin Forbes, Tiffany Rolfe, Tom Morton, Michael Olaye, Jess Greenwood, Nick Coronges, Stephen Plumlee, Ashish Prashar, Ben Williams, Seungjoon Kim, Erin Lynch, Anthony Tinsley, Erin Lanuti, Matt Marcus, Lauren Smith, Jessica Bastian, Barry Wacksman, Jonathan Kopp. Cookie banner present.
- blog.html — 404, no redirect. Title "Beacon Labs 571 | Page Not Found". H1 "404", same text and buttons as /pricing. Note panel: "Note: /blog is a 404 with the same “Page Not Found” template as /pricing. The site’s own navigation “News” area points under /blog, yet the direct URL is a 404. No cookie banner was shown on this page. No pending or unavailable images." NO cookie banner.
- contact.html — 404, no redirect. Title "Beacon Labs 571 | Page Not Found". H1 "404", same text and buttons as /pricing. Note panel: "Note: /contact is a 404 with the same “Page Not Found” template as /pricing and /blog. “Contact” is a link in the site’s own main navigation, yet the direct URL is a 404. No cookie banner was shown on this page. No pending or unavailable images." NO cookie banner.
- careers.html — Title "Beacon Labs 571 | Careers". H1 "Beacon Labs 571, MARKETING AGENCY" + note panel "Note: the hero image (1904 × 780) was still pending on a second observation, leaving the whole hero blank white and the H1/H2 text invisible in the screenshot although present in the page." H2 "Don’t just work here. Belong here." H2 "CULTURE COLLECTIVES". H2 "ASSOCIATES" + note panel "Note: the “ASSOCIATES” heading is rendered letter-by-letter on the live site." H2 "OPEN ROLES" with groups "Addition — 2", "Creative — 4", "Strategy — 2", "Studio — 1", "Talent — 1", "Technology — 3" + note panel "Note: 13 open roles in total, in collapsed groups; individual role titles were not recorded in the report and are not built here." Cookie banner present.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b171-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Black band hero di bawah headline | tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Lazy loading blurred placeholders | gambar termuat lazy dengan blurred placeholder (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Hero image /about pending (1904 × 780) | hero image masih pending saat observasi kedua, hero putih kosong (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Hero image /careers pending (1904 × 780) | hero image masih pending saat observasi kedua, hero putih kosong (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | hero_fadeIn | 1s (terukur di CSS) | ease-out, delay 4s, forwards (terukur di CSS) | terverifikasi |
| 6 | cannes-login_spinn | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | spinner square-loader | 2s (terukur di CSS) | ease infinite / ease-in infinite | terverifikasi |
| 8 | logo-live blink | 2.5s (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | Transisi color / all | .3s (terukur di CSS) | ease-in-out | terverifikasi |
| 10 | Transisi transform | .5s (terukur di CSS) | ease / ease-in-out | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
