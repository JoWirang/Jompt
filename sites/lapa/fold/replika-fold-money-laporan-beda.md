# Laporan Beda — Ridgeline 18 (gabungan No. 438)

Perbandingan antara situs asli (laporan inspeksi batch 48 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Wordmark "Ridgeline 18" navy gelap + logo lingkaran; pill "iOS app", "Android app" di kiri; pill putih "Team", "Manifesto", "Blog", "Privacy" di kanan | Sama, verbatim | Tidak |
| 2 | Homepage | Hero | Bidang lavender-abu pucat; tengah kosong (headline + ilustrasi tidak pernah terlihat, gambar masih loading 500 × 576); teks bawah-tengah "Ridgeline 18 securely connects…", "Download Ridgeline 18 app", "Trusted by 2L+ Indians. Backed by Kestrel Capital." | Sama — field kosong lavender pucat + teks bawah-tengah verbatim; headline TIDAK direkonstruksi | Tidak |
| 3 | Homepage | QR code | QR menempel kiri bawah + kartu "Download Ridgeline 18 app" dengan QR kanan bawah; kosong/pending pada load pertama | Placeholder berlabel "[GAMBAR] QR code" di kedua posisi | Tidak |
| 4 | Homepage | Account Aggregator | "Ridgeline 18 establishes connection to your Banks through the Government regulated Account Aggregator Framework. OTP is required to connect bank accounts, see the list of banks that support Ridgeline 18" (tautan biru) | Sama, verbatim | Tidak |
| 5 | Homepage | Stop recording | "Stop recording expenses manually.", pill "No Email scraping", "No SMS scraping", paragraf expense tracking | Sama, verbatim | Tidak |
| 6 | Homepage | Search / Filter | "More than a row in a spreadsheet.", "Not just the numbers, but the story as well", "Search. Recall / Filter", bar "Coffee", pill "INCOMING", "OUTGOING", "TAGS", "TODAY", "THIS MONTH", "THIS WEEK", kartu "Sundar Café" / "Today, 11:30 AM" / "- ₹45" / "FOOD & DRINKS", paragraf Burger Barn | Sama, verbatim | Tidak |
| 7 | Homepage | Inform & Delight | "Inform & Delight.", paragraf, daftar kanan ("Cash flow keeps spending in check." titik biru, "Gain deeper insights with powerful tools.", "Balance trends helps make better decisions", tombol "Play"), area video ponsel poster gelap (tidak diputar) | Sama, verbatim; video berupa blok poster gelap berlabel, tidak diputar | Tidak |
| 8 | Homepage | Pita navy | Pill putih "https://ridgeline18.example" (ikon gembok) + pill "Early Alpha" | Sama, verbatim | Tidak |
| 9 | Homepage | Never visit | "Never visit your Bank's website again.", paragraf, empat kartu (EXPIRE LINK / IN ONE WEEK / PASSWORD PROTECT / Share Statement; SWIFT BIC EXMPINBBXXX / IFSC CODE EXMP0001234; "Corporations wish for the Cash Flow management tools we made for you."; "E.g. spent on FoodDash this month..." / "Cmd + K and other missing modern tools.") | Sama, verbatim | Tidak |
| 10 | Homepage | OUR GOAL | "OUR GOAL" / "To separate anxiety from money.", paragraf Salt & Pepper [terpotong] | Sama, verbatim, [terpotong] tidak dilengkapi | Tidak |
| 11 | Homepage | YOU KNOW | "YOU KNOW," / "It's just money, after-all.", paragraf, tombol "Read our manifesto →" | Sama, verbatim, typo "after-all" dipertahankan | Tidak |
| 12 | Homepage | Footer | Kartu biru "Scan & Download" (QR), kartu kuning kunci emas + "Team →", kartu abu pucat "Our approach to Privacy.", kartu abu pucat daftar tautan + foto tim; "© 2026 Teabrake Classic Pvt Ltd. Reach out to us at hello@ridgeline18.example. Built at 4817 Labs Inc." | Sama, verbatim (typo "Teabrake" dipertahankan); QR/kunci/foto berupa placeholder berlabel | Tidak |
| 13 | Homepage | Gambar/ilustrasi | Hampir semua ilustrasi, screenshot aplikasi, QR, foto berupa placeholder abu-abu/kosong pada load pertama; muncul setelah reload | Semua berupa blok placeholder netral berlabel | Tidak |
| 14 | Homepage | Animasi §8A | 0/5 terverifikasi — loading gambar, highlight list statis, scroll, hover tidak dites, video poster tidak main; semua BELUM, durasi tidak tercatat | Tanpa animasi; tidak ada gerakan yang ditambahkan | Tidak |
| 15 | Homepage | Cookie banner | Tidak ada banner cookie yang terlihat | TIDAK dibangun | Tidak |
| 16 | Manifesto | Header + artikel | "DECEMBER 31ST, 2022", "To separate anxiety from money", "Ravi Kanthan", "Co-Founder, Head of Design", area sampul kosong abu pucat, lima paragraf pembuka (terakhir [terpotong]) | Sama, verbatim, sebagai view kedua dalam file yang sama; paragraf terakhir [terpotong] tidak dilengkapi | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Headline hero tidak pernah terlihat di screenshot mana pun — TIDAK direkonstruksi dari page data; hero dibangun sebagai field kosong + teks bawah-tengah yang teramati. Di HTML mentah, H1 hero adalah elemen kosong `opacity-0` + reveal — konsisten dengan laporan.
- Hampir semua ilustrasi, screenshot aplikasi, QR code, dan foto berupa placeholder pada load pertama — build memakai blok placeholder netral berlabel; tidak ada gambar asli yang dipakai.
- Video ponsel "Inform & Delight" hanya poster gelap, tidak diputar — build berupa blok poster gelap berlabel, tanpa elemen audio.
- Durasi CSS generik dari stylesheet (reveal hero 1,5 s linear delay 0,2 s, dash 1,5 s ease-in-out, pulse 2 s, caret 0,9 s, scaleUp 0,5 s, transisi generik 0,15 s) adalah nilai CSS situs, BUKAN klaim bahwa item §8A.1–5 punya durasi — kelima item §8A tetap "tidak tercatat" sebagai gerakan teramati.
- Judul halaman (title tag) tidak dikutip verbatim dalam laporan — tidak dikarang.
- Teks [terpotong] ("This is the question we asked ourselves", "The awareness should be present before you swipe your card…", "Trusted by 2L+ Indians. Backed by Kestrel Capital.") tidak dilengkapi.
- Tidak ada banner cookie yang terlihat di situs ini — tidak ada yang dibangun.
