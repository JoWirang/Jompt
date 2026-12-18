# Laporan Beda — Maren Lind Group (replika vs situs asli)

- **URL:** https://marenlindgroup.example
- **JENIS SITUS:** Portofolio / Komposer musik film & TV
- **Tanggal observasi:** 27 Nov 2026, 08:28–08:55 +03
- **Sumber:** laporan inspeksi DPS batch-10-dps-awwwards (laporan-inspeksi-batch-10-dps.md) + replika-michaelgatt-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Projects sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Terowongan film still | Foto film still asli yang melayang dalam terowongan tiga dimensi gelap | Panel placeholder deskriptif (bukan gambar asli) berlabel sesuai §7.2 ("Film still from The Moogai...", "Film still from a film about a man and a woman") | gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu pucat, abu redup — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Animasi | Durasi / easing persis tiap animasi | Tidak ada nilai durasi — semua "tidak tercatat" di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Gerbang suara | Klik "ENTER WITHOUT SOUND" baru menampilkan terowongan setelah menunggu beberapa detik | Jeda singkat lalu terowongan tampil (transisi tertunda dipertahankan secara kualitatif, tanpa klaim durasi) | — (perilaku tertunda dipertahankan; durasi tidak dikarang) | Low |
| 5 | Semua | Semua | Homepage + Projects sebagai halaman terpisah (URL berbeda) | Satu file index.html; Projects sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Semua | Suara | Situs menawarkan suara ("CLICK ANYWHERE TO TURN ON YOUR SOUND", kontrol "Unmute") — suara tidak pernah dinyalakan saat observasi | TANPA audio apa pun; kontrol "Unmute" non-fungsional (hanya teks); klik "CLICK ANYWHERE TO TURN ON YOUR SOUND" tidak memutar suara | — (sengaja tanpa audio: suara tidak teramati) | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Gerbang suara: layar hitam; "CLICK ANYWHERE TO TURN ON YOUR SOUND", "ENTER WITHOUT SOUND", "LEARN MORE", "THE WORK" / "AND ABOUT ME" / "OR CONTACT"; teks fade masuk kata demi kata; spinner loading kecil di kanan bawah (load 2).
- Hero terowongan: "I compose MUSIC for FILM & TV" ("MUSIC" dan "FILM & TV" lebih besar); link tengah "LEARN MORE" berubah menjadi "INDEX VIEW" setelah scroll; pill "Unmute" di kanan bawah.
- Terowongan: panel film still berlabel sesuai §7.2; scroll menggerakkan kamera maju (panel lewat dan membesar, berbalik saat scroll naik-turun).
- View Projects: navigasi "HOME", "WORK" (garis bawah, aktif), "ABOUT", "CONTACT"; "Projects" / "Selected work"; 9 proyek ("01 – The Moogai (2025)" sampai "09 – The Rover (2014)"); "Unmute"; footer "© 2025 Maren Lind Group. All rights reserved." dan "Website by ... " (tidak sepenuhnya teramati).
- Kontradiksi dipertahankan apa adanya: copyright "© 2025 Maren Lind Group. All rights reserved." sementara observasi 2026; klik pertama "ENTER WITHOUT SOUND" tanpa perubahan terlihat langsung; halaman Projects di /projects meski navigasi menyebutnya "WORK".
- Animasi §8A: fade kata demi kata gerbang suara, kamera terbang maju + label "LEARN MORE" → "INDEX VIEW", kamera berbalik, transisi lambat klik "INDEX VIEW", gerbang + spinner terulang saat reload (Terverifikasi); transisi gerbang → terowongan, hover judul proyek, suara (BELUM TERAMATI) — diterapkan sesuai status.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Transisi gerbang hitam → terowongan setelah klik "ENTER WITHOUT SOUND" (tertunda beberapa detik, tanpa gerakan teramati).
- Hover pada judul proyek ("01 – The Moogai (2025)"): tidak ada perubahan terlihat.
- Suara ("Unmute"): tidak pernah dinyalakan, kontrol tidak dipakai.
- Kredit footer "Website by ... ": tidak sepenuhnya teramati.
- Tujuan "ABOUT ME" dan "CONTACT": tidak dibuka; teksnya tidak teramati.
- Tujuan tautan navigasi "HOME", "ABOUT", "CONTACT" di halaman Projects.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
