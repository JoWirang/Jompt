# Laporan Beda — Oakhaven Studio Group (replika vs situs asli)

- **URL:** https://oakhavenstudiogroup.example
- **JENIS SITUS:** Portfolio pribadi satu layar (brand designer)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:35 +03
- **Sumber:** laporan inspeksi DPS batch-50-dps-siteinspire (laporan-inspeksi-batch-50-dps.md) + replika-summermcclure-xyz-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman About sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (honeydew, yellow, red, paleturquoise — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Starburst kuning multi-titik, oval merah, panah gambar tangan, ikon tangan/peace-sign asli | Bentuk dibuat dari CSS/SVG sederhana (clip-path starburst, oval CSS, garis SVG, karakter &#9996;) — bukan aset gambar asli | Ganti dengan aset gambar asli bila tersedia | Medium |
| 3 | Homepage | Load fade-in | Durasi fade persis | Durasi transisi di build adalah placeholder — durasi persis tidak tercatat di observasi maupun inspeksi terminal | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Stiker/label | Pemicu hilangnya label "LIKE THE SEASON" / "OR THE SAUSAGE" dan oval merah (scroll / hover / berwaktu) tidak terpisah | Build memakai scroll (wheel) sebagai pemicu state berubah | Pastikan pemicu sebenarnya di situs asli dan sesuaikan | Medium |
| 5 | Semua | Semua | Homepage + About sebagai halaman terpisah (URL berbeda) | Satu file index.html; About sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Footer, body | Tujuan tautan "Fun ↗", "Instagram ↗", "Twitter ↗", "LinkedIn ↗", "Email ↗", "Smith & Diction." dan klik headline | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 7 | About | Bentuk warna | Bentuk INSTAGRAM / EMAIL / LINKEDIN asli (ukuran, kemiringan, dan posisi persis) | Bentuk dibuat dari CSS (starburst clip-path, oval, kotak miring) dengan ukuran/posisi perkiraan | Ukur posisi dan ukuran persis dari situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Headline "Hi, I'm Oakhaven Studio Group." persis, dengan starburst kuning di kanan huruf "S" pada kata "Oakhaven Studio Group".
- Teks body persis termasuk typo: "I'm an brand designer based in the mountains of Virginia, currently working with the fine folks at Smith & Diction." [sic: "an brand"], dengan "Smith & Diction." bergaris bawah titik-titik.
- Label "LIKE THE SEASON" dan "OR THE SAUSAGE" + oval merah pada state awal; hilang setelah scroll, starburst membesar/terpotong di atas.
- Panah gambar tangan tipis hitam menunjuk ke atas-kanan; ikon tangan/peace-sign kecil di tengah bawah.
- Footer homepage persis: "About ↗" / "Fun ↗" / "Instagram ↗" dan "Twitter ↗" / "LinkedIn ↗" / "Email ↗", "© 2025 Oakhaven Studio Group".
- Halaman About: heading "ABOUT", teks body persis termasuk "dabbles in in illustration" [sic], daftar "PAST CLIENTS" lengkap (Axe sampai UPS + "+"), tiga bentuk "INSTAGRAM" (miring) / "EMAIL" / "LINKEDIN", footer About hanya "About ↗" / "Fun ↗" / "Instagram ↗" + "© 2025 Oakhaven Studio Group".
- Animasi §8A: load fade-in (layar putih kosong lalu konten muncul sekaligus) diterapkan; sticker/label disappearance diterapkan dengan state awal lengkap + state berubah saat scroll; hover headline dan animasi lain ditandai BELUM.
- Tidak ada banner cookie di build (tidak ada di situs asli).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi load fade-in dan durasi hilangnya stiker/label.
- Pemicu pasti hilangnya stiker/label (scroll, hover, atau berwaktu).
- Efek hover pada headline.
- Tujuan klik headline "Hi, I'm Oakhaven Studio Group." dan tautan "Fun ↗", "Instagram ↗", "Twitter ↗", "LinkedIn ↗", "Email ↗", "Smith & Diction.".
- Nama font headline & body situs; ukuran H1; container/grid.
- Page title homepage dan halaman About.
- Tablet dan mobile: not verified.
