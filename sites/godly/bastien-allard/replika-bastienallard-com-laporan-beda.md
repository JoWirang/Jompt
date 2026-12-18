# Laporan Beda — Maren Lind Co (gabungan No. 381)

Perbandingan antara situs asli (laporan inspeksi batch 37 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Maren Lind Co" kiri, "hello@marenlindco.example" tengah, "Instagram", "LinkedIn", "Savee", "Index" kanan, jam lokal "Montréal 13:09:28" di bawahnya | Sama, verbatim; jam dibangun dengan JS sungguhan yang berdetak tiap 1 detik (zona waktu −5) | Tidak |
| 2 | Homepage | Jam header | Waktu berjalan detik demi detik (13:09:28 → 13:10:07) | Sama — jam JS berdetak 1 detik/tick, interval dari observasi | Tidak |
| 3 | Homepage | Gambar preview | Foto (nuansa kayu, hijau, putih, panel pucat di dalam), terpotong tepi kiri dan bawah, teks "Rock" / "sland Bay" ("Rock Island Bay", terpotong) dan "Bay 12" | Kotak placeholder netral berisi teks "Rock" / "sland Bay" / "Bay 12", terpotong tepi kiri dan bawah seperti aslinya | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 4 | Homepage | Paragraf | Inggris tengah bawah + Prancis kanan bawah, verbatim | Sama, verbatim | Tidak |
| 5 | Homepage | Footer | "Scroll down to see what's next ↓ © 2026 All rights reserved" | Sama, verbatim | Tidak |
| 6 | Homepage | Scroll | Halaman tidak bisa di-scroll (satu layar) | Sama — satu layar penuh, tanpa scroll | Tidak |
| 7 | Homepage | Load | Load pertama layar pink kosong beberapa detik, lalu konten muncul | Konten tampil langsung, tanpa jeda | Tidak — jeda load sekali jalan, bukan gerakan |
| 8 | Homepage | Klik gambar preview | Gambar bergeser ke kiri keluar layar, panah "<" ">" + tombol "X" bundar muncul | Sama; "<" dan ">" data-dead (hanya satu gambar yang teramati) | Tidak |
| 9 | Homepage | Klik "X" viewer | Viewer tertutup, homepage kembali, gambar preview hilang dari layar | Sama — setelah "X", gambar preview hilang | Tidak |
| 10 | Homepage | Klik "Index" | Panel hitam "Selected Works" naik dari bawah, menutupi sebagian besar layar | Sama; durasi naik di build 0,5 detik (nilai simulasi netral — nilai asli "tidak tercatat", lihat bawah); panel ditutup dengan mengklik "Index" lagi (bantuan navigasi build) | Tidak |
| 11 | Panel Index | Entri | "Selected Works", "000 / 012", entri 001–007 lengkap verbatim | Sama, verbatim; hanya 001–007 — 008–012 tidak dibangun karena tidak terjangkau saat observasi | Tidak — entri 008–012 BELUM TERAMATI, tidak dikarang |
| 12 | Panel Index | Entri 003 | Area video menampilkan "0:00" dan spinner "Buffering" | Teks "0:00" ditampilkan; spinner "Buffering" TIDAK direplika | Tidak — spinner adalah indikator loading, bukan animasi konten |
| 13 | Halaman kedua | Proyek | Tautan proyek mengarah ke https://marenlindco.example halaman polos putih "Page not found." | Sama — tampilan "Page not found." dalam file; klik tampilannya kembali ke homepage (bantuan navigasi build, karena halaman asli tanpa menu) | Tidak |
| 14 | Homepage | Hover header | Hover tautan header 2×: tidak ada perubahan terlihat | Tidak ada efek hover di build (statis) | Tidak |
| 15 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto preview asli: diganti kotak placeholder netral berisi teks yang terlihat di dalamnya ("Rock" / "sland Bay" / "Bay 12") — foto asli tidak bisa dipakai di file mandiri.
- Entri Index 008–012: tidak terjangkau meski scroll berulang dan menekan End di dalam panel — tidak dikarang; build hanya menampilkan 001–007, penghitung "000 / 012" tetap verbatim.
- Durasi naik panel Index dan geser gambar preview: nilai asli "tidak tercatat" (durasi overlay hidup di variabel JS tanpa nilai angka; sub-elemen viewer 222 ms/100 ms/200 ms/500 ms dari CSS milik sub-elemen, bukan animasi buka/tutup itu sendiri) — build memakai 0,5 detik sebagai nilai simulasi netral yang diungkap di §11 spesifikasi; §8A tetap "tidak tercatat" untuk kedua animasi itu.
- Spinner "Buffering" di entri 003: indikator loading, bukan animasi konten — tidak direplika; nilai `spin-loading` 12 detik / `linear-spin` 1 detik di CSS adalah loader UI Cargo, bukan spinner video.
- Nilai 280 ms di CSS hanya milik modal login/alert Cargo — bukan animasi konten, tidak dipakai di mana pun.
- Load pertama berupa layar pink kosong selama beberapa detik tidak direplika sebagai jeda — build menampilkan konten langsung.
- Tombol "<" dan ">" di image viewer data-dead — hanya satu gambar preview yang teramati, tidak ada gambar lain yang tercatat.
