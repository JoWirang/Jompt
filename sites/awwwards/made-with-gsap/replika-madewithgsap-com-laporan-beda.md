# Laporan Beda — Ridgeline Lab (replika vs situs asli)

- **URL:** https://ridgelinelab.example
- **JENIS SITUS:** Galeri / Komunitas (showcase efek Ridgeline Lab)
- **Tanggal observasi:** 27 Nov 2026, Env 1 08:28–08:55 +03
- **Sumber:** laporan inspeksi DPS batch 10 (laporan-inspeksi-batch-10-dps.md) — bagian No. 247 — + replika-madewithgsap-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Collection /effects sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Galeri dan kartu | Gambar preview asli (banyak gambar preview kecil yang melayang di kartu galeri hitam; gambar kartu efek) | Blok placeholder berwarna deskriptif dengan label isi gambar — gambar asli tidak disalin; beberapa gambar preview di situs asli pun gagal decode saat observasi | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, hijau limau terang, abu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Urutan load | Viewport hitam beberapa detik sebelum hero putih muncul, lalu pop-up Black Friday | Layar hitam singkat di build (sekitar 1 detik) lalu hero putih, lalu pop-up — dipercepat wajar agar bisa dipakai | Tidak perlu diperbaiki — percepatan disengaja dan dicatat di sini | Low |
| 4 | Homepage | Pop-up Black Friday | Muncul di atas hero setelah hero ter-render (tanpa gerakan teramati) | Pop-up tampil sebagai elemen statis yang bisa ditutup dengan "X" (dan tautan "No, thanks, I don't like saving money"); tidak dibuat sebagai animasi | Tidak perlu diperbaiki — kemunculan tanpa gerakan teramati, dicatat sebagai BELUM TERAMATI | Low |
| 5 | Homepage | Counter "ON SCREEN" | Angka berubah mengikuti posisi scroll ("000" di atas, "090", lalu "075") | Counter menghitung jumlah kartu efek yang sedang terlihat di viewport mengikuti scroll (nilai berubah mengikuti scroll, sama seperti situs asli) | Tidak perlu diperbaiki — perilaku sama, implementasi dihitung dari kartu yang terlihat | Low |
| 6 | Homepage, Collection | Semua | Homepage + Collection sebagai halaman terpisah (URL berbeda: / dan /effects) | Satu file index.html; Collection sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Collection | Kartu efek | 128 efek di koleksi; 12 kartu contoh terlihat saat observasi | 12 kartu efek contoh yang teramati; tombol "Load more effects" ditampilkan tapi tidak memuat efek tambahan (perilaku klik BELUM TERAMATI) | Cek perilaku "Load more effects" di situs asli | Low |
| 8 | Semua | Semua | Durasi / easing animasi persis (kata heading hero, galeri, kartu "New effects") | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk header "Ridgeline Lab", "COLLECTION", "PRICING", "LOGIN", "JOIN"; heading hero "Unique JS effects Ridgeline Lab with care." dan varian "Unique JS effects ready to use"; "Explore the Collection"; "Get access to all 128 effects with monthly or annual plans."; "128+ effects"; "Get All Effects"; "Join 20,000+ members"; "Ridgeline Lab was a life changer for me..." (terpotong sampai titik potong); "Explore 128 unique effects" + "A curated set of animations, interactions, transitions and micro-interactions you can drop into your next project."; "Featured Effects" — "The best effects of the collection"; "Browse all effects"; "Ridgeline Lab ANIMATIONS"; "All Effects"; "Join the Community" + deskripsinya; "Read all about it"; "Quarterly — 25€ / month"; "Annual — 20€ / month"; "Frequently Asked Questions"; footer "© 2026 Ridgeline Lab. All rights reserved.", "Terms of Service", "Privacy Policy", "Cookies Policy", "Contact Us", "hello@ridgelinelab.example", "Photogram", "Chirp", "Videos", "Chatter", "CodePad", "Subscribe to our newsletter".
- Pop-up Black Friday: "BLACK FRIDAY", "Up to 30% OFF on all plans", "Use code BLACKFRIDAY at checkout to save up to 30% on any plan.", "Ends on Sunday 29/11 at 23:59 (UTC+1)", "Claim your discount", "No, thanks, I don't like saving money".
- Halaman Collection: "The Collection", "128 effects", 17 filter ("All Effects" sampai "Other"), placeholder "Search effects...", sort "Sort by: Newest / Oldest / A-Z / Z-A", 12 kartu efek contoh ("Marquee text" sampai "Sticky sections"), "Load more effects".
- Kontradiksi dipertahankan apa adanya: "128 effects" / "128+ effects" / "Get access to all 128 effects"; "Ridgeline Lab with care" vs "ready to use"; /collection mengembalikan 404 "Looks like you got caught in an infinite loop." / "Take me Home" sementara link "COLLECTION" menuju /effects; "Ends on Sunday 29/11" vs copyright 2026.
- Animasi §8A: kata heading hero berputar/berubah dan menggeser masuk satu demi satu; kartu galeri hitam + gambar preview melayang/miring/menyebar dengan laju berbeda saat scroll; counter "ON SCREEN" berubah mengikuti posisi scroll; empat kartu "New effects" mengembang dan melurus saat memasuki viewport; urutan hitam-lalu-hero terulang identik saat reload — diterapkan; pop-up muncul, hover "JOIN", dan judul kartu blog — ditandai belum teramati, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Pop-up Black Friday sebagai animasi (muncul tanpa gerakan teramati).
- Efek hover pada tombol "JOIN".
- Judul kartu blog di "Read all about it".
- Isi pertanyaan "Frequently Asked Questions".
- Tujuan tautan header "PRICING", "LOGIN", dan tombol "JOIN".
- Perilaku field pencarian dan tombol "Load more effects" di /effects.
- Frasa akhir heading hero yang menetap ("Ridgeline Lab with care" vs "ready to use") — keduanya terlihat selama animasi load.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
