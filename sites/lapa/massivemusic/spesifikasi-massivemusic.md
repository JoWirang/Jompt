# SPESIFIKASI REPLIKA — Reel & Sound Press (#803, Lapa, batch 161)

## 1. IDENTITAS
- Situs: Reel & Sound Press — https://reelsoundpress.example (redirect ke https://reelsoundpress.example)
- Nomor: #803 (fase 2 Lapa)
- Folder: `lapa/Reel & Sound Press/`
- Judul tab homepage: "Reel & Sound Press | Sonic Branding, Licensing & Tech Solutions"

## 2. RINGKASAN
Reel & Sound Press adalah sonic branding agency — musik, sonic identity, dan teknologi untuk brand (advertising, digital platforms, social media). Homepage: hero dengan gradien multi-warna yang bergerak (rippling) + tombol "Play"; H1 TIDAK mengekspos teks di browser — raw HTML mengonfirmasi dua tag &lt;h1&gt; "New dimensions in sound" (lihat §12). /blog redirect ke /soundboard (H1 "SoundBoard"); /pricing dan /careers 404 "A MOMENT OF SILENCE"; /about H1 "We are Reel & Sound Press" + brand-film player (tidak diputar); /contact H1 "Let's make your brand massive" + form. Cookie banner di semua halaman. TIDAK ADA harga di mana pun. 0 &lt;video&gt;, 0 iframe, 0 keyframe di CSS.

## 3. STRUKTUR NAVIGASI
- Header: logo Reel & Sound Press; link "GET IN TOUCH", "TALK TO US", "EXPLORE OUR SERVICES", "EXPLORE SOUNDBOARD".
- Footer: "Reel & Sound Press is part of the Songtradr Brand Portfolio"; "Copyright © 2026 Songtradr. All rights reserved."; giant wordmark "Reel & Sound Press"; newsletter "Sign up for our newsletter" + "Submit".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): oranye #ff4e00, biru #0cacd7, latar #f6f6f6, #0f0f0f, #ffffff, #333333, #f2f2f2. Gradien hero: oranye, hijau, ungu, pink (teramati di browser; nilai gradien tidak tercatat di CSS).
- Font (terminal): "FormaDJRDisplay".
- Ukuran teks tersering (terminal): 1rem, .875rem, 1.125rem, 2rem, 1.25rem. Breakpoint: 768/1024/1280. Container max-w 1600px. Grid: grid-cols-1, md:grid-cols-2, grid-cols-4, grid-cols-16. Radius tersering 0, .25rem, 9999px.
- Easing tersering (terminal): ease (11×), ease-out (4×), cubic-bezier(.645,.045,.355,1) (2×).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "New dimensions in sound" (raw HTML; tampil "NEW DIMENSIONS IN SOUND"); tombol "Play" (full-area di atas gambar Storyblok — bukan video); gradien rippling oranye, hijau, ungu, pink; "START SOUNDING MASSIVE".
2. H2 "MUSIC THAT MEANS SOMETHING TO EVERYONE" + statistik: "81%" (TikTok sonic-logo recall, six days after exposure); "85 million" (Canva users reached); "Over 1 billion" (listeners served daily); "25 years" (of relationships).
3. H2 "CASES THAT CREATE" — cases: TikTok, Desperados, Mood Media, Magnum, Leffe, Canva; "SEE ALL CASES"; "LEARN MORE".
4. Client strip: Spotify, TikTok, Canva, Nike, Heineken, Booking.com, Diageo, Desperados, LVMH, Google, Mood Media, Magnum, Leffe.
5. H2 "SOUND ON. BRAND ON."
6. H2 "SOLUTIONS FOR EVERY PART OF YOUR BUSINESS" — solutions: "Advertising", "Sonic Identity", "Digital Platforms", "Social Media", "Fully Cleared Music", "Brand Activations", "Influencers & UGC", "Film & TV", "UX Sound Design", "Immersive Experiences".
7. H2 "OUR SERVICES" — services: "Sonic Branding & Design", "Supervision & Licensing", "Strategy & Consultancy", "Research & Insights", "Composition & Production", "Activations & Experiential", "Platform & Music Delivery Services", "Brand & Music Compliance Management", "Metadata Services", "Reporting Services", "Training Content & Data for AI Models", "API Documentation"; "EXPLORE OUR SERVICES".
8. H2 "LET'S MAKE YOUR BRAND MASSIVE" + "GET IN TOUCH", "TALK TO US", "EXPLORE SOUNDBOARD".
9. Footer.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di halaman mana pun. Statistik: "81%", "85 million", "Over 1 billion", "25 years".

