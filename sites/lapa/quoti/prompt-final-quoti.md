# PROMPT FINAL — Bramble Labs 85 (#714, Lapa, batch 143)

Replika 1:1 situs Bramble Labs 85 (https://bramblelabs85.example) — homepage + /pricing live + 4 halaman 404 identik. Tulis SEMUA copy dari spesifikasi `spesifikasi-quoti.md`; jangan mengarang teks apa pun.

## STRUKTUR HOMEPAGE
- Header (floating pill, sticky): logo "Bramble Labs 85", link "Why Bramble Labs 85", "How it works", "Features", "Pricing", tombol "LOGIN" dan "TRY FOR FREE".
- Hero: H2 "the APP for home services" di atas H1 yang terbelah DUA BARIS (dua elemen h1): "book jobs" / "on autopilot." Kutipan: "Hi, I'm Bramble Labs 85 AI! I'm here to help you book jobs on autopilot." Tombol "TRY FOR FREE →" dan "See how it works". Statistik: "1,600+ BUSINESSES"; "4.9★ ON THE APP STORE"; "TRUSTED BY PROS ACROSS NORTH AMERICA".
- H2 berurutan: "THE APP THAT BOOKS JOBS WHILE YOU WORK"; "See what Bramble Labs 85 books for you."; "Get booked, without lifting a finger."; "How Bramble Labs 85 works"; "All in one hub"; "The new way to win jobs"; "Fill your calendar, not your inbox"; "Got questions? We've got answers."; "START YOUR 7-DAY FREE TRIAL"; "READY TO BOOK JOBS WHILE YOU SLEEP?"; "Footer".
- Section horizontal ter-pin: contoh pekerjaan bergerak menyamping saat scroll (panel berlabel, bukan video).
- "How Bramble Labs 85 works": 4 langkah bernomor "01 CREATE YOUR ACCOUNT"; "02 SET YOUR SERVICES AND PRICES"; "03 LET Bramble Labs 85 BOOK JOBS FOR YOU"; "04 WATCH THE JOBS ROLL IN" + mock-up HP yang berubah saat scroll (panel berlabel).
- "All in one hub": tab CRM, SCHEDULING, INVOICING AND PAYMENTS, AI FEATURES, WEBSITE & QUOTE FORM.
- Mock-up sign-up HP: "The new way to win jobs", "Put Bramble Labs 85 to work for you. No credit card required", "Email Adress" [sic], "Add a Password", "Create account".
- Testimoni verbatim: "Bramble Labs 85 feels like hiring a full-time office manager for less than a coffee a day." — "Ryan - Blondie's Window Cleaning". Kartu kedua: "Saved us 10+ hours every week." — atribusi TIDAK terbaca, bangun dengan panel catatan "attribution not verified".
- FAQ: hanya pertanyaan — "What is Bramble Labs 85?"; "Do I need a credit card to start?"; "What kind of businesses use Bramble Labs 85?"; "Do you offer support?"; "Can I cancel anytime?" TIDAK ada jawaban (tidak dikutip).
- Footer: H2 "Footer", wordmark besar "Bramble Labs 85", "PRODUCT", "PRICING", "FAQS", "INSTAGRAM", "FACEBOOK", "TERMS", "PRIVACY", trade link "WINDOW CLEANING SOFTWARE", "PRESSURE WASHING SOFTWARE", "GUTTER CLEANING SOFTWARE", "MOBILE DETAILING SOFTWARE", "WINDOW CLEANING PRICE CALCULATOR", "PRESSURE WASHING PRICE CALCULATOR", "CALCULATEUR DE PRIX LAVAGE DE VITRES", "App Store", "Google Play", "WEBSITE BY SUERO" / "SUERO", "©QUOTI2026- ALL RIGHTS RESERVED."

## SUB-HALAMAN
- pricing.html: H1 "EVERYTHING YOU NEED. SIMPLE PRICING." Intro verbatim: "Try Bramble Labs 85 free for 7 days, then keep the plan that fits your business. Prices are monthly, in US or Canadian dollars. Cancel anytime." Empat paket: FREE TRIAL "$0" / "for 7 days"; START "$39" / "/MONTH"; GROW "$99" / "/MONTH" ("Most popular"); SCALE "$299" / "/MONTH". Tombol "START FREE TRIAL" di bawah tiap paket. Fitur paket mengikuti ringkasan spesifikasi §9.
- about.html, blog.html, contact.html, careers.html: 404 identik. Judul tab "Not Found". H1 "PAGE NOT FOUND". Teks persis: "The page you are looking for doesn't exist or has been moved" (di bawah ikon dokumen hitam berisi "!"). Header sama seperti homepage.

## ATURAN
- 0 video, 0 gambar, 0 inline script. 6 <video> di HTML mentah TIDAK terlihat sebagai video player di browser — JANGAN dibangun sebagai video.
- JANGAN mengarang jawaban FAQ, atribusi testimoni, atau isi section yang tidak tercatat.
- Harga /pricing ditulis apa adanya (angka dolar tanpa kode mata uang).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat (tidak ada durasi animasi hero di CSS) | tidak tercatat | BELUM terverifikasi |
| 2 | Loader | 0 "loader" di HTML mentah; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Section horizontal (kartu bergerak menyamping, pinned) | tidak tercatat (gerakan scroll-driven; tidak ada durasi di CSS) | tidak tercatat | BELUM terverifikasi |
| 4 | "How Bramble Labs 85 works" (langkah 01→04 + mock-up HP berubah) | tidak tercatat (perubahan scroll-driven; tidak ada durasi di CSS) | tidak tercatat | BELUM terverifikasi |
| 5 | Header (floating pill, sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Tombol/hover | transition opacity .2s / .1s / .25s, background-color .2s, all .3s ada di CSS | ease; cubic-bezier(.25,.46,.45,.94) (1× di CSS) | terverifikasi |
| 7 | Video (raw HTML) | 6 <video> di HTML mentah (autoplay, loop, muted, playsinline); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Cookie/modal | tidak tercatat (tidak ada cookie dialogue) | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Spin (keyframe) | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 11 | Transisi mock-up HP (frame sempat kosong) | tidak tercatat (frame sempat kosong saat transisi; durasi tidak ada di CSS) | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs85.example — dicek terminal 28 Nov 2026, homepage 167.252 byte, CSS 3 file (Webflow page + shared + lenis.css), total 424.213 karakter. Folder /tmp/quoti-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
- Font: Obviously + Switzer.
- Token warna (CSS): #fafafa, #c8c8c8, #252322, #fd5b2c, #7d5ba6, #f0ece8, #131313.
- Durasi & easing (CSS): transition-duration .2s (2×), .1s, .3s; transition opacity .2s / .1s / .25s, background-color .2s, all .3s; spin .8s linear infinite (default Webflow). Easing: ease (2×), cubic-bezier(.25,.46,.45,.94) (1×).
- Keyframes: spin saja (default Webflow, 0%/100% rotate). Tidak ada animasi lain di CSS.
- Ukuran teks tersering (CSS): 14px, 18px, 12px, 24px, 38px, 32px, 40px. Radius tersering: 3px, 50%, 1rem, 100%.
- Breakpoint (max-width): 991px, 767px, 479px.
- HTML mentah: 6 <video> (autoplay, loop, muted, playsinline — quoti-reel desktop/mobile, screen recordings, instant-pricing.mov). H1 di HTML mentah: dua <h1> — "book jobs" + "on autopilot." (cocok dengan observasi browser). 0 "loader". Tidak ada meta description.
- §8A diisi hanya dari nilai CSS terukur di atas + observasi browser yang terverifikasi; sel tanpa temuan ditulis "tidak tercatat" / "BELUM terverifikasi".
