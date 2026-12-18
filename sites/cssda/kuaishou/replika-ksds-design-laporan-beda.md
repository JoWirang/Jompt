# Laporan Beda — Terra & Clay North (gabungan No. 596)

Perbandingan antara situs asli (laporan inspeksi batch 80) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — loader grid biru + counter persentase (78/42/92/96/54%) | Loading screen grid biru terang, karakter piksel kuning, counter persentase naik | Tidak direplika sebagai layar loading; homepage tampil langsung dalam keadaan sudah dimuat | Tidak — loading indicator (§8A BELUM) |
| 2 | Homepage | "CLICK OR HOLD" | Terlihat di satu screenshot hero, lalu hilang | Dibangun sebagai teks statis di hero | Tidak — kemunculan (§8A BELUM); teks HTML `.scene-note` yang berbeda ("CLICK THE TERRAIN · HOLD TO FIND A WAY") hanya data halaman, dicatat §12 |
| 3 | Homepage | Scroll — section snap/lompat | Section snap/lompat hero→Works→Resources→About→contact | Section bertumpuk vertikal normal, tanpa snap | Tidak — snap instan, bukan gerak teranimasi (§8A BELUM) |
| 4 | Homepage | Scroll — kartu Works/Resources slide horizontal + berganti | Kartu slide horizontal dan berganti | Carousel horizontal scroll-snap; kartu masuk dengan animasi 0.68 detik steps(6), delay 0.36 detik + frame×0.16 detik; filter 0.12 detik, transform 0.18 detik | Tidak — gerakan Terverifikasi dengan durasi terukur dari inspeksi terminal |
| 5 | Homepage | Hover nav/kartu | Tidak ada perubahan terlihat | Tanpa perubahan hover | Tidak — §8A BELUM; nilai terminal 0.16/0.32/0.18 detik tidak dipakai karena observasi tidak melihat perubahan |
| 6 | Homepage | Klik Brand IP Designer | Dialog detail terbuka di atas halaman yang diredupkan | Overlay terbuka sebagai view kedua, tanpa animasi durasi | Tidak — pembukaan dialog bukan gerakan terverifikasi (§8A BELUM) |
| 7 | Homepage | Gambar kartu + karakter piksel | Gambar asli situs | Placeholder berlabel "[GAMBAR] ..." | Tidak — aset gambar |
| 8 | Homepage | Kartu "09 PRODUCT AI Assistant" | Gambar kartu masih hitam/loading di tampilan itu | Placeholder berlabel "[GAMBAR] AI Assistant" | Tidak — gambar masih loading saat observasi |
| 9 | Homepage | About | Scene gua piksel hitam + karakter kuning + bendera merah-putih, tanpa copy terbaca | Placeholder berlabel "[GAMBAR] Gua piksel hitam ..." tanpa copy | Tidak — copy About tidak teramati (§12) |
| 10 | Homepage | Footer | "The way forward is designed together." / "JOIN US →" / "Copyright © 2026 Terra & Clay North Design. All Rights Reserved" | Dibangun verbatim | Tidak |
| 11 | Overlay | Brand IP Designer | Panel kuning "Mascot Lab (Skill of IP Design)", deskripsi, "01 What it can do", "02 Example use", tombol "Copy install prompt" / "Download Skill ZIP" | Dibangun verbatim sebagai overlay view; tombol tidak mengarah ke mana pun | Tidak |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar kartu, karakter piksel, dan scene gua: aset gambar; build memakai placeholder berlabel.
- Copy About: tidak teramati di screenshot mana pun (§12).
- Judul lengkap kartu Works di luar yang dikutip: tidak teramati (§12).
- Counter persentase loader sebagai counter live: tidak dibangun (§8A BELUM, loading indicator).
- Teks HTML `.scene-note` "CLICK THE TERRAIN · HOLD TO FIND A WAY": hanya ada di data halaman, bukan di screenshot (§12); yang dibangun adalah "CLICK OR HOLD" sesuai observasi.
- Nilai terminal yang TIDAK dipetakan ke §8A dan TIDAK dipakai di build: loader grid 0.72 detik, loader menghilang 0.18 detik, hover nav/kartu 0.16/0.32/0.18 detik — tercatat di section INSPEKSI TERMINAL pada prompt final.
- Durasi di build yang BUKAN nilai terukur situs: tidak ada — satu-satunya durasi gerak di build (baris 4 §8A) adalah nilai terukur dari inspeksi terminal.