## 7. DETAIL HOMEPAGE
- H1: browser tidak mengekspos teks H1; raw HTML: dua tag &lt;h1&gt;, keduanya "New dimensions in sound" (sentence case) — lihat §12.
- H2: "MUSIC THAT MEANS SOMETHING TO EVERYONE"; "CASES THAT CREATE"; "SOUND ON. BRAND ON."; "SOLUTIONS FOR EVERY PART OF YOUR BUSINESS"; "OUR SERVICES"; "LET'S MAKE YOUR BRAND MASSIVE".
- Loading: saat load pertama, bagian atas hero tampak sebagian besar hitam di screenshot pertama; gradien oranye, hijau, ungu, pink terisi di screenshot berikutnya dan setelah reload. Pola gradien berbeda antar screenshot — menunjukkan gerakan/animasi. Cek gambar saat scroll: 0 pending, 0 unavailable di screenshot yang dicek; jumlah gambar decoded bervariasi per viewport (0–9).
- Cookie banner: teks "We use essential cookies to make our site work. With your consent, we may also use non-essential cookies to improve user experience and analyze website traffic. By clicking "Accept," you agree to our website's cookie use as described in our Cookie Policy. You can change your cookie settings at any time by clicking "Preferences.""; tombol "Cookie Policy", "Preferences", "Decline", "Accept". Menutupi bagian bawah setiap halaman, termasuk sebagian footer homepage dan beberapa link solutions saat scroll. Tidak ditutup saat observasi.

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

## 8. KOMPONEN & INTERAKSI
- Tombol "Play" hero: tombol full-area di atas gambar Storyblok — dibangun sebagai tombol statis + panel catatan (bukan video).
- Brand-film player di /about: panel berlabel dengan "PLAY", timeline "0:00 / 0:01", "Open fullscreen", "Sound on" — tidak diputar.
- Cookie banner: tombol "Accept"/"Decline"/"Preferences" menutup banner (interaksi replika).
- Gradien hero: blok gradien multi-warna (CSS gradient) — gerakan tidak dibangun (mekanisme tidak tercatat di CSS).

## 9. SUBPAGE
- /pricing — 404. TIDAK ADA H1/H2. Teks tampilan "A MOMENT OF SILENCE" dan "The page you are looking for does not exist or can not be found", link "GO TO HOME". Sebagian besar halaman berupa ruang putih kosong. TIDAK ADA harga.
- /about — H1 "We are Reel & Sound Press"; H2 "WHAT IT MEANS TO BE MASSIVE"; "JUST LIKE MUSIC, WE'RE GLOBAL AND LOCAL AT THE SAME TIME."; "PART OF THE SONGTRADR BRAND PORTFOLIO, THE WORLD'S LARGEST B2B MUSIC COMPANY". Copy atas: "ABOUT US" dan "Blending creativity, technology and ambition to build new dimensions in sound." Brand-film player: "PLAY", timeline "0:00 / 0:01", "Open fullscreen", "Sound on"; cover "Orange and purple gradient cover for the Reel & Sound Press brand film…". Tidak diputar. TIDAK ADA iframe.
- /blog — redirect ke /soundboard. H1 "SoundBoard"; TIDAK ADA H2. Copy atas: "DISCOVER THE LATEST IN MUSIC, CULTURE, BRANDING & TECH". Artikel featured: "Striking Chords: The Recall and Recognition of Sonic Logos", label "TRENDS", "By Megan Robinson | 16 September 2026". "Loading..." tampil di bawah artikel pertama — artikel lain masih loading saat capture. TIDAK ADA harga; tidak ada video/iframe.
- /contact — H1 "Let's make your brand massive"; TIDAK ADA H2. Copy atas: "GET IN TOUCH". Field form: "First Name", "Last Name", "Business Email", "Company Website", "Your Region", "Services Category", "Please describe your need", tombol "SEND MESSAGE", dan pemberitahuan reCAPTCHA. "EMAIL US" baru terlihat di tepi bawah tampilan atas.
- /careers — 404, sama seperti /pricing: "A MOMENT OF SILENCE", "The page you are looking for does not exist or can not be found", "GO TO HOME", area putih kosong besar.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Hero → statistik → cases → clients → solutions → services → CTA → footer. /blog → /soundboard; /pricing dan /careers 404; /about dan /contact live.

## 12. YANG BELUM PASTI
- H1: browser tidak mengekspos teks level-1; raw HTML memiliki DUA tag &lt;h1&gt;, keduanya "New dimensions in sound" (sentence case), masing-masing membungkus &lt;span class="invisible"&gt; yang sama. Build memakai teks raw HTML "New dimensions in sound" sebagai &lt;h1&gt; (preseden Juan Mora b148: H1 dibangun dari raw HTML ketika browser tidak mengekspos teks). Teks tampil di browser "NEW DIMENSIONS IN SOUND" (all-caps) dicatat di sini.
- Gradien hero yang bergerak (rippling) tidak punya keyframe di CSS, tanpa canvas/video di HTML mentah — mekanisme animasinya tidak tercatat di CSS; §8A baris 1 TIDAK terisi.
- Tombol "Play" hero adalah tombol full-area di atas gambar Storyblok (bukan elemen video).
- 0 &lt;video&gt; di HTML mentah; 0 iframe; 10 "cookie"; 0 "loader"; 0 "USD".
- H1 counts: 1/0/1/1/1/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 9.
