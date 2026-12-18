# Laporan Beda — ALT STUDIOS (gabungan No. 349)

Perbandingan antara situs asli (laporan inspeksi batch 30 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Halaman putih; area utama awalnya putih kosong | Halaman putih; area utama diawali ruang kosong setinggi satu viewport sebelum daftar | Tidak |
| 2 | Homepage | Footer tetap | Bar footer tetap di bawah: "ALT STUDIOS" hitam tebal kiri; tengah "Work, Information, Index" (tautan bergaris bawah dipisah koma); kanan "Instagram, Subscribe" | Sama, verbatim, bar tetap di bawah | Tidak |
| 3 | Homepage | Daftar manifesto | 16 pasang Less/More, dua kolom per baris ("Less…" kiri, "More…" kanan), sans-serif hitam besar, seluruh daftar terulang dua kali di halaman | Sama, verbatim, 16 pasang ×2; kolom kiri "Less" + kata, kolom kanan "More" + kata | Tidak |
| 4 | Homepage | Scroll | Scroll ke bawah mengungkap daftar bergerak naik melewati viewport — scroll vertikal biasa, tanpa easing terukur; setelah 5 detik diam di atas, halaman masih kosong (tidak ada auto-scroll/loop) | Scroll vertikal biasa; daftar muncul setelah ruang kosong awal; tidak ada auto-scroll atau loop | Tidak |
| 5 | Homepage | Load | Kedua halaman pertama tampil sebagai layar putih kosong; konten baru terlihat setelah scroll; tidak ada fade-in/slide-in tertangkap | Halaman tampil putih kosong di atas; konten muncul setelah scroll; tidak ada fade-in saat load | Tidak |
| 6 | Homepage | Hover | Tidak ada efek hover yang terverifikasi | Tidak ada efek hover khusus | Tidak |
| 7 | Work | Latar | Awalnya putih kosong; setelah scroll, latar berubah abu-abu krem hangat pucat dan carousel proyek horizontal muncul | Sama; latar berubah putih → abu-abu krem hangat pucat begitu carousel tercapai | Tidak |
| 8 | Work | Counter | Kiri atas: "1 / 10" (item pertama) | Kiri atas: counter "1 / 10" yang berubah 1–10 mengikuti posisi scroll carousel | Tidak |
| 9 | Work | Carousel | Scroll vertikal menggerakkan carousel proyek horizontal — proyek bergeser ke kiri | Scroll vertikal menggeser strip proyek horizontal mengikuti posisi scroll; proyek pertama "Ebrington Gardens" tampil penuh, "Schoolhouse Lane" sebagian terlihat di tepi kanan | Tidak |
| 10 | Work | Proyek | 10 proyek verbatim: "Ebrington Gardens", "Schoolhouse Lane", "A Deadgood Workspace", "Hospitality Pavilion", "Rambler’s Retreat", "Torre Rinalda", "Moseley Passage", "Ravensworth Nurseries", "Public Re-convenience", "Glen Aray TRS"; proyek pertama foto hitam-putih model arsitektur putih (balkon dengan pagar tipis) | 10 judul proyek verbatim; foto diganti placeholder abu-abu netral tanpa gambar eksternal | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 11 | Work | Navigasi | Tengah atas "Work, Information, Index" dengan "Work" bergaris bawah (aktif); kiri bawah "ALT STUDIOS" tebal; kanan bawah "Instagram, Subscribe" | Sama; "Work" bergaris bawah di tampilan Work | Tidak |
| 12 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto proyek asli (model arsitektur, dsb.): build memakai placeholder abu-abu netral tanpa aset eksternal.
- Durasi carousel Work: tidak ada nilai CSS yang jelas miliknya (transisi .5s generik) — durasi tetap "tidak tercatat"; carousel di build digerakkan mengikuti posisi scroll tanpa klaim durasi.
- Keyframes marquee ada di CSS tapi mati (tanpa pemakaian `animation:`) — bukan animasi aktif, tidak direplika.
- Halaman "Information" dan "Index" tidak dibuka saat observasi — tautannya di build tidak berfungsi (data-dead).
