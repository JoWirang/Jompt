# Laporan Beda — Tidewater Goods Works (replika vs situs asli)

- **URL:** https://tidewatergoodsworks.example
- **JENIS SITUS:** Toko online tas — Tidewater Goods Works (Australia, AUD)
- **Tanggal observasi:** 27 Nov 2026, Env 1
- **Sumber:** laporan inspeksi DPS batch 24 (laporan-inspeksi-batch-24-dps.md) — bagian No. 317 — + replika-crumpler-com-spesifikasi.md + data inspeksi terminal (terminal-inspeksi-batch-24.md)
- **Build yang dibandingkan:** index.html (satu file; homepage + view About dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Strip bawah | "FREE SHIPPING FOR ORDERS ABOVE $100 AUD" tetap di bawah layar, teks diam | Strip tetap di bawah layar, teks diam | Tidak perlu diperbaiki — sudah sama | Low |
| 2 | Homepage | Country dialog | Dialog "Are you browsing from Saudi Arabia? ..." muncul saat reload | Dialog TIDAK direplika di build (teks hanya di §12 spesifikasi) | Tidak perlu diperbaiki — dialog tidak pernah direplika di build | Low |
| 3 | Homepage | Hero / produk | Foto split hero (tas oranye / tas hitam) dan foto produk | Panel placeholder berlabel; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 4 | Homepage | Footer | Tombol "PONG" (tidak diklik saat observasi) | Tombol tampil tetapi inert | Uji perilaku tombol pada situs asli bila tersedia; sampai saat itu biarkan inert | Low |
| 5 | Homepage | Footer | Kolom email signup (tidak diisi saat observasi) | Kolom tampil tetapi nonaktif | Tidak perlu diperbaiki — kolom tidak pernah diisi saat observasi | Low |
| 6 | Homepage | FOR EVERY OCCASION / BRACE / SHOP THE COLLAB / Tidewater Goods Works Radio | Isi selain judul tidak tercatat di laporan | Hanya judul section | Tidak perlu diperbaiki — tidak boleh dikarang | Low |
| 7 | Halaman kedua About | Gambar utama | Gambar di separuh kanan masih memuat / kosong saat observasi | Panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 8 | Semua | Warna dan font | Nilai persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, merah — bukan kode hex); font memakai keluarga generik sans-serif; nilai terukur ada di section INSPEKSI TERMINAL pada prompt final | Tidak perlu diperbaiki di build — build tetap tanpa hex/nama font | Medium |
| 9 | Semua | Semua gambar | Foto/gambar situs asli (hero, produk, About) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 10 | Semua | Animasi | 0 animasi terverifikasi; 6 BELUM TERAMATI | Semua statis tanpa gerakan | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: "SHOP" "INFO" "HELP" "HOME" "SEARCH" — "Tidewater Goods Works Radio Player" — "CART (0)".
- Hero: blok merah "Tidewater Goods Works // NEW Tidewater Goods Works" — "Shop Now".
- "BEST SELLERS": kelima produk dengan harga "$109.95" / "$49.95" / "$89.95" / "$109.95" / "$99.95".
- "Shop By Category": delapan kategori "EVERYDAY" "LAPTOP" "TRAVEL" "TOTE" "TECH" "PHOTO" "ACCESSORIES" "COLLABS".
- Footer: teks perkenalan lengkap + "Read More" — "AUSTRALIA - AUD $" — "FAQ" "CONTACT" "REPAIRS" "STORES" "POLICIES" "T&C'S" — tombol "PONG".
- Halaman kedua About: "Tidewater Goods Works" "(Since 1995)" + kedua paragraf verbatim.
- Strip bawah tetap: "FREE SHIPPING FOR ORDERS ABOVE $100 AUD" berulang + tombol "Close promotion banner".
- Tidak ada cookie banner — tidak ada yang ditambahkan di build.
- Tidak ada login gate dan tidak ada age gate — tidak ada yang ditambahkan di build.
- Tidak ada scroll fade/reveal — build statis saat scroll.
- Tidak ada dropdown nav saat hover — build statis.
