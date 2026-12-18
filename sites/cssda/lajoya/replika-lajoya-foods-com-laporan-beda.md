# Laporan Beda — Bramble & Oak East (gabungan No. 592)

Perbandingan antara situs asli (laporan inspeksi batch 79) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — kaleng hero dari sudut berbeda tiap load | Kaleng tampil dari sudut berbeda tiap load (label depan lalu label nutrisi belakang; kaleng tomat miring) | Kaleng statis, satu sudut | Tidak — konten beda antar load, bukan animasi terverifikasi (§8A BELUM) |
| 2 | Homepage | Header hijau→putih saat daftar produk mulai | Latar header berubah hijau→putih saat daftar produk mulai | Header ganti class hijau→putih saat scroll (ganti state langsung, tanpa transisi) | Tidak — tukar warna/state, tanpa gerakan (§8A BELUM) |
| 3 | Homepage | Strip marquee kuning | Teks bergerak horizontal | Teks "…et products • Our Gourme" bergerak horizontal (CSS animation, durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 4 | Homepage | Marquee "FRIED TOMATO" | Teks "FRIED TOMATO" berulang | Marquee berulang bergerak horizontal (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi (bagian dari baris 3/4); durasi asli "tidak tercatat" |
| 5 | Homepage | Tile produk + panel foto kiri slide/berganti | Tile produk dan panel foto kiri slide/berganti saat grid di-scroll | Tile + panel foto slide/fade in saat masuk view (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 6 | Homepage | Hover "Shop"/"About" | Tidak ada perubahan pada kedua pass | Tidak ada efek hover | Tidak — §8A BELUM, tampil statis |
| 7 | Homepage | Harga | Hanya 4 harga terverifikasi: Fried Tomato €4,95; Chopped Artichoke €3,95; Boneless Pickled Quail €18,36 SOLD OUT; WHITE BEANS WITH BONELESS PICKLED PARTRIDGE €7,85 | Keempat harga dibangun verbatim; tidak ada harga lain | Tidak — harga lain §12 |
| 8 | Homepage | Label kaleng/toples | "PERDIZ DESHUESADA con alubia blanca" / "LA JOYA" / "ALUBIA BLANCA" / "CON PERDIZ deshuesada" / "Hecho con ... en Castilla - La Mancha"; "TOMATE FRITO DE MURCIA"; "Artichoke hearts 12-14 pieces" | Teks label dibangun pada placeholder kaleng/toples yang bersangkutan | Tidak — teks label/gambar (§11) |
| 9 | Homepage | Kontrol jumlah + ADD ITEM | Kontrol "− 1 +" + tombol "ADD ITEM" | Dibangun statis (tombol tidak mengubah apa pun) | Tidak — tanpa logika keranjang |
| 10 | Homepage | Daftar produk berulang | Produk yang sama muncul dua kali saat scroll | Keempat produk dibangun dua kali | Tidak — sesuai pengamatan |
| 11 | Homepage | Panel foto kiri | Pria berjaket kuning dengan kaleng bertumpuk | Placeholder berlabel "[Foto] ..." | Tidak — foto asli adalah aset gambar |
| 12 | Homepage | Blok footer merah | "Terms of service" / "Legal notice" / "Refund & shipping policy" terlihat mid-scroll di kiri | Dibangun sebagai blok merah (tautan mati) | Tidak |
| 13 | Homepage | Footer/ujung bawah | Tidak tercapai (daftar terus berulang) | Tidak dibangun footer penutup | Tidak — PARTIAL, §12 |
| 14 | Homepage | Strip marquee kuning terpotong | "…et products • Our Gourme[terpotong]" | Hanya fragmen terlihat yang dibangun; bagian terpotong tidak dikutip | Tidak — §12 |
| 15 | Second view | Shop /en/collections/all | Header putih ("Shop" merah); hero hijau "From the garden" / "TO" / "your home"; "Bueno" / "de Verdad"; tombol "×" berlingkar; tile tangan bersarung chainmail memegang kaleng; tidak ada harga terlihat | Dibangun sebagai second view (klik "Shop"; tombol "×" kembali ke homepage); tile tanpa harga | Tidak — second view |
| 16 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto kaleng/toples dan foto-foto asli: aset gambar; build memakai placeholder berlabel.
- PARTIAL: ujung bawah/footer homepage tidak tercapai (daftar produk berulang) — tidak dibangun sebagai footer penutup (§12).
- Harga selain keempat harga terverifikasi: tidak dikutip dan tidak dibangun (§12).
- Section "HOW SPAIN'S TOP CHEFS COOK WITH OUR PRODUCTS" + nama chef + "© Bramble & Oak East 2026 Website by Guillaume": tidak terlihat di screenshot — tidak dibangun (§12).
- Bagian terpotong dari strip marquee kuning: hanya fragmen terlihat yang dibangun; sisanya tidak dikutip (§12).
- Durasi stand-in di build (BUKAN nilai terukur situs, diungkap di §11 spesifikasi): marquee "FRIED TOMATO" 20 detik per putaran, strip marquee kuning 18 detik per putaran, tile/panel foto slide/fade in 0,6 detik. Ganti state header hijau→putih tanpa durasi (ganti class langsung).
- Inspeksi terminal: 0 nilai TERPETAKAN ke §8A (2 kandidat, 3 tidak terpetakan) — durasi marquee tidak ada di CSS (gerak digerakkan JS), semua sel Durasi §8A tetap "tidak tercatat"; nilai CSS terukur hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
