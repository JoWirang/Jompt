# Laporan Beda — Currents Media House

- **URL:** https://currentsmediahouse.example (tidak ada redirect)
- **JENIS SITUS:** Landing proyek musik eksperimental — satu layar
- **Tanggal observasi:** Kamis 26 Nov 2026 (Env 1 diblokir 17:08–17:30 Makkah; Env 2 terbuka normal 17:30–17:31 Makkah, load 2×, browser cloud Environment 2)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Perbedaan yang diketahui (replikasi vs situs asli)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Grafik perspektif titik | Titik halus + garis lengkung hitam tebal mengarah ke satu titik dekat tengah horizon, lebih padat/gelap ke bawah, mencapai tepi bawah viewport | Grafik SVG sederhana yang digambar JS (garis lengkung + titik berbaris); posisi persis tiap titik/garis adalah perkiraan implementasi | Tidak bisa diperbaiki tanpa data posisi persis dari situs asli | Low |
| 2 | Homepage | Portrait komposer | Portrait wajah bergaya kecil berwarna merah terang di samping tiap nama | Kotak merah kecil berlabel "portrait" (placeholder berlabel, bukan gambar) | Tidak bisa diperbaiki — gambar asli tidak dipakai ulang | Low |
| 3 | Homepage | Logo lingkaran | Logo lingkaran kecil hitam-putih dengan tiga bentuk tegak | SVG lingkaran + tiga batang tegak (perkiraan bentuk) | Tidak bisa diperbaiki tanpa aset logo asli | Low |
| 4 | Releases | Cover rilisan | Gambar cover kecil persegi berbintik oranye-cokelat | Kotak persegi berbintik berlabel "cover" (placeholder berlabel, bukan gambar) | Tidak bisa diperbaiki — gambar asli tidak dipakai ulang | Low |
| 5 | Semua | Link "about" | Link "about" ada di nav; halaman about tidak dibuka saat observasi | Link dibuat data-dead | Perlu observasi halaman about di situs asli | Medium |
| 6 | Semua | Link nama komposer + link rilisan | Link ada; tujuannya tidak teramati | Link dibuat data-dead | Perlu observasi tujuan link di situs asli | Low |

## Catatan

- **Blokir Env 1 bukan status situs:** di Environment 1 situs diblokir total ("Your request was blocked.", apex + www, 3× percobaan spesialis + 1 retry). Di Environment 2 situs TERBUKA normal pada percobaan pertama dan lagi saat reload. Semua konten di replika ini berasal dari observasi Env 2; blokir Env 1 dicatat di spek §12.
- **Tidak ada animasi yang terverifikasi:** §8A 0 Terverifikasi / 12 BELUM TERAMATI. Tidak ada yang bergerak saat load, reload, scroll, atau hover di atas grafik titik.
- **Homepage tidak bisa di-scroll** (satu layar); view releases juga tidak bisa di-scroll. Build memakai tinggi 100vh dengan overflow tersembunyi untuk meniru ini.
- **Tidak ada teks yang terpotong** di kedua tampilan; semua teks yang terlihat dikutip lengkap di spesifikasi.
- **Tidak ada footer, harga, tanggal, form, login, atau banner cookie** di situs ini — semuanya sengaja tidak dibuat.
- Warna hanya dideskripsikan dengan kata-kata; tidak ada kode hex yang dipakai di file mana pun. Nama font tidak dicatat di mana pun.
