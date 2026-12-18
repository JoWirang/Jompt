# Laporan Beda — Lina Bergstrom (replika vs situs asli)

- **URL:** https://linabergstrom.example
- **JENIS SITUS:** Portofolio creative developer — adegan 3D tiang sinyal interaktif
- **Tanggal observasi:** 27 Nov 2026, Env 1 08:28–09:05 +03
- **Sumber:** laporan inspeksi DPS batch 09 (laporan-inspeksi-batch-09-dps.md) — bagian No. 241 — + replika-hirotos-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Projects sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Adegan tiang sinyal | Adegan 3D nyata (tiang sinyal abu pucat, cermin cembung, lampu lalu lintas, rambu panah biru) dengan kamera 3D yang mengorbit | Panel placeholder berlabel dengan tiang, cermin bundar, lampu lalu lintas, dan rambu yang digambar CSS; kamera disimulasikan dengan perubahan skala dan pergeseran | Ganti panel dengan adegan 3D asli bila tersedia | Medium |
| 2 | Homepage | Cermin | Cermin memantulkan adegan 3D nyata (cermin abu-abu; cakram hitam "Lina Bergstrom / DEVELOPER AND DESIGNER"; perenang garis merah-putih; adegan jalan Aomi Bay "Enjoy Aomi") | Cermin menampilkan teks label deskriptif dari tiap pantulan yang teramati; pantulan berganti saat hover | Ganti label dengan pantulan gambar asli bila tersedia | Medium |
| 3 | Homepage | Rambu | Rambu panah biru menampilkan teks marquee nyata; rambu kuning menampilkan teks nyata | Marquee memakai teks yang sama ("PROJECTS ARCHIVE / PROJECTS ARCHIVE"); rambu kuning memakai teks yang sama dan berputar ("CREATIVE DEVELOPER" / "Lina Bergstrom") | Tidak perlu diperbaiki | Low |
| 4 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu, kuning, biru, merah, cyan — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Loader | Load pertama halaman putih kosong total 15 detik; pada reload loader scramble lalu "THANKS FOR WAITING - ALL SET."; tirai hitam melengkung tertarik ke atas | Loader dipercepat wajar di build (scramble sekitar 1 detik lalu pesan, lalu tirai melengkung tertarik ke atas) agar bisa dipakai | Tidak perlu diperbaiki — percepatan disengaja dan dicatat di sini | Low |
| 6 | Homepage, Projects | Semua | Homepage + Projects sebagai halaman terpisah (URL berbeda: / dan /projects/) | Satu file index.html; Projects sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Projects | Galeri | Baris galeri horizontal melingkar berisi 24 tombol proyek nyata (judul tidak teramati) + 6 gambar terlihat | 24 tombol ditampilkan tanpa nama berlabel "[judul tidak teramati]" bernomor 1–24; 6 gambar terlihat diganti kartu berlabel deskriptif | Isi judul dan gambar asli bila teramati | Medium |
| 8 | Semua | Semua | Durasi / easing animasi persis (loader, tirai, siklus lampu, marquee, orbit kamera, zoom scroll) | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "CREATIVE DEVELOPER", "Lina Bergstrom", "BASE — AOMI BAY, JAPAN", "HOME" / "PROJECTS" / "ABOUT" / "CONTACT", "PROJECTS ARCHIVE / PROJECTS ARCHIVE", "THANKS FOR WAITING - ALL SET.", "Lina Bergstrom / DEVELOPER AND DESIGNER", "Enjoy Aomi", "Projects that explore design, motion, 3D, and interactive front-end development.", "MY PROFILE", "Lina B.", "Creative Developer", "hello@linabergstrom.example", "Lina Bergstrom…", "Back to home".
- Animasi §8A: karakter loader scramble lalu resolve ke "THANKS FOR WAITING - ALL SET."; tirai hitam melengkung tertarik ke atas; lampu lalu lintas bersiklus merah → kuning → cyan/biru-hijau → merah; teks rambu panah biru marquee bergeser; hover mengorbit/memperbesar kamera + cermin berganti pantulan + dua mata kartun mengikuti kursor; scroll memperbesar/memperkecil kamera tanpa scroll halaman; tirai abu gelap melengkung turun dari atas ke halaman Projects — diterapkan.
- Ketidakstabilan situs dicatat apa adanya: halaman putih kosong 15 detik pada load pertama, error "This page couldn't load" sekali lalu pulih setelah reload, area tiang kosong putih di screenshot pemeriksa bot-check vs tiang 3D lengkap di screenshot kemudian, teks rambu kuning berbeda antar momen.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- "FOCUS — CREATIVE DEVELOPMENT / MOTION / 3D MODELING" dan "INDEX — PORTFOLIO 2026": hanya di teks halaman, keterbacaan di layar tidak sepenuhnya teramati — dicatat di §12 saja, tidak masuk build.
- Judul 24 tombol galeri di halaman Projects.
- Gambar yang gagal load di halaman Projects (enam gambar pada satu pengambilan sampel) dan satu gambar di area tiang (102 × 102 piksel).
- Tujuan tautan header "ABOUT" dan "CONTACT" (tautan tidak berfungsi di build, ditandai data-dead).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
