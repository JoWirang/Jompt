# Laporan Beda — Tessa Mercer Nine (replika vs situs asli)

- **URL:** https://tessamercernine.example
- **JENIS SITUS:** Portofolio (motion, graphics, type)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×, scroll penuh, hover nav 2×, halaman About dibuka, reload 1×)
- **Status observasi:** PARTIAL
- **Sumber:** laporan inspeksi DPS batch 117 Godly (laporan-inspeksi-batch-117-dps.md) — bagian No. 785 — + replika-charlielemaignan-com-spesifikasi.md + terminal-inspeksi-batch-117.md (bagian 785)
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Hero berbeda antar load: load pertama wordmark "Tessa Mercer Nine", load kedua poster merah "DEMO" di atas (satu atau yang lain per load) | Build memakai load pertama (wordmark "Tessa Mercer Nine") dan menampilkan poster merah "DEMO" di bawah wordmark, sehingga kedua konten hero yang teramati sama-sama ada di build (ditumpuk, bukan bergantian per load) | Tidak perlu diperbaiki tanpa observasi lanjutan — pergantian antar load tidak dibangun; bila logika pergantian terkonfirmasi, bangun sesuai load | Medium |
| 2 | Homepage | Grid proyek | Grid tiga kolom berisi banyak tile proyek dengan judul masing-masing; hanya 2 judul terbaca di screenshot | Hanya 2 judul yang dibangun ("POW Motion & Sound", "Forgotten Kinetics"); tile lain memakai placeholder berlabel dengan teks di dalam gambar yang teramati | Observasi ulang grid untuk membaca semua judul proyek, lalu bangun semuanya | Medium |
| 3 | Homepage | Grid proyek | Teks di dalam gambar tile ("WINNING WINNING WINNING WINNING", "Organise", "INES", "EARTH", "INTO", "BINGO", "TYPO") berada pada tile tertentu (penempatan tidak tercatat di laporan) | Teks-teks itu ditampilkan pada tile placeholder berurutan; penempatan pada tile tertentu tidak dapat dipastikan | Konfirmasi penempatan tiap teks di dalam gambar pada tile yang benar | Low |
| 4 | Homepage | Grid proyek | Tile muncul sebagai placeholder kecil "loading…" lalu ter-render setelah di-scroll ke dalam viewport (lazy-load) | Tile langsung ter-render; perilaku lazy-load "loading…" tidak dibangun | Tidak perlu diperbaiki — perilaku loading bukan konten; dicatat sebagai perbedaan | Low |
| 5 | Homepage | Navigasi pil | Menurut CSS situs, hover pada pil sebenarnya punya efek (scale 1,1 + goyang tada 0,18 detik infinite) | Tanpa efek hover — mengikuti yang teramati secara visual (observasi mencatat hover tanpa perubahan) | Putuskan dengan parent/Moy: ikuti observasi visual (tanpa efek) atau ikuti CSS (scale + tada); nilai CSS tercatat di §11 | Low |
| 6 | Homepage | Frame video | Video hero (00:58, Vimeo, loop) dengan kontrol player | Frame statis berlabel ("A COLLECTION OF INDEPENDENT & STUDIO WORK.", "00:58", "vimeo") — video tidak diputar | Ganti frame statis dengan video asli bila tersedia | Medium |
| 7 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, merah, biru terang, oranye, ungu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 8 | Homepage | Navigasi, grid | Tautan "Type", "→ Open case study", "→ Open gallery", dan kontrol video menuju halaman/tujuan tertentu | Tautan/tombol mati di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan/tombol di situs asli | Low |
| 9 | Homepage | Akses | Alamat http pertama kali menampilkan halaman peringatan browser "Site is not secure" (kini situs https) | Peringatan browser TIDAK dibangun; build langsung menampilkan homepage | Tidak perlu diperbaiki — peringatan itu halaman browser, bukan halaman situs | Low |
| 10 | About | Semua | Halaman About terpisah (https://tessamercernine.example) | View terpisah dalam file build yang sama | Tidak perlu diperbaiki — sesuai kemasan satu file | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: navigasi "Work" / "Type" / "About", hero "Tessa Mercer Nine", "DEMO", "Tessa Mercer Nine DE KERANGAT", "A COLLECTION OF INDEPENDENT & STUDIO WORK.", "00:58", "vimeo", "POW Motion & Sound", "→ Open case study", "Forgotten Kinetics", "→ Open gallery", teks di dalam gambar tile, footer "©2026 Tessa Mercer Nine", "hello@tessamercernine.example", "Coded by Mathieu Débit", dan seluruh teks halaman About yang terbaca (intro, Clients, Jobs, Education).
- Layout: halaman hitam, teks putih, navigasi pil di tengah atas ("Work" terisi putih saat aktif) dan diulang di bawah, wordmark raksasa "Tessa Mercer Nine", poster merah "DEMO", frame video, grid tiga kolom berisi tile warna-warni, footer.
- Tidak ada banner cookie — sesuai yang tercatat (tidak ada banner cookie).
- Animasi §8A: 0/5 Terverifikasi — tidak ada animasi yang diklaim di build; semua durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Judul proyek selain "POW Motion & Sound" dan "Forgotten Kinetics" (ada di halaman tetapi tidak terbaca di screenshot — tidak dikutip).
- Penempatan tiap teks di dalam gambar pada tile tertentu.
- Logika pergantian hero antar load (wordmark "Tessa Mercer Nine" vs poster "DEMO").
- Isi video hero (00:58): playback/gerak tidak terbedakan di screenshot.
- Judul proyek saat hover pada tile (tidak diuji per tile).
- Lanjutan daftar klien di bawah "▷ NY Times", lanjutan Jobs di bawah "Motion Designer.", dan lanjutan Education di bawah "Higher National Diploma in digital" (terpotong di lipatan screenshot — tidak dilengkapi).
- Tujuan tautan "Type", "→ Open case study", "→ Open gallery", dan kontrol video.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
