# Spesifikasi Replika 1:1 — Bramble & Oak East — https://brambleoakeast.example

Gabungan No. 592 (DPS batch 79, CSSDA; DPS #392). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "Shop" dan "About", homepage dimuat ulang 1×, satu halaman kedua dibuka (Shop /en/collections/all). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman. PARTIAL: ujung bawah/footer tidak tercapai (daftar produk berulang).

## 1. Identitas

- Nama situs: Bramble & Oak East
- URL: https://brambleoakeast.example
- Jenis: situs toko makanan kaleng/toples (produk gourmet Spanyol), satu homepage panjang + halaman Shop.
- Bahasa: Inggris (dengan opsi Es / En / Fr).
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Hero hijau terang dengan dua kaleng besar dan H1 "LA JOYA".
- Lalu daftar produk yang sangat panjang: tile foto/video, marquee nama produk berulang, baris harga dengan "ADD ITEM" dan kontrol jumlah "− 1 +"; panel foto di kiri dan blok footer merah di samping grid saat scroll berlanjut.
- Produk yang sama muncul dua kali saat scroll (daftar berulang); ujung bawah/footer yang jelas tidak tercapai.
- Urutan halaman: header — hero — daftar produk (tile + marquee "FRIED TOMATO" + strip marquee kuning + baris harga) — panel foto kiri — blok footer merah.

## 3. Warna

- Latar hero hijau terang; teks hitam; aksen merah (huruf "En", kaleng tomat).
- Header putih saat di-scroll.
- Strip marquee kuning; latar tile produk biru gelap.
- Blok footer merah.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf sans-serif polos, besar, membulat; nama produk huruf kapital sans-serif.
- H1 "LA JOYA" huruf serif hitam besar, tersusun miring (staggered) di atas dua kaleng.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero terpusat dengan dua kaleng.
- Grid produk bertumpuk vertikal dengan panel foto tetap di kiri.
- Marquee selebar layar di antara tile produk.
- Blok footer merah muncul di samping grid saat scroll berlanjut.

## 6. Komponen

- Header: "Contact" "About" [logo] "Shop" / "Es / En / Fr" ("En" merah) / ikon keranjang.
- Hero: dua kaleng besar + H1 "LA JOYA" + kata samping "Bueno" / "de Verdad".
- Marquee "FRIED TOMATO" berulang; strip marquee kuning.
- Tile produk (foto/video) dengan nama, harga, kontrol jumlah "− 1 +" dan tombol "ADD ITEM".
- Panel foto kiri (pria berjaket kuning dengan kaleng bertumpuk).
- Blok footer merah: "Terms of service" / "Legal notice" / "Refund & shipping policy".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "LA JOYA" (huruf serif hitam besar, staggered, di atas dua kaleng)
- Kata samping: "Bueno" / "de Verdad"
- Header: "Contact" "About" "Shop" / "Es / En / Fr" ("En" merah)
- Harga terverifikasi: "Fried Tomato" "€4,95" "ADD ITEM"; "Chopped Artichoke" "€3,95" "ADD ITEM"; "Boneless Pickled Quail" "€18,36" "SOLD OUT"; "WHITE BEANS WITH BONELESS PICKLED PARTRIDGE" "€7,85" "ADD ITEM"
- Kontrol jumlah: "− 1 +"
- Marquee: "FRIED TOMATO" (berulang); strip kuning "…et products • Our Gourme[terpotong]"
- Label toples: "PERDIZ DESHUESADA con alubia blanca" / "LA JOYA" / "ALUBIA BLANCA" / "CON PERDIZ deshuesada" / "Hecho con ... en Castilla - La Mancha" [terpotong]
- Label kaleng: "TOMATE FRITO DE MURCIA" [terpotong] / "Artichoke hearts 12-14 pieces" [terpotong]
- Blok footer merah: "Terms of service" / "Legal notice" / "Refund & shipping policy"

## 8. Animasi

- Load: kaleng hero tampil dari sudut berbeda tiap load (label depan lalu label nutrisi belakang; kaleng tomat miring).
- Scroll: latar header hijau→putih saat daftar produk mulai.
- Scroll: strip marquee kuning, teks bergerak horizontal.
- Scroll: tile produk + panel foto kiri slide/berganti saat grid di-scroll.
- Hover 2× pada "Shop" dan "About": tidak ada perubahan.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — kaleng hero tampil dari sudut berbeda tiap load (label depan lalu label nutrisi belakang; kaleng tomat miring) | BELUM | tidak tercatat | Konten beda antar load, bukan animasi terverifikasi |
| 2 | Scroll — latar header hijau→putih saat daftar produk mulai | BELUM | tidak tercatat | Tukar warna/state, tanpa gerakan |
| 3 | Scroll — strip marquee kuning, teks bergerak horizontal | Terverifikasi | tidak tercatat | Teks marquee bergerak horizontal |
| 4 | Scroll — tile produk + panel foto kiri slide/berganti saat grid di-scroll | Terverifikasi | tidak tercatat | Tile produk dan panel foto kiri slide/berganti saat grid di-scroll |
| 5 | Hover "Shop"/"About" — tidak ada perubahan | BELUM | tidak tercatat | Di-hover 2×; tidak ada perubahan pada kedua pass |

Terverifikasi: 2 animasi. Belum: 3 animasi.

## 9. Halaman kedua

- "Shop" → https://brambleoakeast.example
- Isi yang terlihat: header kini putih dengan "Shop" merah, "Contact" "About" hitam, "Es / En / Fr", ikon keranjang; hero hijau "From the garden" / "TO" (kecil, dengan tanda hati) / "your home"; "Bueno" kiri, "de Verdad" kanan; tombol "×" berlingkar di kanan atas; di bawahnya tile produk berupa tangan bersarung chainmail memegang kaleng. Tidak ada harga yang terlihat di screenshot itu.
- Halaman Shop ini dibangun di build sebagai second view di file yang sama (klik "Shop"; tombol "×" kembali ke homepage).
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL: ujung bawah/footer homepage TIDAK tercapai (daftar produk berulang) → §12.
- Hanya 4 harga yang terverifikasi (Fried Tomato €4,95; Chopped Artichoke €3,95; Boneless Pickled Quail €18,36 SOLD OUT; WHITE BEANS WITH BONELESS PICKLED PARTRIDGE €7,85). Harga lain TIDAK terverifikasi → §12.
- Teks label kaleng/toples ("PERDIZ DESHUESADA con alubia blanca", "TOMATE FRITO DE MURCIA", "Artichoke hearts 12-14 pieces") adalah teks pada label/gambar — di build tampil sebagai teks pada placeholder kaleng/toples yang bersangkutan.
- Strip marquee kuning terpotong di layar ("…et products • Our Gourme[terpotong]") — hanya fragmen yang terlihat yang dibangun; bagian terpotong → §12.
- Kontrol jumlah "− 1 +" + tombol "ADD ITEM" di build statis (tanpa logika keranjang).
- Daftar produk berulang — di build keempat produk terverifikasi tampil dua kali, sesuai pengamatan.
- Kaleng hero tampil dari sudut berbeda tiap load (§8A BELUM) — di build statis, satu sudut saja.
- Latar header hijau→putih (§8A BELUM) adalah ganti state, bukan gerakan — di build diimplementasikan sebagai ganti class langsung tanpa transisi.
- Marquee dan tile slide di build diimplementasikan dengan durasi stand-in — durasi asli "tidak tercatat" di §8A, jadi nilai durasi di build adalah stand-in yang diungkap di sini dan di laporan-beda, bukan nilai terukur situs: marquee "FRIED TOMATO" 20 detik per putaran, strip marquee kuning 18 detik per putaran, tile/panel foto slide/fade in 0,6 detik.
- Tidak ada yang diketik; tidak ada tautan eksternal yang dibuka.

## 12. Yang TIDAK direplika / tidak teramati

- Harga selain keempat harga terverifikasi di §7 — tidak dikutip dan tidak dibangun.
- Section "HOW SPAIN'S TOP CHEFS COOK WITH OUR PRODUCTS" + nama chef + "© Bramble & Oak East 2026 Website by Guillaume" TIDAK terlihat di screenshot — tidak dibangun.
- Ujung bawah/footer homepage yang pasti — tidak tercapai di screenshot (daftar terus berulang) — tidak dibangun sebagai footer penutup.
- Bagian terpotong dari strip marquee kuning ("…et products • Our Gourme[terpotong]") — hanya fragmen terlihat yang dibangun; sisanya tidak dikutip.
- Tidak ada video yang terlihat bergerak; tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
