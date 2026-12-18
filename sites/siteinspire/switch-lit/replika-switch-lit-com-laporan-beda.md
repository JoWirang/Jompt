# Laporan Beda — Lexicon Press Studio (gabungan No. 512)

Perbandingan antara situs asli (laporan inspeksi batch 63) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero slide/reveal saat load | Huruf judul masuk setelah rangkaian 8 dot loader (nominal GSAP 1,5 detik, dot timeline timeScale 2,2) | Huruf judul reveal 0,68 detik (1,5 ÷ 2,2) dengan stagger stand-in 0,05 detik per huruf | Tidak — nilai efektif terukur; stagger adalah stand-in yang diungkap |
| 2 | Homepage | Rangkaian 8 dot loader | Baris 8 titik warna di layar krem kosong sebelum hero | Tidak direplika sebagai animasi pra-hero (§11 saja) | Tidak — loader §11, bukan §8A |
| 3 | Homepage | Scroll reveal | Section dan ilustrasi fade/slide masuk | Reveal via IntersectionObserver, fade 0,3 detik ease | Tidak |
| 4 | Homepage | Hover nav / "Sign Up" | Tidak ada perubahan terlihat | Nav dan tombol tanpa efek hover | Tidak |
| 5 | Library | Hover baris tabel | Baris "Between Earth And Mars" highlight hijau pucat saat di-hover | Baris tabel berubah latar hijau pucat saat hover, tanpa transisi | Tidak — hover state, durasi tidak tercatat |
| 6 | Library | Carousel featured | Panah "←" / "→", efek klik tidak dites | Panah dibangun statis, tanpa efek klik | Tidak — tidak dites |
| 7 | Homepage | Kartu "Birthday Stuf" | Judul dan penulis terpotong di tepi screenshot | "Birthday Stuf" / "written by •‿• and KARA MCMULLE" apa adanya, tanpa melengkapi | Tidak — terpotong (§12) |
| 8 | Library | Kartu featured "Temporary Di" | Judul terpotong di tepi screenshot | "Temporary Di" apa adanya, tanpa melengkapi | Tidak — terpotong (§12) |
| 9 | Library | Tabel library | 9 baris judul / jumlah kata / tanggal; nama penulis tidak terbaca di screenshot | 9 baris verbatim; sel Authors dibiarkan kosong | Tidak — penulis tidak teramati (§12) |
| 10 | Homepage | Ilustrasi hero dan section | Ilustrasi buku bertumpuk dan figur warna-warni | Placeholder berlabel [GAMBAR] | Tidak — ilustrasi asli tidak tersedia |
| 11 | Semua | Harga | Tidak ada harga yang terlihat | Tidak ada harga di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Rangkaian 8 dot loader: durasi nominal GSAP dan timeScale 2,2 dicatat di §11 spesifikasi dan section terminal; di build hanya reveal huruf judul yang dibangun dengan durasi efektif ≈0,68 detik. Easing huruf di build memakai ease-out sebagai pendekatan stand-in untuk power2.out GSAP (diungkap di komentar CSS build).
- Stagger antar huruf judul (0,05 detik per huruf) adalah stand-in yang diungkap di sini dan di komentar CSS build; bukan nilai terukur situs.
- Ilustrasi hero dan section: diganti placeholder berlabel; ilustrasi asli tidak tersedia.
- Panah carousel: dibangun statis karena efek klik tidak dites.
- Nama penulis baris tabel Library: tidak terbaca di screenshot; sel Authors kosong.
- "Birthday Stuf" dan "Temporary Di": teks terpotong, dibangun apa adanya tanpa melengkapi.
- Durasi hover baris tabel dan hover nav/Sign Up: hanya transisi generik di CSS (0,15 detik / 0,3 detik) tanpa perubahan visual yang tercatat — tidak dipakai sebagai durasi §8A; §8A baris 3 dan 4 tetap "tidak tercatat".
