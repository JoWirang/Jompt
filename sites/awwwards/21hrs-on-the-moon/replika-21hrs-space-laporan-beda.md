# Laporan Beda — Alder Systems (replika vs situs asli)

- **URL:** https://aldersystems.example
- **JENIS SITUS:** WebGL experience / dokumenter interaktif Selene 11
- **Tanggal observasi:** 27 Nov 2026, 07:49–08:22 +03
- **Sumber:** laporan inspeksi DPS batch-04-dps-awwwards (laporan-inspeksi-batch-04-dps.md) + replika-21hrs-space-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + overview + story panorama sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Loader | Layar hitam + ikon lander + ring progres melingkar yang maju sangat pelan; homepage baru terlihat setelah kira-kira 13 menit di sesi observasi | Ring progres melingkar yang selesai dalam beberapa detik (dipercepat wajar) | Tidak ada — percepatan disengaja agar build dapat dipakai; loader 13 menit adalah fakta sesi, bukan perilaku yang harus ditiru | — |
| 2 | Semua | Semua | Foto permukaan bulan asli (regolith fotografis) dan starfield asli | Blok placeholder abu-abu deskriptif (permukaan bulan dari CSS) — foto asli tidak disalin | Ganti placeholder dengan aset asli bila tersedia | Medium |
| 3 | Semua | Animasi | Durasi / easing persis tiap animasi | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Semua | Semua | Homepage, overview (/overview/), dan story (/story/195439972/) sebagai halaman/URL terpisah | Satu file index.html; overview dan story sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 5 | Overview | Peta | Peta bulan fotografis yang bisa di-drag dengan label scramble | Permukaan abu-abu dengan label yang scramble via JS (simulasi efek scramble) | Gunakan peta asli bila tersedia | Medium |
| 6 | Story | Panorama | Panorama lebar permukaan bulan dalam strip (foto asli) | Strip abu-abu deskriptif dengan kaki lander "NORTHMERE", tas putih, jejak kaki, kawah sebagai placeholder | Ganti placeholder dengan foto asli bila tersedia | Medium |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Hero: "21 HOURS ON THE" di atas "Alder Systems" raksasa, subteks "Navigate the lunar surface and explore the 21 hours that defined humanity's first lunar landing." persis.
- "MISSION Selene 11", "YEAR 1969", "SCROLL TO LAND", "BEST EXPERIENCED WITH SOUND" persis.
- Semua label peta overview persis, termasuk yang terduplikasi ("PRESIDENT CALL PRESIDENT CALL", "PLAQUE READING PLAQUE READING", "FLAG INSTALLMENT FLAG INSTALLMENT", "ONE SMALL STEP ONE SMALL STEP").
- Timeline "0HR" sampai "21HR" dengan handle yang bisa di-drag persis.
- Halaman story: "TAP TO CONNECT IMAGES", "DRAG TO PAN", "PANORAMA 1", "LUNAR SEISMOLOGY", "AUDIO 5", "PRESIDENT CALL", "GALLERY 02", "PANORAMA 2", "0HR", "21HR", "21 Hours on the Alder Systems" persis.
- §8A: 6 Terverifikasi / 3 BELUM TERAMATI; semua durasi "tidak tercatat".
- Karakter acak "PA^!" dan "P^®" TIDAK dikutip sebagai teks final (hanya dicatat sebagai efek scramble yang sedang berjalan).
