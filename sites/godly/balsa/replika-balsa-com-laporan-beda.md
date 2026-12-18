# Laporan Beda — Clearway Nine (gabungan No. 379)

Perbandingan antara situs asli (laporan inspeksi batch 36 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner + header | Banner pil hitam "We just got acquired by Glean! Learn more"; header "Clearway Nine" + "Product", "Pricing", "Customers", "Changelog", "Resources", "Log in", "Try for free" | Sama, verbatim; banner pil hitam, header sticky | Tidak |
| 2 | Homepage | Hero | "The docs your team will actually love" + subjudul + "Try for free" + "No credit card required" + dokumen "Moss and Friends, Issue 8" + deretan avatar | Sama, verbatim; dokumen sebagai kartu putih, avatar sebagai lingkaran placeholder netral | Tidak |
| 3 | Homepage | Logo row | "Companies like yours use Clearway Nine" (tanpa nama perusahaan tercatat) | Sama; hanya judul baris, tanpa logo yang dikarang | Tidak |
| 4 | Homepage | How it works | "Write" / "Organize" / "Publish" + deskripsi verbatim + tombol "Explore Clearway Nine AI" (teks terlihat di screenshot) | Sama, verbatim; tombol "Explore Clearway Nine AI"; screenshot sebagai kartu placeholder netral | Tidak |
| 5 | Homepage | Build anything + content hub | "Write and edit together", "Keep everyone in sync", "Docs", "Wikis", "Guides", "Blogs" + kalimat pengantar | Sama, verbatim | Tidak |
| 6 | Homepage | Beautiful docs + Enterprise | "Turn text into rich media", "Use AI to write and edit faster", "Enterprise ready" + daftar fitur + badge "SOC 2" | Sama, verbatim | Tidak |
| 7 | Homepage | Pricing | Free $0 / Growth $12 /user /mo / Scale $49 /user /mo, lengkap verbatim + "Try Clearway Nine free for 14 days" | Sama, verbatim, tiga kartu | Tidak |
| 8 | Homepage | Footer | "Docs for building software" + kolom Product / Resources / Company + "© 2023 Clearway Nine, Inc." | Sama, verbatim | Tidak |
| 9 | Homepage | Header frosted | Header menjadi bar frosted/blur saat scroll — perubahan instan, tanpa gerakan bertahap | Sama; class frosted ditambah instan saat scroll (tanpa transisi berwaktu), blur sesuai nilai CSS terukur | Tidak — perubahan instan, bukan animasi |
| 10 | Homepage | Hover Try for free / Log in | Hover 2× masing-masing: tidak ada perubahan terlihat | Tidak ada efek hover di build (statis) | Tidak |
| 11 | Homepage | Load | Halaman muncul seketika, tanpa loader, pop-up, atau banner cookie; tidak ada animasi entrance/loop | Sama; tampil seketika, tanpa loader | Tidak |
| 12 | Homepage | Banner blur sekali | Banner terlihat blur sekali saat reload (satu frame, sebab tidak diketahui) | Banner dibangun tajam seperti tampilan normal | Tidak — bukan animasi |
| 13 | Security | Halaman kedua | "Clearway Nine RESPONSIBLE DISCLOSURE POLICY" lengkap verbatim, statis | Didokumentasikan di spesifikasi §10; tidak dibangun sebagai halaman terpisah di build | Tidak — build hanya homepage |
| 14 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Screenshot produk dan avatar hero: tujuh avatar dilaporkan gagal load meskipun terlihat; screenshot tidak bisa dipakai di file mandiri — build memakai kartu placeholder netral + lingkaran avatar netral + teks yang tercatat, tanpa gambar.
- Nama perusahaan di baris logo "Companies like yours use Clearway Nine" tidak tercatat dalam laporan — tidak dikarang.
- Halaman kedua Security didokumentasikan lengkap di spesifikasi §10, tetapi build hanya mencakup homepage (satu file) — tautan "Security" di build data-dead.
- Inspeksi terminal menemukan NOL token durasi di seluruh CSS situs (0 transition, 0 animation, 0 keyframes, 0 easing) — semua durasi §8A tetap "tidak tercatat" dan build statis; satu-satunya nilai CSS yang dipakai di build adalah blur header 32px sebagai perubahan keadaan instan, bukan animasi.
- Kontradiksi tombol "Explore Clearway Nine AI" (screenshot) vs "Explore our AI-powered features" (ekstraksi) dicatat kedua versinya di spesifikasi §12; build memakai teks terlihat di screenshot.
