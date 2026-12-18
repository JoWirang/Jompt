# Spesifikasi — Northbound 13 Microsite (batch 245, #1223)

Situs: https://northbound13.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — homepage yang diambil terminal adalah Form B, lihat §12).

## §1 Ringkasan
- Homepage: https://northbound13.example — judul "Kiwa Northbound 13 PV Module Reliability Northbound 13".
- PENTING: dua bentuk berbeda terlihat di URL yang sama. Scroll-through awal (sekitar 13:03–13:04 UTC, 29 Nov 2026) menunjukkan Form A; pengecekan ulang setelah 404 sub-halaman (sekitar 13:05–13:06 UTC) menunjukkan Form B. Tidak ada redirect atau penjelasan yang terlihat, sehingga tidak diketahui bentuk mana yang terkini atau stabil, atau mengapa ia berubah. BUILD mengikuti Form A (keadaan yang diamati penuh selama scroll/Home/reload yang ditugaskan); Form B dicatat di §12 untuk Moy.
- Banner cookie SEEN, kiri bawah, fixed. String persis SEEN: "We value your privacy"; "This site uses essential cookies and analytics cookies to understand how it's used."; "We do not sell or share your personal information or use cookies for advertising."; "You can opt out of analytics via Cookie Settings."; tombol "Do Not Sell or Share My Personal Information"; "Powered by CookieYes". Ia TIDAK SEEN di screenshot beranda pertama, maupun di screenshot segera setelah reload; ia muncul setelah scrolling / setelah halaman settle, lalu tetap fixed. Ia tidak memblokir scrolling, Home, atau reload, tapi menutupi konten, termasuk statistik atas pertama, sebagian footer, dan sebagian heading "Become a Kiwa Northbound 13 Premium Partner".
- Tidak ada modal, pop-up, sign-in wall, atau bot check yang SEEN. Tidak ada teks "Verify you are human", access-denied, atau semacamnya yang SEEN.
- Fixed: navigasi atas — bar full-width di paling atas, menyusut menjadi pill melayang di tengah setelah scroll ke bawah — dan banner cookie di kiri bawah. Tombol back-to-top panah atas kecil SEEN di kanan bawah di footer.
- Form A — H1: SEEN sebagai "Solar's most trusted benchmark for module reliability." Listing halaman memberikan heading sebagai "Solar's most trusted benchmark for" [level=1], dengan "module reliability." di baris kedua di screenshot.
- Form A — ringkasan: ia menampilkan Northbound 13 2025 sebagai benchmark keandalan modul PV, berdasarkan pengujian Product Qualification Program (PQP) Kiwa Northbound 13, dengan call to action "Download the Northbound 13" dan tautan "Download the Northbound 13".
- Form A — heading dalam urutan halaman, SEEN kecuali dicatat: H1 "Solar's most trusted benchmark for [module reliability.]"; H2 "The Northbound 13: 2025"; H2 "The 2025 Northbound 13 in numbers"; H2 "The 2025 Northbound 13: Inside the results"; H2 "View Top Performers"; H2 "Proven reliability. Independent testing. Trusted results."; H2 "Trusted by the best"; H2 "Voices from the field"; H2 "Become a Kiwa Northbound 13 Premium Partner". Seksi "View Top Performers" juga memiliki sub-heading listing-only untuk kategori tes, termasuk "Test 1", "Test 2", dan "Test 4".
- Form A — produk/layanan unggulan, nama persis SEEN: "The 2025 Northbound 13"; "View Top Performers" / database Top Performers yang dapat dicari; "Download the Northbound 13"; "Become a Kiwa Northbound 13 Premium Partner"; "Join Now". Kartu "Proven reliability" adalah "What is the Northbound 13?", "How are Top Performers chosen?", "Why does it matter?", dan "Who is Kiwa Northbound 13?".
- Harga: tidak ada. Tidak ada harga yang SEEN atau di listing halaman di beranda dalam kedua bentuk.
- Form A — NAMA testimoni saja, SEEN: Andrea Viaro; Dr. Sarah Chen; Michael Rodriguez. Kartu testimoni keempat sebagian terlihat di bawah satu screenshot, tapi namanya tidak SEEN.
- Logo trusted-by SEEN: Aikosolar, Astronergy, Canadian Solar, DMEGC, GCL, JA Solar, JinkoSolar, LONGi, Qcells, Risen, Talesun, Trina Solar, Yingli Solar.
- Footer Form A, string persis SEEN/listing: "388 Devlin Road, Napa, CA 94558"; "hello@northbound13.example"; "© 2025 Northbound 13 LLC ("Kiwa Northbound 13"). All rights reserved." Footer juga memiliki "Subscribe to Northbound 13 Updates" dan tautan "Privacy Statement" dan "Terms of Service".
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe. Tidak ada elemen video atau iframe yang terdaftar.
- Kelima sub-halaman mengembalikan halaman error 404 bergaya Vercel yang sama (H1 "404" SEEN + "NOT_FOUND" + "This deployment cannot be found. Please check your URL.").

