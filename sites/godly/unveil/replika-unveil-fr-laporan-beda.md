# Laporan Beda — Studio Curriculum 17® (gabungan No. 331)

Perbandingan antara situs asli (laporan inspeksi batch 27 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Latar putih polos, homepage layar penuh hanya gambar | Latar putih polos | Tidak |
| 2 | Homepage | Navigasi | Empat pil abu-abu muda membulat di kiri atas: "Studio Curriculum 17 ® PROJECTS" (hitam, aktif), "RESEARCH", "STUDIO", "CONTACT" (abu-abu) | Sama, verbatim; pil aktif hitam, sisanya abu-abu | Tidak |
| 3 | Homepage | Toggle | Pil abu-abu muda di kanan bawah: "OVERVIEW" (hitam) / "INDEX" (abu-abu) | Sama, verbatim | Tidak |
| 4 | Homepage | Kaskade kartu | Kaskade diagonal panjang kartu gambar persegi panjang yang tumpang tindih, surut dari kiri bawah ke kanan atas; foto/ilustrasi full-bleed | 26 kartu placeholder netral (abu-abu pucat bervariasi) disusun diagonal dan tumpang tindih; stack digeser diagonal oleh scroll (JS, mengikuti posisi scroll) | Tidak — foto asli tidak direplika; placeholder netral |
| 5 | Homepage | Caption kartu | "LE K" dan "144 X Studio Curriculum 17®" pada satu kartu; "AFTERWEAR (FORM)" dengan "2026" pada kartu tas tote kulit hitam | Kedua caption tampil sebagai teks pada kartu yang bersangkutan, verbatim | Tidak |
| 6 | Homepage | Preloader | Preloader persentase 0%→100% saat load (load pertama menit wall-clock, load kedua ~30 detik) | Tidak ada preloader — stack tampil langsung | Tidak — preloader adalah loading state, bukan animasi |
| 7 | Homepage | Reveal setelah "100%" | Layar putih kosong berganti ke stack gambar; tanpa fade/slide yang bisa dibedakan | Stack langsung terlihat | Tidak |
| 8 | Homepage | Hover pil nav | "RESEARCH" abu-abu → hitam secara instan, tanpa gerakan | Hover instan abu-abu → hitam, tanpa transisi | Tidak |
| 9 | Homepage | Footer | Tidak terlihat di screenshot; hanya ada di page data di akhir stack | Tidak ada di build | Tidak — teks page-data hanya di §12 |
| 10 | Research | Layout | Halaman putih polos, nav sama ("RESEARCH" hitam aktif), grid tersebar gambar kecil 3 baris, ~8 per baris, celah putih lebar, melanjut di bawah fold | Tampilan kedua di file yang sama: nav sama, grid 24 ubin placeholder netral dalam 3 baris dengan celah lebar | Tidak — gambar asli diganti placeholder netral |
| 11 | Research | Pernyataan | "Studio Curriculum 17® sees serendipity as an integral part of its creative process. Rather than resisting the randomness and chaos of AI, the studio leans into it, following its rabbit holes and exploring the unexpected. Studio Curriculum 17® is actively seeking out accidents, those magical, imperfect moments that elevate and sublimate its productions." | Sama, verbatim | Tidak |
| 12 | Research | Gambar termuat progresif | 8 gambar ter-decode dan 16 masih loading pada tangkapan pertama; lalu 22 ter-decode dan 2 masih loading | Grid tampil lengkap sebagai placeholder (keadaan loading tidak direplika) | Tidak — loading bukan animasi |
| 13 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 14 | Semua | Animasi | Kaskade diagonal digerakkan scroll (Terverifikasi, tidak tercatat); preloader, reveal, hover BELUM TERAMATI | Kaskade digerakkan scroll lewat JS (tanpa durasi timer); preloader/reveal/hover tidak dianimasikan | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto/ilustrasi asli tiap kartu (26 kartu homepage + ~24 gambar Research): build memakai placeholder netral abu-abu pucat; isi tiap foto hanya dideskripsikan di §5/§7 spesifikasi, bukan direplika sebagai gambar.
- Preloader persentase: loading state lingkungan (load pertama memakan menit wall-clock, sebagian saat tab lain dimuat paralel) — bukan animasi; build menampilkan stack langsung.
- Footer: hanya ada di page data, tidak terlihat di screenshot — hanya di §12, tidak di build.
- Durasi: tidak ada durasi CSS yang jelas milik animasi yang diamati browser (preloader dan kaskade digerakkan JS/Svelte) — semua durasi §8A "tidak tercatat".
