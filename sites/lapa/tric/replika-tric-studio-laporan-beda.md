# Laporan Beda — Iris Lindholm 85 (gabungan No. 412)

Perbandingan antara situs asli (laporan inspeksi batch 43 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load pertama | Layar hitam beberapa detik, lalu intro canvas layar penuh, lalu grid putih setelah scrolling | Layar hitam = latar intro; intro canvas ditampilkan di load pertama; grid muncul setelah scroll melewati intro | Tidak |
| 2 | Homepage | Load kedua (reload) | Tidak ada layar hitam dan tidak ada intro; langsung ke grid pada posisi scroll sebelumnya | Intro dilewati saat reload dalam sesi yang sama (diingat selama sesi berjalan); langsung ke grid | Tidak |
| 3 | Homepage | Intro canvas | Spread majalah, zoom ke halaman bergambar, medan kata "PROCESS / PERSPECTIVE / PERFORMANCE" berputar di sekitar titik tengah | Spread dua halaman ("NO LIMITS", "Mikey Ojeda", "Bleach Design Werks", "Iris Lindholm 85", "CURATED BY BEFO[terpotong]") + zoom digerakkan scroll + kata-kata berputar di sekitar titik tengah (12 detik per putaran sebagai stand-in simulasi — nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 4 | Homepage | Header | "Iris Lindholm 85 is a creative studio exploring the intersection of brand and culture.", "Studio", "Contact", "Store", "Instagram" | Sama, verbatim | Tidak |
| 5 | Homepage | Hover nav | "Instagram" menunjukkan latar pill abu-abu muda; tiga lainnya tanpa perubahan jelas | Sama: hover "Instagram" memberi pill abu-abu muda; "Studio", "Contact", "Store" tanpa perubahan | Tidak |
| 6 | Homepage | Grid proyek | Grid dua kolom, foto + judul sebagai tautan; gambar muncul / fade saat masuk viewport | Grid dua kolom; 55 judul verbatim sesuai urutan laporan; tiap proyek berupa blok placeholder netral + judul tautan; fade-in 600ms saat scroll sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 7 | Homepage | Filter bar | Bar menempel di bawah: "All" (aktif, pill abu-abu muda), "Creative Direction", "Campaign", "Digital", "Publication", "Packaging" | Sama, verbatim; "All" aktif; klik filter hanya mengubah pill aktif — TIDAK menyaring grid (kategori tiap proyek tidak terbaca) | Tidak — lihat "Yang tidak bisa direplika" |
| 8 | Homepage | Footer | TIDAK ada footer yang terlihat; halaman berakhir dengan proyek terakhir dan ruang putih | TIDAK ada footer di build; ruang putih setelah proyek terakhir | Tidak |
| 9 | Homepage | Teks gambar majalah | "News Highlights", "View All", "Altina", "Altina Drinks", "ADD TO CART" — isi gambar website yang difoto, bukan kontrol live | TIDAK dibangun sebagai kontrol (hanya §12) | Tidak |
| 10 | Studio | Pernyataan | "Iris Lindholm 85 is a creative studio exploring the intersection of brand and culture. We take a considered approach to visual identity and storytelling, working across brand, content, retail and digital." + "We believe great design should be a celebration, not a conversation…" (tiga pilar: process, perspective and performance) | Sama, verbatim | Tidak |
| 11 | Studio | Foto | Dua foto (seseorang di ruangan pucat; sekelompok orang di studio) | Dua blok placeholder netral dengan keterangan foto tersebut; foto dan teks memudar masuk saat scroll | Tidak |
| 12 | Studio | CAPABILITIES / CLIENTS | "CAPABILITIES": Strategy, Art Direction, Campaign, Creative Direction, Naming, Print, Digital, Packaging, Editorial; "CLIENTS": 40 nama | Sama, verbatim (40 nama klien) | Tidak |
| 13 | Animasi | Scroll zoom canvas | Zoom canvas digerakkan scroll pada load pertama | Zoom spread digerakkan posisi scroll (tanpa durasi waktu) | Tidak |
| 14 | Animasi | Grid fade-in | Gambar proyek muncul / fade saat masuk viewport | Fade-in 600ms sebagai stand-in simulasi; §8A #3 tetap "tidak tercatat" | Tidak — lihat "Yang tidak bisa direplika" |

## Yang tidak bisa direplika (dan kenapa)

- **Inspeksi terminal DIBLOKIR (HTTP 000, empty reply dari server, curl 52)** — tidak ada file CSS, tidak ada nilai durasi/easing/font/warna yang terukur. Semua durasi §8A tetap "tidak tercatat"; semua durasi animasi di build adalah stand-in simulasi yang diungkap di §11 spesifikasi dan di sini.
- **KONTRADIKSI JUMLAH PROYEK — dicatat dua arah, tidak direkonsiliasi:** laporan menyatakan jumlah proyek = 60 ("the category label for every one of the 60 projects was not legibly visible"), TETAPI daftar judul yang tercantum dalam laporan hanya berisi 55 judul (dihitung dari daftar §5 spesifikasi). Build memuat 55 proyek yang judulnya tercantum, verbatim; 5 judul sisanya tidak ada dalam laporan dan TIDAK dikarang.
- Kata-kata berputar "PROCESS / PERSPECTIVE / PERFORMANCE": 12 detik per putaran sebagai stand-in simulasi — nilai asli tidak tercatat (terminal diblokir).
- Grid fade-in: 600ms sebagai stand-in simulasi — nilai asli tidak tercatat (terminal diblokir).
- Foto proyek asli tidak bisa dipakai di file mandiri — build memakai blok placeholder netral berlabel judul proyek; sebagian gambar grid dilaporkan gagal dimuat pada satu lintasan scroll di observasi, lalu dimuat kemudian — build selalu menampilkan placeholder.
- Filter bar tidak menyaring grid: kategori tiap proyek tidak terbaca semua, jadi penyaringan tidak bisa dibangun dengan jujur; tombol filter hanya mengubah pill aktif.
- Kategori tidak dipasangkan ke proyek mana pun — hanya kelima label kategori yang terlihat yang dicatat di §12.
- Teks di dalam gambar halaman majalah ("News Highlights", "View All", "Altina", "Altina Drinks", "ADD TO CART") adalah isi gambar, bukan kontrol live — tidak dibangun.
- "CURATED BY BEFO[terpotong]" — teks terpotong di intro canvas, tidak dilengkapi.
- Tidak ada footer di build — tidak ada yang terlihat di situs asli.
- Foto halaman Studio hanya dideskripsikan (seseorang di ruangan pucat; sekelompok orang di studio) — build memakai blok placeholder netral dengan keterangan tersebut.
- Ejaan "Pan After" dan "The Surry" dalam daftar klien dicatat seperti yang terbaca dari halaman.
