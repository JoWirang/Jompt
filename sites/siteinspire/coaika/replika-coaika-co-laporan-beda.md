# Laporan Beda — Type & Grid One (replika vs situs asli)

- **URL:** https://typegridone.example
- **JENIS SITUS:** Company profile / studio arsitektur & interior (design collective)
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-12-siteinspire (laporan-inspeksi-batch-12.md) + replika-coaika-co-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Projects sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Galeri foto | 8 foto interior asli (perapian + kursi mustard, ruangan batu, interior gelap, ruangan berkubah, kamar tidur, dst.) | Blok placeholder berwarna deskriptif tiap foto dengan label deskripsi — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage, Projects | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage, Projects | Intro, galeri | Durasi / easing animasi persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Semua | Semua | Homepage + Projects sebagai halaman terpisah (URL berbeda) | Satu file index.html; Projects sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 5 | Projects | Foto sisi kanan | Foto besar berganti mengikuti baris daftar yang di-scroll | Foto placeholder berganti mengikuti baris (urutan 8 foto berulang) — pemetaan baris→foto yang persis BELUM TERAMATI | Amati pemetaan baris→foto di situs asli dan sesuaikan | Medium |
| 6 | Semua | Header | Halaman "Studio" dan "Contact" | Tidak ada (tidak dibuka saat observasi; tautan diberi data-dead) | Buka halaman di situs asli dan tambahkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Nav atas kanan: "Projects", "Studio", "Contact".
- Teks intro verbatim, fixed di atas tengah saat scroll.
- Wordmark "C O A I K A": 6 huruf tersebar di sudut/tepi (C kiri atas, O kanan atas, A kiri bawah, K bawah-tengah-kanan, A kanan bawah, I rendah di kiri sebagian di balik gambar), fixed saat scroll; animasi intro huruf tersebar lalu bergerak ke posisi diterapkan.
- Galeri: 8 foto dengan deskripsi visual persis dari laporan, tanpa caption/nama proyek/tanggal.
- TIDAK ADA footer — build tidak membuat footer.
- Halaman Projects: 14 proyek bernomor dengan urutan persis, termasuk "005 Yours Sincerley" [sic] yang tidak diperbaiki; tanpa tanggal/lokasi/deskripsi/harga.
- Tidak ada harga di situs mana pun — tidak dibuatkan.
- Tidak ada form, tidak ada sign-in / login.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi halaman "Studio" dan "Contact".
- Perilaku hover pada nav dan baris daftar proyek.
- Pemetaan baris daftar Projects → foto sisi kanan yang persis.
- Nama file gambar hanya data halaman, bukan teks yang terlihat di layar.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
