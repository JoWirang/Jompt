# Laporan Beda — Nolan Reyes 94 (replika vs situs asli)

- **URL:** https://nolanreyes94.example
- **JENIS SITUS:** Portfolio seniman (artist portfolio)
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-12-siteinspire (laporan-inspeksi-batch-12.md) + replika-oliviaplender-org-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Foto latar | Foto full-bleed asli (default: perempuan membidik benda kayu panjang; hover "What is School?": ruangan galeri kain biru) | Blok placeholder berwarna deskriptif dengan label deskripsi — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Foto latar judul lain | Tiap judul punya foto latar sendiri | Hover 5 judul lain hanya menambah kurung; foto latar tetap (foto latar lain BELUM TERAMATI — tidak dikarang) | Amati foto latar tiap judul di situs asli dan tambahkan | Medium |
| 3 | About | "Friends & Resources" | Label link berupa gambar tulisan tangan (bukan teks) | Nama-nama ditampilkan sebagai teks biasa (transkripsi dari screenshot), dengan catatan di bawah halaman | Ganti dengan gambar tulisan tangan bila tersedia | Medium |
| 4 | Homepage, About | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Judul, foto latar | Durasi / easing transisi hover persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 6 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | About | Tautan bawah | "(CV)", "(Portrait)", "(Instagram)" sebagai tautan | Ditampilkan sebagai teks (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Nav atas: "Nolan Reyes 94" kiri, "Index" tengah, "News" dan "About" kanan.
- Homepage satu tampilan full-screen, tidak bisa di-scroll; 7 judul proyek terpusat dengan urutan persis ("Many Maids Make Much Noise", "What is School?", "Where's the Fun in That?", "The End", "Wouldn't it be Nice?", "Hold on, Let Me Think", "The Gospel of the New...").
- Judul tampil TANPA kurung sampai di-hover; hover menambah kurung (teramati pada "What is School?" → "(What is School?)") dan mengganti foto latar (khusus "What is School?").
- TIDAK ADA footer di homepage maupun About — build tidak membuat footer.
- Halaman About: latar putih, teks hitam, dua kolom; 5 paragraf biografi + paragraf WSPU + 2 baris kutip + "(CV)" "(Portrait)" "(Instagram)" "hello@nolanreyes94.example" verbatim; daftar "Friends & Resources" 38 nama hasil transkripsi dengan urutan dari laporan.
- Tidak ada harga di situs mana pun — tidak dibuatkan.
- Tidak ada form, tidak ada sign-in / login.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Foto latar untuk 5 judul proyek selain "What is School?" dan foto default.
- Isi halaman "Index" dan "News".
- Perilaku tautan "(CV)", "(Portrait)", "(Instagram)".
- Ejaan/varian nama "Friends & Resources" yang persis (transkripsi gambar tulisan tangan; page data berisi 27 link gambar).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
