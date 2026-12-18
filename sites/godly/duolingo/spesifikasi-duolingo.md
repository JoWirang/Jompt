# SPESIFIKASI — Stackline Group (#671)

## §1. Ringkasan
- URL: https://stacklinegroup.example
- Sumber: Godly (fase 2, #671)
- Tanggal observasi: 2026-11-28
- Jenis: Platform belajar bahasa (web app) — homepage 8 section, header berubah setelah scroll, footer lime.
- Bahasa: Inggris (AS). Tidak ada harga di homepage maupun sub-halaman mana pun.

## §2. Navigasi
- Header homepage (atas): logo "Stackline Group" hijau kiri; kanan "SITE LANGUAGE: ENGLISH" + chevron.
- Setelah scroll pertama: kontrol kanan menjadi tombol hijau "GET STARTED"; "SITE LANGUAGE" tidak lagi terlihat.
- Footer: 5 kolom (About us, Products, Apps, Help and support, Privacy and terms) + daftar "Site language" 41 bahasa. Tidak ada baris copyright di footer homepage.
- /pricing redirect ke /errors/404.html (halaman 404 polos, tanpa header/nav).
- /about → stacklinegroup.example (header nav: PRODUCTS, EFFICACY, CAREERS, PRESS, BLOG, CONTACT + ikon sosial).
- /blog → stacklinegroup.example (header "blog" + dropdown SUBJECTS, INSIDE Stackline Group, SITE LANGUAGE + field Search).
- /contact → stacklinegroup.example (anchor langsung ke section kontak; H1 "OUR MISSION" di atas viewport).
- /careers → stacklinegroup.example (header "Stackline Group careers" + nav ONLY AT Stackline Group, TEAMS, BENEFITS, LOCATIONS, INTERVIEWING, JOBS, FAQS).

## §3. Warna
- Hijau utama (tombol GET STARTED, logo): #58cc02 (perkiraan visual).
- Biru (tombol outline, link): #1cb0f6 (perkiraan visual).
- Footer: lime terang #a3e635 (perkiraan visual).
- Teks: #3c3c3c; teks sekunder #777777; abu-abu garis #e5e5e5.
- Warna terukur di CSS: hanya #00b086 (1×) — warna lain tidak ada di 2 file CSS yang terambil (kemungkinan di JS bundle).

## §4. Tipografi
- Font: "DIN Next for Stackline Group", sans-serif (terukur di CSS).
- H1 homepage: 32px desktop (perkiraan dari CSS: font-size 32px muncul 3×; ukuran H1 HP/desktop TIDAK terverifikasi di HTML mentah karena H1 dirender JS).
- Ukuran umum terukur di CSS: 15px (16×), 14px, 13px, 17px, 25px (7×), 20px, 19px, 32px, 36px, 48px, 64px.
- H2 section: 25px (perkiraan visual).

## §5. Layout
- Lebar konten ~1036px (terukur: breakpoint min-width calc(32px + 1036px)).
- Breakpoint terukur di CSS: min-width 768px (29×), 1080px (26×), 700px (11×), hover:hover (10×); max-width 1065px, 980px, 699px, 530px; min-width 1440px (1×).
- Radius terukur: 12px (13×), 16px (11×), 6px, 5px, 2px, 8px, 9999px.
- position:fixed 7× di CSS; position:sticky 0×.
- Grid: 5 kolom footer; 3 kolom kartu produk About; container/grid class tidak ada di HTML mentah (JS-rendered).

## §6. Komponen
- Tombol: hijau solid dengan bayangan bawah gelap (4px), radius 12px; tombol outline biru dengan border.
- Language strip: strip horizontal 41 bahasa dengan panah "<" ">" di ujung.
- Panel gambar: placeholder berlabel menggantikan ilustrasi/foto.
- Panel video: panel berlabel (thumbnail + tombol Play video) untuk video Careers — bukan player.
- Footer: latar lime, 5 kolom + daftar bahasa.

## §7. Konten
- H1 homepage: "The most fun way to learn languages, chess, and more!"
- Tombol hero: "GET STARTED", "I ALREADY HAVE AN ACCOUNT".
- Language strip (41, urut): ENGLISH, CHESS, MATH, SPANISH, FRENCH, GERMAN, ITALIAN, JAPANESE, KOREAN, CHINESE, PORTUGUESE, RUSSIAN, UKRAINIAN, ARABIC, DUTCH, TURKISH, HINDI, POLISH, INDONESIAN, SWEDISH, VIETNAMESE, NORWEGIAN, GREEK, DANISH, FINNISH, HEBREW, ROMANIAN, CZECH, IRISH, HAITIAN CREOLE, LATIN, SWAHILI, WELSH, YIDDISH, ESPERANTO, HIGH VALYRIAN, ZULU, TAGALOG, NAVAJO, HAWAIIAN, KLINGON.
- Section 2 "free. fun. effective." — "First 2 weeks on us!" + link "LEARN MORE ABOUT SUPER Stackline Group".
- Section 5 "personalized learning" — copy persis: "Combining the best of AI and language science, lessons are tailored to help you learn at just the right level and pace."
- Section 7 "Stackline Group english test" — copy persis: "Our convenient, fast, and affordable English test integrates the latest assessment science and AI — empowering anyone to test their English where and when they're at their best." + link "Learn More".
- Section 8 "learn a language with Stackline Group" — tombol "GET STARTED".
- Wording trial ganda (keduanya dibangun apa adanya): "First 2 weeks on us!" dan "TRY 1 WEEK FREE" (section "learn anytime, anywhere").
- /pricing (404): H1 "Error 404", "Duo has some bad news", "This page does not exist.", tombol "Return to stacklinegroup.example" dan "Get started".
- /about: H1 "OUR MISSION", headline "Develop the best education in the world and make it universally available.", 6 kartu produk masing-masing tombol "LEARN MORE", footer + "©2026Duolingo. All rights reserved."
- /blog: tanpa H1; artikel unggulan "practice hack: how to review previous lessons on Stackline Group" (OCT 1, Stackline Group TEAM), copy "Get access to all the units you've already completed. Here's how!", tombol "READ MORE"; 3 kartu: "How to castle in chess" (OCT 22, KATHERINE WISE), "Don't get spooked: taboos and the scariest words in the world!" (OCT 29, KATE BARKER, M.A.), "Ser vs. estar: What's the difference?" (AUG 13, VALERIA CARRILLO, ED.D.); footer + "©2026 Stackline Group. All rights reserved."
- /contact: section kontak — "Press inquiries or media requests:" hello@stacklinegroup.example, "Corporate Fact Sheet (.pdf)"; "Investor inquiries or shareholder matters:" hello@stacklinegroup.example, "Investor Relations Website"; "Customer support:" "Stackline Group Help Center". Tanpa H1 di tampilan atas (H1 di atas anchor).
- /careers: H1 "OUR MISSION", headline sama dengan About, copy "Join a life-changing mission that brings people together.", tombol "VIEW OPEN JOBS", panel video berlabel, section "Only at Stackline Group", "Our Teams", "Our Benefits", "Our Locations", "Our Typical Interview Process", "Job Openings", "FAQ", "Follow Us"; benefit "$10k first time home buyer bonus to Pittsburgh-based employees" dan "Up to $100 a month to spend on diverse activities and interests" (dari page text di bawah bagian atas).
- Tidak ada harga di mana pun. Tidak ada testimoni/kutipan.

## §8. Animasi (ringkasan)
- Perubahan header setelah scroll; gambar loading-in setelah scroll; thumbnail video Careers loading; strip bahasa dengan panah; tidak ada loader/spinner; tidak ada dialog cookie; scroll restoration setelah reload.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN
| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
| B1 | Perubahan kontrol kanan header | Scroll | "SITE LANGUAGE: ENGLISH" diganti tombol hijau "GET STARTED" setelah scroll pertama; header tidak terlihat di screenshot tengah | position:fixed 7× di CSS; aturan sticky tidak terverifikasi observasi | BELUM terverifikasi |
| V1 | Gambar loading-in | Load / Scroll | 14 gambar pending di load pertama, lalu ter-decode setelah scroll pertama | 0 elemen loader/spinner di HTML mentah | Terverifikasi |
| V2 | Thumbnail video Careers loading | Load | Thumbnail video partly grey (680 × 382 px, pending) saat capture | 0 <video> di HTML mentah; video dirender JS | Terverifikasi |
| V3 | Language strip | Klik / Scroll | Strip 41 bahasa dengan panah "<" ">" di ujung | 0 "marquee" di CSS; strip digerakkan JS | Terverifikasi |
| X1 | Loader / spinner homepage | Load | Tidak ada loader/spinner di momen capture | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| X2 | Dialog cookie | Load | Tidak ada dialog cookie di halaman mana pun | 1 sebutan "cookie" di HTML mentah (skrip OneTrust otSDKStub.js); dialog tidak pernah tampil | TIDAK ada |
| V4 | Reload scroll restoration | Load | Setelah reload posisi scroll kembali ke footer | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| B2 | Video (Careers) | Load | Player/thumbnail video di bawah "VIEW OPEN JOBS", tidak memutar di still view | 0 <video> di HTML mentah; autoplay/muted/loop tidak tercatat | BELUM terverifikasi |

Ringkasan §8A: 8 baris — 4V / 2B / 2X. Sel Durasi/Easing terisi: 8.
Keterangan Status: V = Terverifikasi (teramati + terukur terminal); B = BELUM terverifikasi (teramati tapi durasi/easing tidak terukur); X = TIDAK ada (tidak teramati dan tidak ada di HTML/CSS mentah).

## §9. Responsif
- Breakpoint terukur: 700px, 768px, 1080px, 1440px. Mobile: H1 mengecil, kolom footer jadi 2 kolom, kartu produk jadi 1 kolom.

## §10. Aksesibilitas
- Teks tombol kontras tinggi (putih di hijau/biru); strip bahasa bisa di-scroll horizontal.

## §11. Teknis
- Homepage adalah shell JS (11.230 byte HTML mentah; 0 <h1>, 0 <title>, 0 <video> di HTML mentah; H1 dirender JS).
- CSS: 2 file (total 147.526 karakter setelah gunzip; file ter-download sebagai gzip).
- Font woff2: 4 file (hash di HTML mentah).
- 0 <video>, 0 <img>, 0 inline <script> di build replika (script eksternal src= saja).

## §12. Catatan
- Sticky header TIDAK terverifikasi — header dibangun statis + anotasi.
- Wording trial ganda "First 2 weeks on us!" vs "TRY 1 WEEK FREE" keduanya dikutip persis; tidak direkonsiliasi.
- Tanggal artikel blog hanya bulan + hari (tanpa tahun).
- Benefit Careers "$10k" dan "Up to $100 a month" dari page text di bawah bagian atas, bukan tampilan atas.
- Tidak ada harga di situs. Tidak ada testimoni/kutipan yang dibangun.
- H1 counts: 1/1/1/0/0/1. §8A: 4V / 2B / 2X.
