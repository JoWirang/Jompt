# PROMPT FINAL — Beacon Labs 50 (#761, Lapa, batch 153)

Replika 1:1 homepage Beacon Labs 50 (https://beaconlabs50.example) + 5 sub-halaman, dari laporan inspeksi visual batch 153 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN invent testimoni — testimoni dibangun sebagai panel "quote text not verified" berisi NAMA saja.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs50.example — dicek terminal 28 Nov 2026, homepage 174.207 byte, CSS 16 file, total 109.564 karakter (Next.js).
- Font: Figtree (body, --font-figtree) + Source Serif 4 (display). File woff2: 68d403cf9f2c68c5-s.p.012bmydply3go.woff2 (preload).
- Warna token: #ff9c31 (oranye), #face9f, #fbf3eb (krem), #fff8e0, #501d08 (cokelat gelap), #ffcb31, #fdbc59.
- Durasi & easing: transition .15s / .2s / .3s; FAQ accordion max-height .3s ease-in-out; dialog-modal-in .2s / dialog-panel-in .3s; spinner .8s linear infinite; menuSlideDown/menuSlideUp .25s forwards; swiper-preloader-spin 1s linear infinite; spin 500s linear infinite. Easing tersering: linear (38×), ease-in-out (2×), ease (1×).
- Breakpoint: max-width 479px / 767px / 991px; min-width 1296px. Radius tersering: 100rem / 999rem (pill), 1rem, 9999px, 50%. Container max-width 80rem. prefers-reduced-motion: 2 aturan.
- H1 di HTML mentah: "Your support should be, too." (dengan &lt;br&gt;) — SAMA dengan observasi browser.
- 2 elemen &lt;video&gt; di HTML mentah (loop, muted, playsInline, poster /videos/dawn-cards_smaller_poster.0000000.jpg) TIDAK terlihat sebagai video player di browser; TIDAK dibangun sebagai video.
- 0 "We use cookies" di HTML mentah (5× "cookie" saja) — dialog cookie di-render JS, terlihat di browser.
- Folder /tmp/dawn-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem #fbf3eb, teks cokelat gelap #501d08, aksen oranye #ff9c31. Font display serif (Source Serif 4) untuk heading, Figtree untuk body. Tombol pill radius 999rem. Header sticky. Kartu putih radius 1rem, border krem.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Beacon Labs 50 homepage (beaconlabs50.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Sticky header: sun icon + "Beacon Labs 50" logo left; nav links "Blog", "How it works". No header CTA button.
- Hero (two columns): left visual text "Your mind is always on." (serif, NOT an H1); right H1 "Your support should be, too." (with line break after "support"); paragraph "Beacon Labs 50 is 24/7 support for your mind. Created by renowned clinicians, it gives you the support you need, right when you need it."; buttons "Get the app" (orange pill) and "How it works". Below: a labelled note panel "Video area (hero cards)" stating 2 video elements exist in raw HTML (loop, muted, playsInline, poster image) but no video was seen playing in the browser observation. NO &lt;video&gt; tag.
- Section "24/7 support for your mind" (H2) with 4 cards, each H3 + one descriptive sentence following the report summary: "You deserve better than waiting for the next appointment."; "You're not one-size-fits-all. Neither is Beacon Labs 50."; "Private by design"; "Real growth, over time".
- Experts section: heading "Built by clinicians and scientists" + summary paragraph (Beacon Labs 50 founded by clinicians and scientists, care reimagined for everyday life, not just another wellness app) + 3 people: Ripal Shah, Tom Insel, Wendy Mendes, each with "Verified by Beacon Labs 50's Clinical Team" and a "Verified" label.
- "From the past" (H2) vs "To the future" (H2) comparison lists: past — "Waiting rooms", "Long waits between sessions", "One-size-fits-all advice", "Forgetting how far you've come"; future — "24/7 support for your mind", "Support the moment you need it", "Understanding that adapts to you", "Growth you can actually see".
- Testimonials: H2 "See how Beacon Labs 50 helps others, and find out what it can do for you." + 6 note panels, NAME ONLY (Sam G.; M.C.; Vatsal G. Thakkar; Tom Insel; Wendy Mendes; Ripal Shah), each with the text "Quote text not verified — name only, as recorded in the observation report." NEVER write the quote texts.
- FAQ: H2 "Here are a few things you might be wondering." + 5 collapsible questions ("What is Beacon Labs 50?"; "Is Beacon Labs 50 safe?"; "How does Beacon Labs 50 work?"; "Is Beacon Labs 50 a replacement for therapy?"; "Who is behind Beacon Labs 50?") with short descriptive answers following the report summary (AI for mental wellbeing built with clinicians; private/secure; not a replacement for therapy). Button "Get the app" below.
- Footer: links "Beacon Labs 50 home", "hello@beaconlabs50.example", "TikTok", "Facebook", "Instagram", "©2026 Sword Health, Inc. All rights reserved.", "Terms and Conditions", "Privacy Notice", "Cookie Preferences", "Consumer Health Notice". Disclaimer exactly: "Beacon Labs 50 is not therapy, medical diagnosis, or crisis support. If you are in crisis, call or text 988, call 911, or seek professional care."
- Cookie dialog fixed at the bottom of every page, exact text: "We use cookies to optimize your browsing experience for the purpose of personalizing and measuring the effectiveness of ads. By clicking "OK," You confirm your consent to use cookies. Privacy Notice" with buttons "Manage Cookies", "Decline", "Allow All", "Dismiss Banner" (X).

SUB-PAGES:
- pricing.html, about.html, contact.html, careers.html — IDENTICAL 404 pages: title "404 Not Found | Beacon Labs 50 AI Mental Wellbeing", H1 "404. Sorry, page not found.", text "The page you're looking for doesn't exist or has been moved.", button "Back to home". Cream background, same header and footer, cookie dialog.
- blog.html — H1 "The Beacon Labs 50 Journal", subtitle "Science-backed insights and tools to quiet the noise and get back to living.", category pills (All, Sleep, Anxiety, Stress, Depression, Intrusive Thoughts, Overthinking, Breathwork, Meditation, Mindfulness, Relaxation, Science, Technology, Products, News, Events, Careers, Company), 12 article titles as H2 each with "Read article" link, heading "Beacon Labs 50's Content Standards", "Load more" button. Same header, footer, cookie dialog.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b153-base" exactly once in style.css. FAQ uses &lt;details&gt; with max-height .3s ease-in-out transition. Cookie dialog buttons close the dialog via script.js. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Cookie dialog | animation .2s dialog-modal-in / .3s dialog-panel-in ada di CSS | tidak tercatat | terverifikasi |
| 4 | Tombol/hover | transition .15s / .2s / .3s ada di CSS | tidak tercatat | terverifikasi |
| 5 | FAQ accordion | transition max-height .3s ease-in-out, margin-top .3s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 6 | Spinner | animation .8s linear infinite loading__spinner-spin ada di CSS | linear | terverifikasi |
| 7 | Menu slide | animation .25s forwards menuSlideDown / menuSlideUp ada di CSS | tidak tercatat | terverifikasi |
| 8 | Video | 2 <video> di HTML mentah (loop, muted, playsInline) | tidak tercatat | tidak terverifikasi |
| 9 | Gambar pending | gambar pending saat load pertama, ter-decode setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 10. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
