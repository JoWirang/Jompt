# Spesifikasi Replika 1:1 — ArcadeNine One — https://arcadenineone.example

Gabungan No. 696 (DPS batch 100, Mobbin; DPS #496). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah, hover 2×, halaman kedua /cities. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Strip cookie kecil di bawah tidak diklik.

## 1. Identitas

- Nama situs: ArcadeNine One
- URL: https://arcadenineone.example
- Jenis: aplikasi perencana perjalanan transit kota (web app + aplikasi mobile).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; ada strip cookie kecil di bawah (lihat §12).

## 2. Struktur

- Header bar hijau terang dengan logo dan "Get Me Somewhere".
- Hero dengan kartu planner perjalanan biru dan tombol hijau.
- Section unduh aplikasi, section "Our Cities", section "How ArcadeNine One Works", section "Advertise with Us", section "News", section "Love ArcadeNine One?", lalu footer.
- Halaman kedua /cities (internal, dibangun sebagai view kedua).
- Urutan halaman: header — hero + planner — unduh aplikasi — "Our Cities" — "How ArcadeNine One Works" — "Advertise with Us" — "News" — "Love ArcadeNine One?" — footer — strip cookie.

## 3. Warna

- Header bar hijau terang, latar putih, judul tebal hitam gelap, kartu planner biru, tombol hijau terang.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul tebal sans-serif hitam gelap.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris di atas.
- Hero dengan kartu planner di tengah.
- Section-section berurutan ke bawah dengan judul besar.
- Footer dengan kolom-kolom tautan.
- Strip cookie kecil di bagian bawah layar.

## 6. Komponen

- Header: "ArcadeNine One", "Get Me Somewhere".
- Hero: "Making Cities Usable", "Plan a journey on our web app", kartu planner dengan field "Start", "End", "Now", "Arrive", "Leave", tombol "GO", "London", "Switch City".
- Unduh aplikasi: "Download Our App", "One of the most loved apps on mobile", "iPhone", "Android", "Apps of the Year", "5 years in a row", "Apple", "Editors' Choice + Apps of the Year", "Google".
- "Our Cities", "All the major transit cities are" [terpotong].
- "How ArcadeNine One Works", "Your city, your transit, your way", "We make it easier to navigate your city, bringing" [terpotong], "Discover nearby transit in one tap", "Find a route that works for you", "Get real-time transit updates".
- "Advertise with Us", "Get your brand seen" [terpotong], "Our network covers 400+ major cities" [terpotong], "Tell me more".
- "News", "ArcadeNine One now uses AI powers, "Best for you" helps you choose the right route", "Hello UChicago! We've partnered with UChicago to make getting around campus and Chicago easier!", "2025 – That's a wrap! Read on for official partnerships, award for quirkiest transport mode, wacky feedback and our employee" [terpotong].
- "Love ArcadeNine One?", "Help us make cities usable!", "Download ArcadeNine One for iOS", "Download ArcadeNine One for Android".
- Footer: "ArcadeNine One", "Our Cities", "Meet Me", "News", "Love", "Company", "MaaS", "Advertising", "Press Kit", "Contact Us", "Jobs", "Terms", "Privacy".
- Strip cookie kecil di bawah (lihat §12).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "ArcadeNine One" / "Get Me Somewhere"
- Hero: "Making Cities Usable" / "Plan a journey on our web app" / "Start" / "End" / "Now" / "Arrive" / "Leave" / "GO" / "London" / "Switch City"
- "Download Our App" / "One of the most loved apps on mobile" / "iPhone" / "Android" / "Apps of the Year" / "5 years in a row" / "Apple" / "Editors' Choice + Apps of the Year" / "Google"
- "Our Cities" / "All the major transit cities are" [terpotong]
- "How ArcadeNine One Works" / "Your city, your transit, your way" / "We make it easier to navigate your city, bringing" [terpotong] / "Discover nearby transit in one tap" / "Find a route that works for you" / "Get real-time transit updates"
- "Advertise with Us" / "Get your brand seen" [terpotong] / "Our network covers 400+ major cities" [terpotong] / "Tell me more"
- "News" / "ArcadeNine One now uses AI powers, "Best for you" helps you choose the right route" / "Hello UChicago! We've partnered with UChicago to make getting around campus and Chicago easier!" / "2025 – That's a wrap! Read on for official partnerships, award for quirkiest transport mode, wacky feedback and our employee" [terpotong]
- "Love ArcadeNine One?" / "Help us make cities usable!" / "Download ArcadeNine One for iOS" / "Download ArcadeNine One for Android"
- Footer: "ArcadeNine One" / "Our Cities" / "Meet Me" / "News" / "Love" / "Company" / "MaaS" / "Advertising" / "Press Kit" / "Contact Us" / "Jobs" / "Terms" / "Privacy"

## 8. Animasi

- Scroll ke bawah: header bar hijau tetap di atas saat halaman di-scroll.
- Hover "GO" 2×: tidak ada perubahan warna atau gerak terlihat di screenshot.
- Hover "Switch City" 2×: tidak ada perubahan warna atau gerak terlihat di screenshot.
- Durasi animasi tidak terukur di layar; dicatat "tidak tercatat" di §8A.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Scroll ke bawah homepage | Header bar hijau | Tetap di atas saat halaman di-scroll (sticky) | BELUM | tidak tercatat | Sticky header, tidak ada gerak teramati |
| 2 | Hover "GO" 2× | Tombol "GO" hijau | Tanpa perubahan terlihat | BELUM | tidak tercatat | Tidak ada perubahan warna atau gerak terlihat |
| 3 | Hover "Switch City" 2× | Pill "Switch City" | Tanpa perubahan terlihat | BELUM | tidak tercatat | Tidak ada perubahan warna atau gerak terlihat |

Terverifikasi: 0 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- /cities — https://arcadenineone.example
- "Our Cities" / "ArcadeNine One Everywhere" / "We're live in many cities all across the world, serving millions of commuters on their daily travels." / "With the majority of the US and Europe covered, we're fast expanding to cover all metro areas around the globe." / "search".
- Strip cookie yang sama tetap ada di bawah, tidak disentuh.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Our Cities" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Planner ("Start" / "End" / "GO") tidak diisi — field dibangun kosong berlabel, apa adanya.
- Tidak ada stand-in durasi pada situs ini (§8A 0/3, semua BELUM).
- Load 1 dan load 2 (reload) menampilkan hero dan copy yang sama; tidak ada reload tambahan yang diperlukan.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Strip cookie kecil di bawah (tidak diklik, tidak dibangun; teksnya dicatat di sini): "By clicking "Accept All", you agree to the storing of cookies on your device to improve your experience, enhance site navigation, analyze site usage, and assist in our marketing efforts. You may modify your preferences at any time, and remove your consent to the use of cookies, by clicking on 'Cookies' from the sidebar menu. For more information, see our Cookie Policy.", "View our partners", "Manage access", "Accept All".
- Teks yang terpotong di tepi screenshot ("All the major transit cities are", "We make it easier to navigate your city, bringing", "Get your brand seen", "Our network covers 400+ major cities", "2025 – That's a wrap! … our employee") — ditampilkan terpotong, JANGAN dilengkapi.
- Tidak ada pop-up lain yang terlihat.
