# Laporan Beda — Note & Type Systems (gabungan No. 392)

Perbandingan antara situs asli (laporan inspeksi batch 39 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi | Bar putih tipis mengambang, logo "A" berlingkar, "Home, Work, About, Contact" | Sama, verbatim; nav mengambang; semua tautan data-dead | Tidak |
| 2 | Homepage | Hero | "Note & Type Systems is an independent design studio shaping contemporary brands." — kata-kata fade dari abu-abu pucat ke hitam, baris per baris, selesai dalam 5 detik setelah reload | Sama, verbatim; kata-kata fade abu-abu pucat → hitam per kata saat load, opacity 700ms / transform 750ms, cubic-bezier(.16,1,.3,1), delay per kata | Tidak |
| 3 | Homepage | Showreel | Gambar showreel selebar penuh; video tampil sebagai still ("Unable to play media.") | Kotak placeholder netral selebar penuh, tanpa video/audio | Tidak — video tidak bisa diputar di observasi; gambar asli tidak bisa dipakai di file mandiri |
| 4 | Homepage | Featured Work | 14 studi kasus, masing-masing berlabel "Case Study", teks verbatim (§6 spesifikasi) | Sama, verbatim; gambar sebagai kotak placeholder netral + teks tercatat | Tidak |
| 5 | Homepage | Klien | "Selected Clients" + 20 nama verbatim | Sama, verbatim | Tidak |
| 6 | Homepage | Pernyataan | "We help brands navigate change, lead their industries, and shape what's next." | Sama, verbatim | Tidak |
| 7 | Homepage | Services | 5 baris bernomor (01 Strategy, 02 Identity, 03 Motion, 04 Interactive, 05 Social) + sub-item verbatim | Sama, verbatim | Tidak |
| 8 | Homepage | About | "Note & Type Systems is an independent design studio based in Amsterdam and Berlin. We create identities, digital products and campaigns that give brands clarity, energy, and momentum."; "50+" / "Team Members"; "12" / "Countries" | Sama, verbatim | Tidak |
| 9 | Homepage | News | Baris kartu horizontal; scroll vertikal menggeser kartu ke samping (baris bergeser ke kiri saat scroll ke bawah) — scroll-linked, terverifikasi | Sama, verbatim (judul + label kartu); baris bergeser ke kiri mengikuti posisi scroll (scroll-linked, tanpa durasi waktu) — BUKAN marquee otomatis | Tidak |
| 10 | Homepage | Banner 27b | Banner merah "27b" huruf putih; "Discover27b, our studio creating design solutions for brands driving the new wave in entertainment, [cut off]" | Sama, verbatim; banner merah dengan "27b" | Tidak |
| 11 | Homepage | Footer | "Note & Type Systems is a design studio based in Amsterdam and Berlin. We build brands and digital experiences for the world's most ambitious companies."; "Email hello@notetypesystems.example"; "X"; "Instagram"; "LinkedIn"; "Google Maps"; "AMS Office"; "KNSM-Laan 125"; "1019 LB Amsterdam"; "BER Office"; "Kurfürstenstraße 143"; "10785 Berlin"; "Discover 27b" | Sama, verbatim | Tidak |
| 12 | Homepage | Hover nav | Hover "Work", "About", "Contact": tidak ada perubahan terlihat | Tidak ada efek hover di build (statis) | Tidak |
| 13 | Homepage | Video | Semua video "Unable to play media." — tampil sebagai still, tanpa gerakan | Tanpa elemen video/audio di build | Tidak |
| 14 | Work | Halaman kedua | Pernyataan hero yang sama + "We work where strategy ⑤ clarifies, identity ⑥ resonates, motion ⑧ captivates, and interactive ⑫ connects."; fade hero yang sama; 14 studi kasus dalam urutan halaman Work; footer yang sama | Dibangun sebagai section kedua di build, verbatim, termasuk angka lingkaran ⑤⑥⑧⑫ dan urutan studi kasus halaman Work | Tidak |
| 15 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar showreel dan gambar studi kasus: gambar asli tidak bisa dipakai di file mandiri — build memakai kotak placeholder netral + teks yang tercatat, tanpa gambar/video.
- Video tidak direplika: semua video tampil sebagai still ("Unable to play media.") di observasi — tanpa elemen video/audio di build.
- Durasi §8A #1 (700ms opacity / 750ms transform, cubic-bezier(.16,1,.3,1)) berasal dari kelas CSS `.starting-stagger` yang tidak muncul di HTML statis situs (kemungkinan dipasang JS saat hydration) — dicatat sebagai kandidat kuat di section INSPEKSI TERMINAL, bukan terkonfirmasi penuh; nilai itu dipakai di build untuk fade hero karena itulah pasangan paling kuat dan konsisten dengan "selesai dalam 5 detik".
- Langkah delay per kata 150ms di fade hero build adalah stand-in: nilai `--delay` asli tidak tercatat di HTML statis situs (0 kemunculan), hanya rumusnya `calc(var(--delay,0)*1s)` yang terukur; total fade tetap selesai jauh di bawah 5 detik seperti teramati.
- Marquee 60 detik dari CSS (`.animate-marquee`) TIDAK dipakai di build karena kelasnya tidak ada di homepage situs; baris "News" dibangun scroll-linked sesuai observasi, bukan marquee otomatis.
- Teks frame showreel "Artboard 1 – Showreel" dan "My files" adalah bagian footage showreel, bukan teks situs — tidak dibangun.
- Teks yang terpotong di layar ditandai [cut off] dan tidak dilengkapi.
