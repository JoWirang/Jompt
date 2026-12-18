# PROMPT FINAL — Cinder Works Studio (#745, Lapa, batch 149)

Replika 1:1 portfolio Cinder Works Studio (https://cinderworksstudio.example) — homepage 6 seksi + 5 sub-halaman BLANK putih, dibangun dari spesifikasi `spesifikasi-sebastiano-pierotti.md`. Tulis SEMUA copy dari spesifikasi; jangan mengarang teks apa pun.

## STRUKTUR HOMEPAGE
- Loader: panel dengan angka "0" besar miring di tengah bawah + panel catatan (macet di "0" 15 detik+ saat load pertama, normal setelah reload).
- Header (fixed): "2013 → 2026" kiri; logo "SP" besar di tengah; ikon X, Instagram, LinkedIn kanan; "Contact me" kanan; "Light / Dark" kanan (presentasional). "Scroll to discover" kiri bawah (fixed).
- Hero/intro (teks biasa, BUKAN heading): "Cinder Works Studio, Art Director & Interaction Designer based in Milan, who has helped brands like Burberry, Dolce & Gabbana, Bulgari, Netflix and Gucci craft engaging digital experiences." + "Currently AQuest · Previously Studiogusto" + link "Contact me".
- "PROJECTS" (label kecil "SELECTED WORKS"): grid 20 proyek sesuai daftar spesifikasi §5 — Burberry "Hero - Fragrance finder", Kiko "Kiko - Holiday", Bulgari "Eternally Iconic", Dolce & Gabbana "Gift Finder", Netflix "Credits de Papel", Burberry "Gift Finder", Dolce & Gabbana "My LipStylo", Gucci "Gift Run", Sterling "Sterling - Home Video", Dolce & Gabbana "My Dolce&Gabbana", Max Mara "Max Mara - Weekend", Calzedonia "Calzedonia - The Denim Project", Gucci "Gucci - Flora", Kiko "Kiko - Smart Fusion", Tezenis "Tezenis - #WeAreTezenis", Loro Piana "Loro Piana - Wish List", AQuest "AQuest - 20 Years of Wonders", Intimissimi "Intimissimi - The Icons", Kiko "Kiko - Golden Oasis", Bulgari "Bulgari - High Jewellery".
- Video Sterling: panel berlabel "Sterling — Sterling - Home Video" + "Unable to play media." + panel catatan.
- "AWARDS & RECOGNITIONS": tabel kolom "YEAR", "PROJECT", "AWARD" dengan 6 baris contoh sesuai spesifikasi §5 + panel catatan (baris lain tidak ditranskrip).
- Counter: "16" (awwwards.), "13" (fwa.), "25" (cssda.).
- Footer: "2013 → 2026", ikon X/Instagram/LinkedIn, "Contact me", wordmark "Cinder Works Studio" sangat besar. TIDAK ADA baris copyright.

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: SEMUA BLANK PUTIH — tanpa H1, H2, hero, tombol, harga, cookie dialog, video, atau footer. Judul tab sama seperti homepage. Hanya komentar HTML yang menjelaskan halaman sengaja blank.

## ATURAN
- JANGAN PERNAH memakai <h1> atau <h2> di halaman mana pun — level heading tidak bisa dipastikan dari observasi.
- 0 video, 0 gambar, 0 inline script. Video Sterling dibangun sebagai panel berlabel, BUKAN <video>.
- JANGAN mengarang harga — TIDAK ADA harga di situs ini.
- JANGAN membangun baris penghargaan selain 6 contoh yang ditranskrip.
- Toggle "Light / Dark" presentasional saja.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader intro ("0" counter) | introCount 3.2s linear (default --intro-duration; teramati macet di "0" 15 detik+ saat load pertama, normal setelah reload) | linear | terverifikasi |
| 2 | fadeInScale | tidak tercatat (keyframe fadeInScale ada di CSS; durasi tidak tercatat) | tidak tercatat | BELUM terverifikasi |
| 3 | Header (fixed/sticky) | header tetap terlihat saat scroll (terverifikasi observasi); posisi tidak tercatat di CSS | tidak tercatat | terverifikasi |
| 4 | Hero intro | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Video Sterling | 0 <video> di HTML mentah; video "Unable to play media." (teramati di browser) | tidak tercatat | tidak terverifikasi |
| 6 | Loader (umum) | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 7 | Cookie dialog | 0 "cookie" di HTML mentah; dialog tidak pernah tampil (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 8 | Sub-page blank | sub-page blank putih tanpa konten (terverifikasi observasi) | tidak tercatat | tidak terverifikasi |
| 9 | Counter (16/13/25) | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworksstudio.example — dicek terminal 28 Nov 2026, homepage shell 2.562 byte (React SPA, #root kosong), CSS 1 file eksternal 21.810 karakter.
- Font: "PP Pangaia" Ultralight / Ultralight Italic (display) + "Helvetica Neue" Roman/Bold/Regular (body) + "Arapey" Regular + "Libre Baskerville" Italic. Preload: HelveticaNeue-Roman.woff2, PPPangaia-Ultralight.woff2, PPPangaia-UltralightItalic.woff2.
- Warna token: #030213 (teks), #f3f3f5 (latar lembut), #ececf0 (garis), #717182 (abu), #d4183d (merah aksen), #e9ebef, #cbced4.
- Durasi & easing: keyframe "introCount" (0% {--intro-n: 0} ke {--intro-n: 100}) — animation: introCount var(--intro-duration, 3.2s) linear forwards (class .intro-counter) — ini animasi loader "0"; keyframe "fadeInScale" (opacity 0, scale .95 → opacity 1, scale 1) tanpa durasi tercatat. Durasi transisi: .15s (default), .7s (duration-700). Easing: cubic-bezier(.4, 0, .2, 1) (default), ease-out, cubic-bezier(0, 0, .2, 1).
- Breakpoint: width>=40rem, 48rem, 64rem, 80rem, 96rem; max-width:767px; hover:hover. TANPA border-radius di CSS. Ukuran teks di CSS: 12px, 13px, 14px, 20px, 60px, 100px, 155px, 200px. prefers-reduced-motion: 0 aturan.
- 0 <video>, 0 <h1>, 0 "loader", 0 "cookie" di HTML mentah.
- Meta description: "Cinder Works Studio is an Art Director and Interaction Designer with 15+ years of international award-winning experience, creating intuitive and innovative solutions for global clients including Bulgari, Prada, Netflix and more."
- Folder /tmp/sebastiano-pierotti-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
