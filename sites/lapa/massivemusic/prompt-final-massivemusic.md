# PROMPT FINAL — Reel & Sound Press (#803, Lapa, batch 161)

Replika 1:1 homepage Reel & Sound Press (https://reelsoundpress.example redirect dari https://reelsoundpress.example) + 5 sub-halaman, dari laporan inspeksi visual batch 161 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://reelsoundpress.example — dicek terminal 28 Nov 2026, homepage 1.732.328 byte, 1 file CSS 75.182 byte.
- Font: "FormaDJRDisplay".
- Warna token: #ff4e00, #0cacd7, #f6f6f6, #0f0f0f, #ffffff, #333333, #f2f2f2.
- Durasi & easing: tanpa keyframe di CSS; tanpa aturan transition di CSS; duration classes 200/300/400/450/600/1000; easing tersering ease (11×), ease-out (4×), cubic-bezier(.645,.045,.355,1) (2×).
- Layout & mobile: container max-w 1600px; breakpoint 768/1024/1280; grid grid-cols-1, md:grid-cols-2, grid-cols-4, grid-cols-16; radius tersering 0, .25rem, 9999px; ukuran teks tersering 1rem, .875rem, 1.125rem, 2rem, 1.25rem.
- 0 &lt;video&gt; di HTML mentah; 0 iframe; 10 "cookie"; 0 "loader"; 0 "USD".
- H1 raw HTML: DUA tag &lt;h1&gt;, keduanya "New dimensions in sound" (sentence case) — browser tidak mengekspos teks H1; teks hero tampil "NEW DIMENSIONS IN SOUND" (all-caps). Build memakai teks raw HTML "New dimensions in sound" (preseden Juan Mora b148).
- Tombol "Play" hero adalah tombol full-area di atas gambar Storyblok (bukan elemen video). Gradien hero yang bergerak tidak punya keyframe di CSS, tanpa canvas/video — mekanisme animasi tidak tercatat di CSS.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar gelap #0f0f0f dengan gradien multi-warna (oranye, hijau, ungu, pink) di hero; aksen oranye #ff4e00; teks putih di latar gelap, teks gelap di latar terang #f6f6f6. Font FormaDJRDisplay.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Reel & Sound Press homepage (reelsoundpress.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Reel & Sound Press"; links "GET IN TOUCH", "TALK TO US", "EXPLORE OUR SERVICES", "EXPLORE SOUNDBOARD".
- Hero: H1 "New dimensions in sound" (sentence case from the raw HTML; the browser displayed it in all caps as "NEW DIMENSIONS IN SOUND"); a multi-colour gradient block (orange, green, purple, pink) as a CSS gradient; "Play" button (a full-area button over a Storyblok image — not a video); "START SOUNDING MASSIVE". Note panel: "The hero gradient was observed moving/rippling between screenshots; no keyframe for it exists in the CSS, so the movement is not reproduced."
- H2 "MUSIC THAT MEANS SOMETHING TO EVERYONE" — stats: "81%" (TikTok sonic-logo recall, six days after exposure); "85 million" (Canva users reached); "Over 1 billion" (listeners served daily); "25 years" (of relationships).
- H2 "CASES THAT CREATE" — cases: TikTok, Desperados, Mood Media, Magnum, Leffe, Canva; "SEE ALL CASES"; "LEARN MORE".
- Client strip: Spotify, TikTok, Canva, Nike, Heineken, Booking.com, Diageo, Desperados, LVMH, Google, Mood Media, Magnum, Leffe.
- H2 "SOUND ON. BRAND ON."
- H2 "SOLUTIONS FOR EVERY PART OF YOUR BUSINESS" — solutions: "Advertising", "Sonic Identity", "Digital Platforms", "Social Media", "Fully Cleared Music", "Brand Activations", "Influencers & UGC", "Film & TV", "UX Sound Design", "Immersive Experiences".
- H2 "OUR SERVICES" — services: "Sonic Branding & Design", "Supervision & Licensing", "Strategy & Consultancy", "Research & Insights", "Composition & Production", "Activations & Experiential", "Platform & Music Delivery Services", "Brand & Music Compliance Management", "Metadata Services", "Reporting Services", "Training Content & Data for AI Models", "API Documentation"; "EXPLORE OUR SERVICES".
- H2 "LET'S MAKE YOUR BRAND MASSIVE" — "GET IN TOUCH", "TALK TO US", "EXPLORE SOUNDBOARD".
- Footer: giant wordmark "Reel & Sound Press"; "Reel & Sound Press is part of the Songtradr Brand Portfolio"; "Copyright © 2026 Songtradr. All rights reserved."; newsletter "Sign up for our newsletter" + "Submit".
- Cookie banner on every page: "We use essential cookies to make our site work. With your consent, we may also use non-essential cookies to improve user experience and analyze website traffic. By clicking "Accept," you agree to our website's cookie use as described in our Cookie Policy. You can change your cookie settings at any time by clicking "Preferences."" Buttons "Cookie Policy", "Preferences", "Decline", "Accept".

SUB-PAGES:
- pricing.html, careers.html — IDENTICAL 404 pages: NO H1/H2. Display text "A MOMENT OF SILENCE" and "The page you are looking for does not exist or can not be found", link "GO TO HOME", large blank white space around the message.
- about.html — H1 "We are Reel & Sound Press"; H2 "WHAT IT MEANS TO BE MASSIVE"; "JUST LIKE MUSIC, WE'RE GLOBAL AND LOCAL AT THE SAME TIME."; "PART OF THE SONGTRADR BRAND PORTFOLIO, THE WORLD'S LARGEST B2B MUSIC COMPANY". Top copy: "ABOUT US" and "Blending creativity, technology and ambition to build new dimensions in sound." Labelled brand-film panel: "PLAY", timeline "0:00 / 0:01", "Open fullscreen", "Sound on"; cover "Orange and purple gradient cover for the Reel & Sound Press brand film…" — not played, no iframe. Standard footer + cookie banner.
- blog.html — the /blog URL redirects to /soundboard. H1 "SoundBoard"; NO H2. Top copy: "DISCOVER THE LATEST IN MUSIC, CULTURE, BRANDING & TECH". Featured article: "Striking Chords: The Recall and Recognition of Sonic Logos", label "TRENDS", "By Megan Robinson | 16 September 2026". "Loading..." shown below the first article (further articles were still loading at capture). Standard footer + cookie banner.
- contact.html — H1 "Let's make your brand massive"; NO H2. Top copy: "GET IN TOUCH". Form fields: "First Name", "Last Name", "Business Email", "Company Website", "Your Region", "Services Category", "Please describe your need", button "SEND MESSAGE", reCAPTCHA notice. "EMAIL US" at the bottom edge. Standard footer + cookie banner.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b161-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero gradient (rippling) | gradien berubah antar screenshot (terverifikasi observasi); tidak ada keyframe di CSS | tidak tercatat | BELUM terverifikasi |
| 2 | Hero first load (black top) | atas hero hitam saat load pertama, gradien terisi di screenshot berikutnya (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | SoundBoard "Loading..." | teks "Loading..." di bawah artikel pertama (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Duration classes | duration-200/300/400/450/600/1000 ada di CSS (Tailwind) | tidak tercatat | terverifikasi |
| 5 | Easing CSS | tidak tercatat | ease (11× di CSS); cubic-bezier(.645,.045,.355,1) 2× | terverifikasi |
| 6 | Transitions | tanpa aturan transition di CSS | tidak tercatat | terverifikasi |
| 7 | Keyframes | 0 keyframe di CSS | tidak tercatat | terverifikasi |
| 8 | Video | 0 <video> di HTML mentah; tombol Play tidak dimainkan (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Gambar | 0 pending, 0 unavailable di semua cek; jumlah decoded 0–9 per viewport (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Brand-film player (/about, 0:00/0:01) | player film 0:00/0:01 teramati, tidak diputar (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 9. H1 counts: 1/0/1/1/1/0 (index/pricing/about/blog/contact/careers).
