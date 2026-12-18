# Spesifikasi — Clearway 26 (batch 209, #1045)

Situs: https://clearway26.example — real estate, American Clearway 26 Real Estate / Clearway 26 (OnePageLove).
Sumber: laporan inspeksi visual batch 209 (`inspeksi-visual-batch209-2026-11-28.md`, bagian #1045).

## §1 Ringkasan
Homepage real estate: splash intro layar penuh biru-abu ("AMERICAN Clearway 26. REAL ESTATE" lalu "Clearway 26.") menutupi hero saat load DAN reload; hero (H1 + statistik) tidak pernah terlihat di screenshot — listing-only. Seksi: In House Expertise, Capabilities, The CENTURION Brand, Our Portfolio (7 properti), About Clearway 26, Redevelopment Case Study, News (3 judul), form "Let's Build with Intention", footer kontak lengkap. Cookie banner persisten di bawah (tidak ditutup). Semua 5 sub-halaman adalah 404 situs yang sama (tanpa H1). Tanpa produk/harga/testimoni.

## §2 Struktur halaman
- `index.html` — homepage lengkap (TANPA H1 — H1 listing-only dibangun sebagai teks biasa + panel catatan).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 situs yang sama: TANPA H1, "The page you're looking for doesn't exist or may have been moved. But don't worry — there's plenty to explore on our site!", tombol "Homepage", garis berulang "Not Found. 404 Page Not Found. 404 Page…", splash "Clearway 26." saat load, cookie banner yang sama, footer H2 "Let's Build with Intention" (listing-only, di bawah atas).
- Judul tab: homepage "Home | Clearway 26"; sub-halaman "Page Not Found | Clearway 26".
- Splash menutupi navigasi, hero, dan cookie banner saat load dan reload; tiga scroll pertama tidak mengubah konten terlihat (scrollbar bergerak), scroll keempat splash memudar dan konten normal muncul; scrolling lalu normal sampai footer.
- Navigasi situs sendiri (footer listing): "Home", "Company", "Capabilities", "Portfolio" — menjelaskan kenapa 5 URL tebakan tidak resolve.

## §3 Homepage — top dan hero
- Atas halaman: hanya splash intro yang terlihat (SEEN) — hero tidak pernah terlihat di screenshot karena splash menutupi saat load dan reload, lalu scroll bergerak ke bawah.
- H1 listing-only: "Driven by Vision. Defined by Quality." — dibangun sebagai teks biasa + panel catatan, BUKAN H1.
- Statistik hero listing-only (tidak terlihat di screenshot): "25+ Years of Experience", "1000+ Units Developed", "$500M+ Total Development Value", "100+ Projects Completed".
- Video hero: 1 `<video>` di HTML mentah (autoplay muted loop) vs 0 di listing — dibangun sebagai panel berlabel, bukan elemen video.

## §4 Homepage — fitur, platform, keamanan, langkah
- H2 "In House Expertise." (SEEN) — ringkasan: layanan real estate hands-on lengkap.
- H2 "Capabilities" (SEEN) — daftar besar: "Investment", "Development", "Construction", "Management" (tanpa level heading di listing). Copy SEEN: "We identify opportunity where others see complexity — moving quickly in supply-constrained markets with the in-house expertise to evaluate, structure, and close."
- H2 "The CENTURION Brand" (SEEN) — ringkasan: brand rental, pengalaman penghuni, layanan.
- H2 "Our Portfolio" (SEEN) — 7 caption: "CENTURION Pennsauken", "Clearway 26 HQ", "CENTURION Sleepy Hollow", "CENTURION Union Center Phase 5", "CENTURION Union Center", "CENTURION Elizabeth", "CENTURION Jersey City". Image checker melaporkan 9 gambar unavailable (0 decoded) di tampilan portfolio meski gambar terlihat di screenshot — dicatat sebagai laporan checker, bukan area kosong yang terlihat.
- H2 "About Clearway 26" (SEEN) — ringkasan: firma didirikan 1998, berbasis di Union, New Jersey, bekerja di New Jersey, New York, Pennsylvania.
- H2 "Redevelopment Case Study" (SEEN) — ringkasan: redevelopment bekas situs komersial menjadi komunitas residensial (Union Center).
- H2 "News" (SEEN) — "Company announcements, project milestones, and market perspectives from the Clearway 26 team." 3 judul SEEN: "CENTURION Pennsauken Wins NJAA 2025 Garden Apartment Community of the Year" (NJ.com), "The CENTURION Brand Continues Growth with New Properties in Pennsauken & Union Center, NJ" (Real Estate NJ), "CENTURION Union Center Featured in New York YIMBY" (New York YIMBY). Gambar berita di satu tampilan tampak sebagian besar langit biru di atas frame.

## §5 Homepage — CTA dan footer
- H2 "Let's Build with Intention" (SEEN) + form kontak: "First Name", "Last Name", "Email Address", "Your Message", tombol "Partner with Clearway 26" (tidak diisi).
- Footer (SEEN): "Clearway 26 is the operating brand of American Clearway 26 Real Estate ("Clearway 26")."; alamat "530 Chestnut St – 3rd Floor", "Union, NJ 07083"; email "hello@clearway26.example"; telepon "888.469.2900"; "©2026 Clearway 26. All Rights Reserved."; "Created with ♥ by DD.NYC®".
- Cookie banner persisten di bawah layar di homepage dan semua 404: "We use cookies to enhance your user experience. By continuing to visit this site you agree to our use of cookies." + tombol "×" (tidak diklik; tidak memblokir scroll).

## §6 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — 404 situs yang sama (lihat §2). Tidak ada konten pricing/about/blog/contact/careers yang teramati.

## §7 Warna dan tipografi (terukur dari terminal)
- Splash biru-abu (var --c5); teks gelap #1c2733 (replica choice untuk --c1).
- Font: "Haas", sans-serif.
- Transisi tersering di CSS: 0,25s (9×), 0,5s (12×), 1s (11×), 1,5s (4×), 2s (3×) — easing tidak dinyatakan di sebagian besar aturan (default ease).
- Preloader: position fixed, z-index 9999, transition all 1s 2s; state aktif transition-duration 0s, clip-path inset(0 0 0% 0) → inset(0 0 100% 0).

## §8 Animasi — ringkasan
Splash intro berubah teks ("AMERICAN Clearway 26. REAL ESTATE" → "Clearway 26.") lalu memudar (clip-path wipe 1s, delay 2s). Garis "Not Found. 404 Page" di halaman 404 bergeser horizontal antar screenshot (marquee ticker 40s linear infinite). Scroll-reveal seksi (clip-path/opacity 1,5s).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Intro splash / preloader wipe (transition all 1s, delay 2s; clip-path inset) | 1 detik (delay 2 detik) | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | Marquee "Not Found. 404 Page" (ticker 40s linear infinite) | 40 detik | linear infinite | Terverifikasi |
| 3 | Scroll-reveal seksi (clip-path 1,5s, opacity 1,5s) | 1,5 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 4 | Transisi hover/link tersering 0,25s | 0,25 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 5 | Transisi opacity/transform 0,5s | 0,5 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 6 | Transisi opacity 1s | 1 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 7 | Transisi opacity 2s | 2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 8 | 1 <video> hero di HTML mentah (autoplay muted loop playsinline) | 1 <video> di HTML mentah (autoplay, muted, loop) | 1 <video> di HTML mentah (autoplay, muted, loop) | Terverifikasi |
| 9 | Cookie banner persisten (muncul terus; durasi tidak diukur) | tidak tercatat (keberadaan banner; bukan animasi berwaktu) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada @clearway26 lain selain ticker (terverifikasi) | tidak ada @clearway26 lain di CSS | tidak ada @clearway26 lain di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing; 0 SEEN.
- Gambar: 30 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint tidak terukur secara eksplisit di CSS situs (layout memakai variabel kustom). Replica memakai 768px untuk H1.

## §11 Catatan teknis
- Terminal OK: homepage 70.262 byte; 2 file CSS (main.css 31.372 byte + style.css 1.289 byte, total 32.663 karakter) + 6 blok inline `<style>` (WordPress: admin bar, preset, block styles — tanpa nilai animasi).
- Raw: 1 `<video>` (hero, autoplay muted loop playsinline, poster kosong) vs 0 di listing; 30 `<img>`; 0 `<iframe>`; 0 literal "USD". Raw H1 "Driven by Vision. Defined by Quality." — sama dengan listing (listing-only, tidak terlihat di screenshot).
- Statistik hero ADA di HTML mentah, tapi labelnya berbeda dari listing browser: mentah "Years in business / 25+", "Residential units developed / 1000 +", "In real estate investments / $500M+", "Real estate transactions / 100+".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: label statistik mentah vs listing ("Years in business" vs "Years of Experience", "Residential units developed" vs "Units Developed", "In real estate investments" vs "Total Development Value", "Real estate transactions" vs "Projects Completed") — angka sama (25+, 1000+, $500M+, 100+); build mengikuti label listing browser.
- Raw 1 `<video>` hero vs 0 di listing — dibangun sebagai panel berlabel, bukan elemen video.
- H1 + statistik hero listing-only (splash menutupi) — dibangun sebagai teks biasa + panel catatan, bukan H1.
- 9 gambar portfolio "unavailable" menurut image checker meski terlihat di screenshot — dicatat sebagai laporan checker.
- Garis marquee 404 bergerak horizontal (ticker 40s terukur di CSS).
