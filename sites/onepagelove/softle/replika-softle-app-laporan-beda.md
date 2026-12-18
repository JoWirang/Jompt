# Laporan Beda — Folio Essays Prime (gabungan No. 527)

Perbandingan antara situs asli (laporan inspeksi batch 66) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Logo drag-deform | Huruf logo diseret berubah bentuk (deform/stretch) dan bertahan berubah | JS nyata: tiap huruf bisa diseret (pointer drag), bergeser + miring + menyusut mengikuti seretan, dan tetap pada posisi berubahnya setelah dilepas | Tidak — perilaku sama; nilai deformasi pastinya tidak terukur (stand-in) |
| 2 | Homepage | Logo | Wordmark outline gambar tangan "SOF" / "TLE", outline oranye-merah, di dalam bingkai seleksi biru pucat bergagang persegi | Huruf teks "SOF" / "TLE" dengan outline oranye-merah + bingkai biru pucat bergagang persegi (stand-in teks untuk logo gambar) | Tidak — logo asli adalah gambar, tidak tersedia |
| 3 | Homepage | Hover logo | Tidak ada perubahan terlihat (§8A: BELUM TERAMATI) | Logo tidak berubah saat hover | Tidak — konsisten dengan observasi |
| 4 | Homepage | Scroll | Tidak ada animasi scroll; halaman hanya menampilkan teks/form di bawah logo (§8A: BELUM TERAMATI) | Tidak ada animasi scroll di build | Tidak — konsisten dengan observasi |
| 5 | Homepage | Pill | "Folio Essays Prime is coming soon" biru dengan ikon mata kecil | Pill biru "◉ Folio Essays Prime is coming soon" | Tidak |
| 6 | Homepage | Judul + paragraf | "What if design could become more physical?" + 2 paragraf verbatim | Verbatim | Tidak |
| 7 | Homepage | Form | Kolom "Enter your email" + tombol "Join waitlist" | Kolom + tombol dibangun statis; tidak mengirim apa pun | Tidak — email tidak diisi di observasi |
| 8 | Homepage | Follow progress | Teks tautan tidak terlihat sebagai teks di screenshot homepage; teridentifikasi saat diklik (ke x.com) | Teks polos "Follow progress" di bawah form (bukan tautan) | Tidak — dicatat dua arah di spec §11 |
| 9 | Homepage | Harga | Tidak ada harga di mana pun | Tidak ada harga di build | Tidak |
| 10 | Semua | Cookie / pop-up / chat | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |
| 11 | Halaman kedua | Follow progress | Eksternal x.com, menampilkan halaman error browser; tidak diobservasi lebih lanjut | Tidak dibangun; hanya tujuan di spec §9 | Tidak — eksternal, tidak dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Logo asli adalah gambar wordmark outline (digambar JS/SVG); di build diganti huruf teks ber-outline — stand-in yang didisclose di spec §11.
- Deformasi drag: nilai deformasi pastinya tidak terukur dari observasi; simulasi drag di build memakai pergeseran + rotasi + penyusutan mengikuti seretan.
- Halaman kedua "Follow progress": eksternal (x.com, error page di browser observasi) — hanya tujuan, tidak dibangun.
- Tidak ada foto atau gambar lain di situs; tidak ada yang dibangun.
- Tidak ada harga yang teramati; tidak ada harga di build.
