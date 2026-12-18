# Laporan Beda — Fieldnote Guild Works (gabungan No. 448)

Perbandingan antara situs asli (laporan inspeksi batch 50) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Media hero | Gambar/video tidak termuat — tampilan pertama abu-abu pucat kosong, teks putih nyaris tak terbaca | Placeholder abu-abu pucat dengan teks putih ("Hello." + 3 baris intro); gambar hero tidak dikarang | Tidak — sesuai kondisi teramati |
| 2 | Homepage | Headline "Hello." | Hanya bagian bawah huruf yang terlihat [terpotong] pada tangkapan layar | Ditulis lengkap "Hello." | Tidak — teksnya utuh, yang terpotong hanya framing tangkapan layar |
| 3 | Homepage | Baris intro pertama "One that looks at things differently." | Tidak terlihat di tangkapan layar mana pun (hanya di data halaman) | Tidak dibangun | Tidak — hanya dicatat di spec §12 |
| 4 | Homepage | Header inversion (putih → hitam saat scroll) | Perubahan warna instan saat scroll; durasi tidak tercatat | Header putih di atas hero (absolute, ikut ter-scroll); tidak ada inversi yang dianimasikan | Tidak — animasi berstatus BELUM |
| 5 | Homepage | Kartu karya (NZ Police, Inland Revenue, MAS, POWERSHOP, Safe Night Beds, BCITO, WELLINGTON NZ) | Foto asli; kartu muncul bertahap saat scroll (lazy load); gambar BCITO sempat hanya strip tipis | Placeholder berlabel, semua kartu tampil langsung tanpa efek reveal | Tidak — foto asli tidak tersedia; reveal berstatus BELUM |
| 6 | Homepage | Dropdown WORK | Tombol dengan dropdown; hover tidak membuka dropdown yang tertangkap | Tombol "WORK" tanpa dropdown | Tidak — tidak ada dropdown yang teramati |
| 7 | Homepage | Badge "Pin it!" Pinterest | Muncul di satu tampilan scroll | Tidak ada di build | Tidak — bukan elemen konten halaman |
| 8 | Homepage | Ikon sosial footer | Ikon kecil Instagram, LinkedIn, Facebook; label tidak terbaca | Kotak placeholder tanpa label | Tidak — label tidak teramati |
| 9 | Homepage | Baris copyright bawah footer | Di bawah frame yang tertangkap, tidak dikutip | Tidak dibangun | Tidak — tidak dikutip |
| 10 | EightyOneM | Konten halaman | "EightyOneM" / "Full Service Media Agency" / "INTRODUCTION" / teks intro / "OUR OFFERING" 9 poin / 3 judul bawah | Dibangun sebagai view kedua dengan teks yang sama | Tidak |
| 11 | EightyOneM | Teks isi di bawah 3 judul bawah | [terpotong] / di bawah frame, tidak dikutip | Tidak dibangun | Tidak — tidak dikutip |
| 12 | Semua | H1 kedua "We are Fieldnote Guild Works" | Hanya di HTML mentah (inline opacity:0), tidak terlihat di tangkapan layar | Tidak dibangun | Tidak — hanya dicatat di spec §12 |
| 13 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 14 | Semua | Loading screen, counter | Tidak ada yang terlihat | Tidak direplika | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Media hero dan foto kartu karya: diganti placeholder berlabel; tidak ada foto/gambar asli di build.
- Baris intro pertama hero, baris copyright footer, teks isi di bawah 3 judul EightyOneM, dan H1 "We are Fieldnote Guild Works": tidak terlihat di tangkapan layar — hanya dicatat di spec §12, tidak dibangun.
- Inversi warna header dan reveal kartu: berstatus BELUM (tanpa gerakan terukur) — tidak dianimasikan di build.