## §2 Struktur halaman
- `index.html` — beranda Form A (nav pill melayang + hero + The Northbound 13: 2025 + statistik + View Top Performers + Proven reliability + Trusted by the best + Voices from the field + Premium Partner + footer + banner cookie).
- `pricing.html` — halaman error 404 Vercel (H1 "404" SEEN + "NOT_FOUND" + "This deployment cannot be found. Please check your URL.").
- `about.html` — halaman error 404 Vercel (sama seperti /pricing).
- `blog.html` — halaman error 404 Vercel (sama seperti /pricing).
- `contact.html` — halaman error 404 Vercel (sama seperti /pricing).
- `careers.html` — halaman error 404 Vercel (sama seperti /pricing).
- `style.css` — gaya (nav pill fixed; hero terang; biru Kiwa).
- `script.js` — catatan.

## §3 Homepage (Form A)
- Atas seperti SEEN: halaman terang, navigasi pill melayang di tengah dengan logo Kiwa Northbound 13, "Home", "Northbound 13", "Methodology", "Insights", "About", "Contact", dan tombol "Join Our Network". Hero di kiri, dengan area putih besar di kanan di screenshot pertama.
- H1: "Solar's most trusted benchmark for module reliability." (SEEN; listing "Solar's most trusted benchmark for" + "module reliability." di baris kedua).
- Ringkasan: Northbound 13 2025 sebagai benchmark keandalan modul PV, berdasarkan pengujian PQP Kiwa Northbound 13 (lihat §1).
- Heading dalam urutan halaman (SEEN kecuali dicatat listing-only): H1 "Solar's most trusted benchmark for [module reliability.]"; H2 "The Northbound 13: 2025"; H2 "The 2025 Northbound 13 in numbers"; H2 "The 2025 Northbound 13: Inside the results"; H2 "View Top Performers"; H2 "Proven reliability. Independent testing. Trusted results."; H2 "Trusted by the best"; H2 "Voices from the field"; H2 "Become a Kiwa Northbound 13 Premium Partner"; sub-heading listing-only "Test 1", "Test 2", "Test 4".
- Statistik atas (nilai akhir setelah settle): 48 Manufacturers are listed as Top Performers; 311 BOMs are listed as Top Performers; 87% of manufacturers had at least one PQP failure; 61% of BOMs had at least one PQP failure.
- Produk/layanan: "The 2025 Northbound 13"; "View Top Performers" / database Top Performers yang dapat dicari; "Download the Northbound 13"; "Become a Kiwa Northbound 13 Premium Partner"; "Join Now". Kartu "Proven reliability": "What is the Northbound 13?", "How are Top Performers chosen?", "Why does it matter?", "Who is Kiwa Northbound 13?".
- Nama testimoni: Andrea Viaro, Dr. Sarah Chen, Michael Rodriguez (SEEN; teks kutipan tidak terverifikasi). Kartu keempat namanya tidak SEEN.
- Logo trusted-by: Aikosolar, Astronergy, Canadian Solar, DMEGC, GCL, JA Solar, JinkoSolar, LONGi, Qcells, Risen, Talesun, Trina Solar, Yingli Solar.
- Footer: "388 Devlin Road, Napa, CA 94558"; "hello@northbound13.example"; "© 2025 Northbound 13 LLC ("Kiwa Northbound 13"). All rights reserved."; "Subscribe to Northbound 13 Updates"; "Privacy Statement"; "Terms of Service".
- Area kosong: di screenshot pertama area kanan hero putih kosong, dan gambar "Solar Testing Lab" di samping "View Top Performers" pending (465×325) dan areanya putih kosong. Keduanya kemudian termuat: setelah reload hero menunjukkan orang berjas lab memegang modul PV, dengan 6 gambar ter-decode dan 0 pending. Gambar lain juga dilaporkan pending di tampilan tengah-scroll, termasuk gambar 439×0 dan 280×199, dengan area kosong SEEN saat itu.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: tidak ada H1 atau fakta kunci untuk halaman mana pun yang dapat diamati, karena setiap halaman mengembalikan halaman 404 yang sama pada percobaan pertama dan pada satu retry. Atas seperti SEEN di masing-masing: halaman error putih polos bergaya Vercel dengan H1 "404" SEEN, teks "NOT_FOUND" SEEN, dan "This deployment cannot be found. Please check your URL." Halaman juga menunjukkan "DEPLOYMENT NOT FOUND", "Code" "NOT_FOUND", dan request ID (berbeda di setiap percobaan — request ID per-kunjungan, TIDAK dibangun). Tidak ada header situs, navigasi, H1 untuk pricing/about/blog/contact/careers, harga, detail kontak, atau konten halaman lain yang SEEN, dan tidak ada redirect ke URL lain.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (hero-video autoplay muted loop — lihat §12). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 17 `<img>` di HTML mentah.
- Gerakan: empat statistik atas menghitung naik dari nilai rendah — screenshot menunjukkan nilai antara seperti 4, 26, 7, dan 5, lalu 6, 44, 12, dan 8 — sebelum settle di nilai akhir di listing (48 / 311 / 87% / 61%). Header berubah dari bar full-width menjadi pill melayang saat scrolling. Gambar dimuat progresif.
- Loading: hero kanan putih kosong + gambar "Solar Testing Lab" pending; keduanya termuat setelah reload (6 gambar ter-decode, 0 pending). Varian reload: setelah reload halaman berada di atas, header berupa bar full-width bukan pill melayang seperti setelah Home, banner cookie absen di screenshot segera setelah reload lalu muncul lagi, gambar hero kini terlihat, dan statistik berada di nilai hitungan antara yang berbeda sebelum settle.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Work Sans (`font-family:"Work Sans" sans-serif`; fallback Arial, sans-serif).
- Warna token: biru #0054c5 (aksen utama); navy gelap #072643; biru #0b5fd4; putih #fff; latar terang #f4f6f9 / #f5f7fa.
- Elemen utama: `.nav-wrapper { position:fixed; top:20px; left:50%; transform:translate(-50%); width:95%; max-width:900px; z-index:1000; transition:transform .45s cubic-bezier(.22,1,.36,1), opacity .35s ease; }`; `#back-to-top { position:fixed; bottom:20px; right:20px; width:32px; height:32px; background-color:#bfc0c2; z-index:999; transition:background-color .3s ease; }`; `.modal { display:none; position:fixed; }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): zoom .3s ease (modal, keyframes scale .95→1, opacity 0→1).
- Transisi: tersering .3s ease (×54 ease); .2s/.25s/.35s ease; transform .45s cubic-bezier(.22,1,.36,1) + opacity .35s ease (nav-wrapper); max-height .35s ease; background-color .3s ease (back-to-top).
- Keyframes: zoom saja.
- Easing tersering: ease ×54; cubic-bezier(.22,1,.36,1) ×1.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Navigasi fixed (pill melayang) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Transisi navigasi (.nav-wrapper) | 0,45 detik (transform .45s cubic-bezier(.22,1,.36,1), terverifikasi di CSS) | cubic-bezier(.22, 1, .36, 1) | Terverifikasi |
| 3 | Tombol back-to-top fixed | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | Counter statistik menghitung naik | tidak tercatat (counter menghitung naik teramati di browser; interval/durasi tidak tercatat; tidak ada kode count-up di HTML mentah) | tidak tercatat | Belum terverifikasi |
| 5 | Zoom modal (zoom .3s ease) | 0,3 detik (zoom .3s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 6 | Transisi umum (.3s ease tersering) | 0,3 detik (transition .3s ease, tersering di CSS) | ease | Terverifikasi |
| 7 | 1 `<video>` di HTML mentah vs 0 di listing | tidak berlaku (video autoplay muted loop, terverifikasi di HTML mentah; video tidak terlihat di browser — build mengikuti listing, 0 video) | tidak berlaku (tidak ada video di build) | Terverifikasi |
| 8 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Banner cookie fixed (CookieYes) | tidak tercatat (banner CookieYes fixed teramati di browser; tidak ada aturan position banner cookie di CSS yang diambil) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (hero-video autoplay muted loop, sumber /videos/Scorecard_BG_Video.mp4). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 17 `<img>` di HTML mentah.
- Area kosong: hero kanan putih kosong + gambar "Solar Testing Lab" pending (465×325); keduanya termuat setelah reload.

## §10 Testimoni
- Nama testimoni SAJA (Form A): Andrea Viaro, Dr. Sarah Chen, Michael Rodriguez (SEEN). Teks kutipan TIDAK terverifikasi dan TIDAK dibangun — dibangun panel catatan "teks kutipan tidak terverifikasi". Kartu testimoni keempat namanya tidak SEEN.

## §11 Harga
- Tidak ada harga yang SEEN atau di listing halaman di beranda dalam kedua bentuk.

## §12 Perbedaan dan catatan
- DUA BENTUK BERANDA: Form A (2025, desain terang, H1 "Solar's most trusted benchmark for module reliability.") diamati penuh selama scroll/Home/reload yang ditugaskan; Form B (2026, desain navy gelap, H1 "The 2026 PV Module Reliability Northbound 13", "12TH EDITION", nav "Home", "Methodology", "Tests", "Top Performers", "Take Action", "About Us", "简体中文", tombol biru "Join Our Network") muncul pada pengecekan ulang beberapa menit kemudian. Build mengikuti Form A; Form B dicatat di sini, menunggu Moy. Form B: H2 "What's New In 2026 Northbound 13", "Key Takeaways", "View Top Performers", "Industry Voices", "Download The Summary", "Past Editions" ("2025 Northbound 13", "2024 Northbound 13", "All editions & PDFs"), "Become a Kiwa Northbound 13 Premium Partner", "Sign up for email updates"; nama "Industry Voices" Xu Qiao (DMEGC), Frédéric Artigou (Engie); footer "©2026 Northbound 13 LLC ("Kiwa Northbound 13"). All rights reserved." + "Responsible Disclosure" + "Cookie Settings". Statistik atas SAMA di kedua bentuk (48 / 311 / 87% / 61%).
- Raw vs browser — H1: mentah ×4 ("The 2026 PV Module Reliability Northbound 13", "48", "7", "87%") vs listing Form A ×1 — homepage yang diambil terminal adalah Form B; build mengikuti Form A (H1 "Solar's most trusted benchmark for module reliability."), menunggu Moy.
- Raw vs browser — video: mentah 1 (`<video class="hero-video" autoplay muted loop playsinline>`, sumber /videos/Scorecard_BG_Video.mp4) vs listing 0 — build mengikuti listing (0 video, panel berlabel), menunggu Moy.
- Raw vs browser — iframe: mentah 0, listing 0 — sama.
- Raw vs browser — CookieYes: 3 penyebutan di HTML mentah; banner cookie fixed teramati di browser di kedua bentuk.
- Request ID Vercel di halaman 404 berbeda di setiap percobaan — per-kunjungan, TIDAK dibangun dan TIDAK masuk SPOT.
