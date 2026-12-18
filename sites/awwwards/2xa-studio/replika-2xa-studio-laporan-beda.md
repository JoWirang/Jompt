# Laporan Beda — Atelier Nord Studio (replika vs situs asli)

- **URL:** https://ateliernordstudio.example
- **JENIS SITUS:** Portofolio studio desain (code-driven design studio)
- **Tanggal observasi:** 27 Nov 2026, 07:49–08:22 +03
- **Sumber:** laporan inspeksi DPS batch-04-dps-awwwards (laporan-inspeksi-batch-04-dps.md) + replika-2xa-studio-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + Contact sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Loading | Layar hitam; halaman baru bisa dibaca setelah kira-kira 10 menit di latar belakang; reload juga lambat | Halaman langsung tampil setelah jeda singkat (dipercepat wajar) | Tidak ada — percepatan disengaja agar build dapat dipakai; loading 10 menit adalah fakta sesi, bukan perilaku yang harus ditiru | — |
| 2 | Semua | Semua | Panel kolase generatif asli (peta piksel, halftone, kartu putih) | Blok placeholder deskriptif dari CSS — aset asli tidak disalin | Ganti placeholder dengan aset asli bila tersedia | Medium |
| 3 | Semua | Animasi | Durasi / easing persis tiap animasi | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Semua | Semua | Homepage + Contact sebagai halaman/URL terpisah | Satu file index.html; Contact sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 5 | Homepage | Cookie | Dialog cookie tampil di kanan bawah dengan tombol "Accept all", "Reject all", "Manage preferences" | Teks dialog tampil statis (bukan tombol interaktif — sesuai aturan, tidak direplika sebagai kontrol) | — (sengaja statis) | — |
| 6 | Contact | Form | Form kecil (label field tidak tercatat di laporan) | Form tidak direplika | Replika form bila label field-nya tercatat dari observasi ulang | Low |
| 7 | Homepage | Kolase | Kartu putih menampilkan teks Yunani | Kartu putih menampilkan label slider saja ("Distortion Intensity", "Line Height", "Letter Spacing"); teks Yunani tidak dikutip karena tidak tercatat di laporan | Kutip teks Yunani bila tercatat dari observasi ulang | Low |
| 8 | Homepage | Jam | Jam menampilkan "VAL(NM) 0721" / "PEL(NM) 0621" di dokumen tetapi "07 21" / "06 21" di layar | Jam live menampilkan format dokumen "VAL(NM) 0721" / "PEL(NM) 0621" (zona waktu nyata Valmarin/Port Ellery) | — (format dokumen dipakai; perbedaan layar dicatat di spesifikasi §7.4) | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: "Atelier Nord Studio", jam live "VAL(NM)" / "PEL(NM)" yang berdetak nyata, "ABOUT", "PROJECTS", "CONTACT".
- Hero: "Generative Code Explorations", "Code-Driven Design Studio Between Port Ellery & Valmarin (Read More)", "ON COMPUTATION AS A WAY OF THINKING" persis.
- Teks badan terpotong persis sampai titik potong ("digital produ…", "and int…", "Code tracing the edg…") — tidak dilengkapi.
- Tiga proyek (01)–(03) dengan judul berjarak huruf dan "Viewprojectdetails" (tanpa spasi) persis.
- Tabel awards 10 baris persis, termasuk "SPECIAL KUDOS AWARD" vs "SPECIAL KUDOS AWARDS".
- "MADE WITH CARE AND A LOT OF CODE", "GOOD WORK TENDS TO GET NOTICED", footer dua kali persis.
- Halaman Contact: "hello @ateliernordstudio .studio", alamat Valmarin dan Port Ellery, "hello@ateliernordstudio.example" persis.
- §8A: 4 Terverifikasi / 4 BELUM TERAMATI; semua durasi "tidak tercatat".
- Klik yang ditujukan ke "PROJECTS" mendarat di Contact dicatat sebagai kejadian klik pengamat di spesifikasi, bukan direplika sebagai perilaku situs.
