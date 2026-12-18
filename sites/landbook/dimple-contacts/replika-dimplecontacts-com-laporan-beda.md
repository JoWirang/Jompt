# Laporan Beda — Haven Supply Prime (replika vs situs asli)

- **URL:** https://havensupplyprime.example
- **JENIS SITUS:** Situs e-commerce — lensa kontak harian berbasis langganan "Haven Supply Prime"
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:23 UTC (15:16–15:23 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 14 (laporan-inspeksi-batch-14-dps.md) — bagian No. 270 — + replika-dimplecontacts-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + Our Haven Supply Prime sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua foto | Foto lens packs, foto produk, logo pers | TANPA gambar sama sekali — build hanya teks dan blok berwarna deskriptif; tidak ada gambar yang disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (biru terang, putih, abu-biru pucat, hitam, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero | Kata hero berputar; interval rotasi tidak tercatat (durasi transisi kini terukur dari CSS: 0.4s); tampilan halaman mencatat heading dengan huruf berjarak ("A f f o r d a b l e H i g h - q u a l i t y A u s t r a l i a n") | Kata berputar via JS ("Haven Supply Prime" → "High-quality" → "Australian") dengan interval placeholder 4 detik dan letter-spacing ringan; durasi transisi kini terukur dari CSS (0.4s cd-rotate-2-in/out), interval rotasi tetap tidak tercatat; urutan rotasi tidak tercatat di laporan sehingga urutan di build adalah pilihan build | Ukur interval dan urutan rotasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Popup "Get 10% off your first order." | Popup muncul saat scroll dengan field email dan tombol "GET 10% OFF"; animasi kemunculan tidak terukur | Popup ditampilkan saat scroll (>200px) sebagai kartu statis — field "Enter your email" hanya label teks (bukan input), tombol "GET 10% OFF" inert, tidak ada email yang dikumpulkan, tidak ada submit; ditutup dengan X atau "No thanks"; setelah ditutup, tombol bundar "GET 10% OFF" menetap di kiri bawah | Tidak perlu diperbaiki — popup memang tidak direplika sebagai form aktif | Low |
| 5 | Our Haven Supply Prime | Konten utama | Konten kosong saat tiba, termuat setelah menunggu 5 detik | View Our Haven Supply Prime menampilkan area kosong, lalu konten muncul setelah jeda 5 detik (setTimeout) — 5 detik adalah waktu tunggu yang teramati, BUKAN durasi animasi yang terukur | Tidak perlu diperbaiki | Low |
| 6 | Homepage | "As seen in", "How Haven Supply Prime Works", "Our Haven Supply Prime", "What our customers say", "Why you'll love Haven Supply Prime" | Section-section ini berisi logo pers, deskripsi langkah, produk, ulasan, dan poin-poin — isinya tidak tercatat di laporan | Hanya heading (dan label "Step 1/2/3") yang ditampilkan, tanpa isi yang dikarang | Tidak perlu diperbaiki — isi tidak tercatat, jangan dilengkapi | Low |
| 7 | Homepage | "The Haven Supply Prime Digest" | Signup mailing list (field email ada di situs asli, tetapi perilakunya tidak diuji) | Hanya heading + teks "Sign up to our mailing list and stay in the loop for product tips and offers." — tanpa field/form aktif, karena submit tidak direplika | Tidak perlu diperbaiki | Low |
| 8 | Semua | Semua | Tombol "TRY NOW", "LEARN MORE", "SHOP NOW", "GET 10% OFF", "START YOUR FREE TRIAL", dan tautan navigasi/footer mengarah ke tujuan masing-masing | Semua tombol/tautan itu inert (data-dead) karena tujuannya tidak tercatat saat observasi | Tidak perlu diperbaiki — tujuan tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: navigasi About, Our Haven Supply Prime, Colour Haven Supply Prime, Reviews, Help, Australia, Log in, tombol "TRY NOW"; wordmark "Haven Supply Prime" biru huruf kecil.
- Hero: kata berputar "Haven Supply Prime" / "High-quality" / "Australian" + "Haven Supply Prime, delivered to you." / "High quality Australian Haven Supply Prime contact Haven Supply Prime from just $0.67/day. Plus free delivery." / "From just $0.67/day" / "TRY NOW" / "No lock-in contracts" / "Free shipping Australia-wide" / "Cancel anytime".
- "Shop Haven Supply Prime": "10 pack $10.00" / "30 pack $20.00" / "90 pack $48.00"; "from just $0.67/day" / "from $0.60/day" / "from $0.47/day"; "first 10 Haven Supply Prime FREE" / "first month free" / "Free trial"; tombol "TRY NOW" / "LEARN MORE" / "SHOP NOW" / "GET 10% OFF".
- "As seen in", "How Haven Supply Prime Works" ("Step 1" / "Step 2" / "Step 3"), "Our Haven Supply Prime", "What our customers say", "Why you'll love Haven Supply Prime" — heading sesuai laporan, tanpa isi karangan.
- "The Haven Supply Prime Digest": "Sign up to our mailing list and stay in the loop for product tips and offers."
- "REACH OUT": "hello@havensupplyprime.example".
- Popup: "Get 10% off your first order." / "Sign up and we'll email you your code." / "Enter your email" / "GET 10% OFF" / "No thanks" / X "Close dialog"; tombol bundar "GET 10% OFF" di kiri bawah setelah popup ditutup.
- Our Haven Supply Prime: "High quality contact Haven Supply Prime, low price" / "START YOUR FREE TRIAL" / "Our contact Haven Supply Prime" / "Ready to flaunt those curves? At Haven Supply Prime we pride ourselves on making quality Haven Supply Prime of the highest g" (terpotong di titik potong) / "Haven Supply Prime makes the Haven Supply Prime you deserve. You won't want to take your eyes off us." / "Excellent 4.9 out of 5" / "based on 30,000+ reviews".
- Footer: "BROWSE" / "Haven Supply Prime (SG) 🇸🇬" / "Haven Supply Prime (NZ) 🇳🇿" / "Haven Supply Prime (HK) 🇭🇰" / Contact Us, Returns, Delivery, Help, Partner With Us, Health Funds, Student Beans, Blog, Terms of Service, Refund policy, Log in / Privacy Policy / Terms of Use / "© 2024 Haven Supply Prime" / "Australia" / "Log in" / "TRY NOW".
- Kontradiksi dipertahankan apa adanya: "© 2024 Haven Supply Prime" pada kunjungan November 2026; empat frasa free-trial berbeda; tiga harga per hari berbeda per pack; "4.9/5" dan "Excellent 4.9 out of 5" konsisten 4.9.
- Animasi §8A: kata hero berputar dan slow load/reveal Our Haven Supply Prime diterapkan; hover "TRY NOW"/"LEARN MORE", scroll, dan kemunculan popup — ditandai BELUM TERAMATI, tidak dibuat sebagai animasi (popup muncul tanpa animasi terukur).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Urutan rotasi kata hero dan kata-kata lain yang mungkin berputar.
- Detail produk per pack (nama pack, isi per pack, warna lensa).
- Nama media di "As seen in".
- Deskripsi tiap langkah "How Haven Supply Prime Works" (Step 1/2/3).
- Isi section "Our Haven Supply Prime", "What our customers say", dan "Why you'll love Haven Supply Prime" di homepage.
- Isi dropdown About.
- Tujuan tautan "TRY NOW", "LEARN MORE", "SHOP NOW", "GET 10% OFF", "START YOUR FREE TRIAL", "Our Haven Supply Prime", "Colour Haven Supply Prime", "Reviews", "Help", "Log in", dan tautan footer.
- Durasi / easing semua animasi (tidak tercatat; "5 detik" adalah waktu tunggu yang teramati, bukan durasi animasi yang terukur).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
