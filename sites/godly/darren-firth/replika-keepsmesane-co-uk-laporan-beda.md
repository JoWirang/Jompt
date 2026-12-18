# Laporan Beda — Cinder Press Co (replika vs situs asli)

- **URL:** https://cinderpressco.example
- **JENIS SITUS:** Portofolio desainer / galeri satu viewport
- **Tanggal observasi:** 29 Nov 2026 ~11:56 Makkah
- **Sumber:** laporan inspeksi batch-121-dps-godly (laporan-inspeksi-batch-121-dps.md) + replika-keepsmesane-co-uk-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage satu viewport; halaman kedua eksternal didokumentasikan saja, bukan view)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-biru redup — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Galeri tengah | Gambar galeri full-screen (75 gambar) — tidak satu pun pernah render di observasi (broken-image glyph di semua capture) | Blok placeholder berlabel "[GAMBAR] Galeri tengah — gambar asli tidak pernah render di observasi" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Kanan atas | Counter + teks role kadang absen di load (load kedua dan setelah reload akhir) | Counter + teks role selalu tampil (keadaan yang paling sering teramati) | Tidak ada — ketidakkonsistenan load dicatat di §11, bukan dibangun | — |
| 4 | Homepage | Kanan atas | Counter maju dan role bersiklus tiap 700 ms oleh timer (koreksi terminal) | Counter maju 01 → 75 lalu loop dan role bersiklus "CD+D+UI" → "CD+D" → "CD" tiap 700 ms oleh JS timer, swap instan | Tidak ada — sesuai nilai terukur | — |
| 5 | Homepage | Kiri bawah | Hover link "Six": background area tengah hitam → abu-biru redup datar, "Six" putih → hitam (colour swap instan) | Hover link "Six" mengubah background area tengah dan warna "Six" dengan cara yang sama (colour swap instan, tanpa transisi) | Tidak ada — perilaku teramati, bukan animasi terverifikasi (r5 BELUM) | — |
| 6 | Halaman kedua | cinderpressco.example | Situs eksternal dengan navigasi "Projects Info Notes Feed Contact"; body belum render di capture | Tidak dibangun sebagai view; hanya didokumentasikan di spesifikasi/laporan ini | Buka dan amati isi cinderpressco.example bila diperlukan | Low |
| 7 | Semua | Semua | Link "Cinder Press Co [@]" dan "Founder + Curator at. We Occupy" (tujuan klik tidak teramati) | Tampil sebagai teks; tidak berfungsi di build (tujuan BELUM TERAMATI) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: "Cinder Press Co [@]", "CD+D+UI" / "CD+D" / "CD", counter "01 75" dst. (loop setelah 75), "CoFounder + CD", "at. Six", "Founder + Curator", "at. We Occupy", "© 2022".
- Satu viewport penuh: nama kiri atas, role + counter kanan atas, galeri tengah, dua role kiri bawah, copyright kanan bawah; tidak ada section di bawahnya, tidak ada footer terpisah.
- Animasi §8A r2/r3 dibangun dengan nilai terukur: timer 700 ms (setInterval), swap instan, pemicu Timer — bukan scroll.
- Animasi §8A r1, r4, r5, r6: tidak ada yang dibangun sebagai animasi — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.
- Tidak ada banner cookie / modal — sesuai aslinya (tidak ada yang terlihat).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi gambar galeri (tidak satu pun pernah render).
- Isi halaman cinderpressco.example (body belum render di capture).
- Tujuan klik "Cinder Press Co [@]" dan "Founder + Curator at. We Occupy".
- Durasi / easing baris §8A r1, r4, r5, r6 (tidak tercatat).
- Tablet dan mobile: not verified.
