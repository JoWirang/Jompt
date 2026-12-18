# SPESIFIKASI REPLIKA — Cinder Works Studio (#745, Lapa, batch 149)

## 1. IDENTITAS
- Situs: Cinder Works Studio — https://cinderworksstudio.example
- Nomor: #745 (fase 2 Lapa)
- Folder: `lapa/sebastiano-pierotti/`
- Judul tab: "Cinder Works Studio — Art Director & Interaction Designer"
- Meta description (terminal): "Cinder Works Studio is an Art Director and Interaction Designer with 15+ years of international award-winning experience, creating intuitive and innovative solutions for global clients including Bulgari, Prada, Netflix and more."

## 2. RINGKASAN
Portfolio pribadi Art Director & Interaction Designer berbasis di Milan. Homepage: loader counter "0" (macet 15 detik+ saat load pertama, normal setelah reload), header fixed dengan logo "SP" besar di tengah, hero intro, grid 20 proyek terpilih, tabel "AWARDS & RECOGNITIONS", counter 16/13/25, footer dengan wordmark raksasa. TIDAK ADA H1/H2 yang bisa dipastikan (browser view tidak melabeli level heading) — build TIDAK memakai <h1> maupun <h2> di halaman mana pun. Semua 5 sub-page blank putih tanpa konten, tanpa 404. TIDAK ADA harga, cookie dialog, atau video yang bisa diputar.

## 3. STRUKTUR NAVIGASI
- Header: "2013 → 2026" kiri atas; logo "SP" besar di tengah atas; ikon X, Instagram, LinkedIn kanan atas; tombol "Contact me" kanan atas. TIDAK ADA link navigasi teks.
- "Light / Dark" (kanan atas) dan "Scroll to discover" (kiri bawah) tetap terlihat saat scroll — header/kontrol tampak fixed/sticky. Dibangun fixed.
- Footer: "2013 → 2026", ikon X/Instagram/LinkedIn, "Contact me", wordmark "Cinder Works Studio" sangat besar. TIDAK ADA baris copyright, alamat, atau email.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #030213 (teks hampir hitam), #f3f3f5 (latar lembut), #ececf0 (garis), #717182 (abu), #d4183d (merah aksen), #e9ebef, #cbced4.
- Font (terminal): "PP Pangaia" Ultralight / Ultralight Italic (display) + "Helvetica Neue" Roman/Bold/Regular (body) + "Arapey" Regular + "Libre Baskerville" Italic.
- Breakpoint (terminal): width>=40rem, 48rem, 64rem, 80rem, 96rem; max-width:767px; hover:hover.
- Ukuran teks di CSS: 12px, 13px, 14px, 20px, 60px, 100px, 155px, 200px. TANPA border-radius di CSS. prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Loader: halaman blank putih dengan hanya angka "0" besar miring di dekat tengah bawah; tetap di "0" lebih dari 15 detik; scroll tidak menampilkan konten. Setelah satu reload homepage load normal.
2. Hero/intro (ringkasan laporan): Cinder Works Studio, Art Director & Interaction Designer berbasis di Milan, yang telah membantu merek seperti Burberry, Dolce & Gabbana, Bulgari, Netflix dan Gucci membuat pengalaman digital yang menarik. Juga terlihat: "Currently AQuest" dan "Previously Studiogusto". Tombol/link hero yang terlihat: "Contact me" saja.
3. Selected Works / Projects grid ("PROJECTS" dengan label kecil "SELECTED WORKS"): 20 proyek — "Burberry — Hero - Fragrance finder"; "Kiko — Kiko - Holiday"; "Bulgari — Eternally Iconic"; "Dolce & Gabbana — Gift Finder"; "Netflix — Credits de Papel"; "Burberry — Gift Finder"; "Dolce & Gabbana — My LipStylo"; "Gucci — Gift Run"; "Sterling — Sterling - Home Video"; "Dolce & Gabbana — My Dolce&Gabbana"; "Max Mara — Max Mara - Weekend"; "Calzedonia — Calzedonia - The Denim Project"; "Gucci — Gucci - Flora"; "Kiko — Kiko - Smart Fusion"; "Tezenis — Tezenis - #WeAreTezenis"; "Loro Piana — Loro Piana - Wish List"; "AQuest — AQuest - 20 Years of Wonders"; "Intimissimi — Intimissimi - The Icons"; "Kiko — Kiko - Golden Oasis"; "Bulgari — Bulgari - High Jewellery".
4. "AWARDS & RECOGNITIONS" — tabel dengan kolom "YEAR", "PROJECT", "AWARD". Baris contoh yang tercatat: 2024 — Burberry - Gift Finder — Awwwards Site of the Day; 2024 — Dolce & Gabbana - Gift Finder — Awwwards Honorable Mention; 2024 — Burberry - Hero - Fragrance Finder — Awwwards Honorable Mention; 2023 — Netflix - Credits de Papel — Awwwards Site of the Day; 2023 — Dolce & Gabbana - My LipStylo — Awwwards Honorable Mention; 2022 — Gucci - Gift Run — Awwwards Site of the Day. Baris lain untuk Kiko, D&G, Bulgari, Max Mara, Calzedonia, Tezenis, Loro Piana, AQuest, Intimissimi dan lainnya, 2013–2024, kebanyakan "Awwwards Honorable Mention" / "Site of the Day" dan "FWA of the Day" — hanya dicatat sebagai catatan, tidak dibangun sebagai baris.
5. Counter: "16" (awwwards.), "13" (fwa.), "25" (cssda.).
6. Footer (lihat §3).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun; tidak ada mata uang atau angka harga.
- Angka: counter 16/13/25; "2013 → 2026"; "15+ years" (dari meta description).

