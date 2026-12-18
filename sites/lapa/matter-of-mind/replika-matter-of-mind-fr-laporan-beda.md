# Laporan Beda — Type & Grid Group (Type & Grid Group of Type & Grid Group) (replika vs situs asli)

- **URL:** https://typegridgroup.example
- **JENIS SITUS:** Website agensi kreatif
- **Tanggal observasi:** 29 Nov 2026 ~11:54 Makkah
- **Sumber:** laporan inspeksi batch-125-dps-lapa (laporan-inspeksi-batch-125-dps.md) + replika-matter-of-mind-fr-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman "All projects" sebagai view terpisah; preloader TIDAK dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (arang nyaris hitam, kuning-hijau pucat, abu-abu pucat, hijau mint — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Preloader | Layar hijau mint pucat dengan numeral ("0", "10", "34", "100") dan "Loading", sekitar 10–12 detik tiap load | Preloader TIDAK dibangun (sesuai instruksi drafting) | Tidak ada — preloader sengaja tidak dibangun | — |
| 3 | Homepage | Hero | "STAN DARDS*" terpotong viewport ("DARDS*" terpotong di tepi bawah viewport) | "STAN" / "DARDS*" dibangun sebagai dua baris apa adanya | Tidak ada — pemotongan dicatat di §11 | — |
| 4 | Homepage | Grid proyek | Foto proyek asli (01–06); hanya "In Talks" dan "Silvera" yang legible | Enam blok placeholder berlabel "[GAMBAR]"; hanya "In Talks" (01) dan "Silvera" (03) yang diberi label judul | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 5 | Homepage | Services | Heading terpotong, hanya "CES" yang terlihat | Heading "CES" dibangun apa adanya | Tidak ada — jangan dilengkapi tanpa observasi ulang | — |
| 6 | Homepage | Hero / Scroll | Huruf hero dan gambar proyek bergeser mengikuti scroll (r2 BELUM — scroll-linked) | Hero dan grid tampil statis; tidak ada pergeseran scroll yang dibangun | Amati ulang dan verifikasi bila diperlukan; jangan bangun dari tebakan | Low |
| 7 | Homepage | Header / Hero | Hover "Contact", "Fr." / "En.", tombol pil panah bawah, "See our manifesto": tanpa perubahan terlihat (r3–r6 BELUM) | Tidak ada efek hover yang dibangun | Sama seperti No. 6 — nilai terminal-only, jangan dibangun selama baris §8A BELUM | Low |
| 8 | All projects | Grid | Foto proyek asli; tidak ada judul yang legible | Blok placeholder berlabel tanpa judul | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 9 | Semua | Semua | Homepage + "All projects" sebagai halaman terpisah (URL berbeda) | Satu file index.html; "All projects" sebagai view terpisah yang diganti lewat "All projects" (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 10 | Homepage | Footer | Alamat email dan nomor telepon (tujuan klik tidak teramati) | Teks tampil; tidak berfungsi di build (tujuan BELUM TERAMATI) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk hero "OUT SMART" / "STAN DARDS*", subheading "Independent Creative Agency for brands who want to outsmart standards and stand out with meaning.", daftar services ("Design Thinking", "Advertising", "Branding", "Brand Content", "Activation", "Creative Content", "Scenography"), section open team ("OPEN TEAM", "An experienced team working towards a creative vision.", "Teaming up with independent creatives from wherever in the World, we prove that talent knows no border."), sampul buku "L'INFLUENCE TA MÈRE" + ".08", marquee peran ("Art Director", "Motion Designer", "Copywriter", "Content Creator", "Web Designer"), seluruh daftar klien, dan footer tiga blok kontak (NEW TALENT Willy Berquier, NEW BUSINESS Céline Aznar, GENERAL).
- Fragmen terpotong "**. " dan ".00" dikutip apa adanya, tidak dilengkapi.
- Halaman "All projects": heading "Selected Projects" + grid foto tanpa judul yang legible — sesuai aslinya.
- Animasi §8A r1–r6: tidak ada yang dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent (0/6).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Judul lengkap heading services (hanya "CES" terlihat).
- Judul proyek di grid selain "In Talks" dan "Silvera".
- Judul proyek di halaman "All projects".
- Teks lengkap fragmen "**. " dan ".00".
- Perilaku klik "See our manifesto", "Contact", "Fr." / "En.", tombol pil panah bawah, dan proyek individual.
- Durasi / easing baris §8A r1–r6 (tidak tercatat).
- Tablet dan mobile: not verified.
