# Laporan Beda — Rivulet Ceramics Works (gabungan No. 1004)

Perbandingan antara situs asli (laporan inspeksi batch 161) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Splash gate "Select Your Pod" | Muncul di setiap load dan reload; pilihan tidak diingat; klik "Office Pods" menutup splash | Dibangun sebagai GATE VIEW — klik salah satu pilihan pod masuk ke homepage + §11 | Tidak |
| 2 | Homepage | Video testimoni | Frame berubah: kaki orang berjalan di samping pod → pria duduk berjas dengan caption "i would do all my work in this little pod" | Dibangun dalam STATE AKHIR (frame pria duduk berjas + caption) — video asli tidak ada di build + §11 | Tidak — §8A r1 Terverifikasi, durasi tetap "tidak tercatat" |
| 3 | Homepage | Pill "GO CUSTOMIZE" mouse-follow | Pill berpindah dari bawah viewport ke samping kursor di atas pod tengah | Dibangun mengikuti kursor di atas carousel pod dengan smoothing 500 ms (terukur dari IX2 "Go Customize Move") + §11 | Tidak — §8A r2 Terverifikasi, durasi terisi dari terminal |
| 4 | Homepage | Splash dismissal | Splash hilang dan hero muncul, hanya state sebelum/sesudah tertangkap | Dibangun sebagai pergantian view (gate → homepage) tanpa animasi transisi + §11 | Tidak — §8A r3 BELUM |
| 5 | Homepage | Carousel pod auto-advance | Tidak ada perubahan dalam 4 detik menunggu | Dibangun STATIS (dua kartu pod) + §11 | Tidak — §8A r4 BELUM |
| 6 | Homepage | Parallax hero saat scroll | Panel oranye dan headline bergeser dengan laju berbeda | Dibangun STATIS (tanpa parallax) + §11 | Tidak — §8A r5 BELUM |
| 7 | Homepage | Hover "GO CUSTOMIZE" di CTA akhir | Berubah putih ke oranye, tanpa gerak | Dibangun tanpa efek hover + §11 | Tidak — §8A r6 BELUM |
| 8 | Homepage | Hover pill "Home Pods" di header | Tidak ada perubahan terlihat | Dibangun tanpa efek hover + §11 | Tidak — §8A r7 BELUM |
| 9 | Homepage | Teks fitur memudar masuk saat scroll | "Privacy Glass" tampak pucat lalu solid | Dibangun dalam STATE AKHIR (teks solid); fade-in scroll-driven TIDAK dibangun sebagai animasi + §11 | Tidak — §8A r8 BELUM |
| 10 | Homepage | Kartu "1 Person Pod" | Klik tidak membuka halaman produk; hanya menggulir homepage | Dibangun data-dead (tidak membuka halaman) + §11 | Tidak |
| 11 | Homepage | Tombol "GO CUSTOMIZE" | Klik tertutup overlay saat diklik; tujuannya tidak teramati | Dibangun data-dead (tidak membuka halaman) + §11 | Tidak |
| 12 | Homepage | Outline pod wireframe di atas CTA akhir | Di satu screenshot render kosong tanpa gambar pod di dalamnya | TIDAK dibangun + §11 | Tidak |
| 13 | Homepage | Footer | "Your Pod Is Just a Click Away", "GO CUSTOMIZE", "CONTACT US", tautan pod, "REFUND & RETURN POLICY", "PRIVACY POLICY", "TERMS OF SERVICE", "hello@rivuletceramicsworks.example", "USA & CANADA", "+1 (718) 689-8376", "Made by adelt with ♥" (sebagian terlihat) | Dibangun apa adanya seperti yang tertangkap | Tidak |
| 14 | /privacy-policy | Halaman kedua Privacy Policy | "Privacy policy", "Last updated: 24th April, 2024.", teks pembuka, "Updates to this policy", "What we collect", "Information you provide directly", "Information from cookies", "We automatically collect Usage Data such as:", teks cookie | Dibangun sebagai view kedua di file yang sama (top view); judul tab "Privacy Polici" (terpotong) dicatat di §9 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video testimoni (§8A r1, Terverifikasi): durasi file video tidak terukur — elemen `<video id="akhit_video" loop muted autoplay playsinline>` terkonfirmasi terminal, tetapi durasi file tidak diukur (video tidak di-download); build menampilkan frame akhir statis + §11. TIDAK ADA stand-in durasi; §8A tetap "tidak tercatat".
- Pill mouse-follow (§8A r2, Terverifikasi): smoothing 500 ms terukur dari IX2 "Go Customize Move" (a-12) — dibangun mengikuti kursor dengan smoothing 500 ms + §11; posisi mengikuti kursor lewat variabel mouse, tanpa transisi sendiri di CSS asli.
- Splash gate (§11): muncul tiap load karena pilihan tidak diingat — dibangun sebagai gate view yang dimasuki dengan klik + §11.
- Klik "GO CUSTOMIZE" (§11): tertutup overlay saat diklik di observasi — tujuannya tidak teramati, jadi tombol dibangun data-dead + §11.
- Klik "1 Person Pod" (§11): tidak membuka halaman produk di situs asli — kartu dibangun data-dead + §11.
- Fitur (§8A r8, BELUM): fade-in scroll-driven TIDAK dibangun sebagai animasi — dibangun dalam state akhir + §11; §8A tetap "tidak tercatat".
- Pod selain "1 Person Pod" dan "2 Person Pod" — nama dan deskripsinya TIDAK teramati, tidak dilengkapi (§12).
- Deskripsi fitur "Crafted With Technology", "Smart Ventilation", "Privacy Glass", "Materials" di luar judulnya — TIDAK teramati, tidak dilengkapi (§12).
- Tidak ada banner cookie di situs ini; teks cookie hanya ada di dalam halaman Privacy Policy (§12).