## 7. DETAIL HOMEPAGE
- Video: YA, satu elemen video terlihat di bawah "Sterling — Sterling - Home Video": tile abu-abu muda kosong dengan teks "Unable to play media." (disabled). Tidak ada video lain yang terlihat diputar. Dibangun sebagai panel berlabel (bukan <video>).
- Cookie dialog: TIDAK ADA di titik mana pun.
- Loader: YA — angka "0" besar miring, macet 15 detik+ saat load pertama, normal setelah reload.
- Gambar: tidak ada gambar yang dilaporkan gagal; grid proyek dibangun sebagai kartu teks (panel berlabel).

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

## 8. KOMPONEN & INTERAKSI
- Loader "0": dibangun sebagai panel dengan angka "0" besar miring + panel catatan.
- Toggle "Light / Dark": presentasional saja.
- Video Sterling: panel berlabel "Unable to play media." (bukan <video>).
- Semua kartu proyek dan tabel penghargaan dibangun sebagai teks; tidak ada gambar asli.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA blank putih. Setiap sub-page mempertahankan URL dan judul yang sama, tanpa redirect dan tanpa teks "404" atau pesan error lain. Setelah 5 detik, semuanya blank putih tanpa konten yang terlihat. TIDAK ADA H1, H2, hero, tombol, harga, cookie dialog, video, atau footer di sub-page mana pun. Dibangun sebagai halaman blank putih.

## 10. FOOTER
- Lihat §3. Footer dengan "2013 → 2026", ikon sosial, "Contact me", wordmark "Cinder Works Studio" sangat besar. Tidak ada baris copyright.

## 11. ALUR PENGGUNA
- Homepage: Loader "0" → Hero → Projects → Awards → Counters → Footer.
- Semua sub-page: blank putih (tidak ada navigasi lebih lanjut yang teramati).

## 12. YANG BELUM PASTI
- TIDAK ADA H1/H2 yang bisa dipastikan di halaman mana pun — build TIDAK memakai <h1> maupun <h2>.
- Homepage adalah React SPA: HTML mentah hanya shell 2.562 byte dengan #root kosong; 0 <video>, 0 <h1>, 0 "loader", 0 "cookie" di HTML mentah.
- Keyframe introCount (0→100) dengan durasi default 3.2s linear adalah animasi loader "0"; fadeInScale (opacity 0→1, scale .95→1) ada di CSS tanpa durasi tercatat.
- Baris penghargaan selain 6 contoh tidak ditranskrip — hanya dicatat sebagai catatan.
- H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 9 baris (2V/3B/4X); sel Durasi/Easing terisi: 8.
