# Laporan Beda — Arunika North (iOS Available Promos)

- **URL Screenvault:** https://arunikanorth.example
- **JENIS:** Layar aplikasi iOS — available promos (satu layar; capture terpotong di tengah kartu promo ke-4)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Screenvault dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Kartu promo ke-4 | Hanya tepi atas terlihat ("$20 off purchases"); sisa kartu terpotong, home-indicator bar melintasi bagian yang terlihat | Kartu ke-4 ditampilkan hanya tepi atasnya ("$20 off purchases" + logo placeholder), terpotong oleh tepi bawah frame (overflow tersembunyi) | Amati kartu ke-4 penuh lalu bangun | Medium |
| 2 | Layar aplikasi | Logo merchant | Optiview — persegi biru gelap dengan logo mirip kacamata putih; GoldMark Jewellery — logo biru muda / putih kecil | Logo digambar sebagai blok warna dengan glyph placeholder (kacamata SVG sederhana / huruf "M") | Pakai logo asli saat tersedia | Low |
| 3 | Layar aplikasi | Logo "plus" di banner | Logo "plus" kecil oranye / merah di kiri banner | Lingkaran oranye dengan tanda "+" putih | Gambar ulang logo sesuai aslinya | Low |
| 4 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 5 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 6 | Layar aplikasi | Opsi kontrol "Sort" | Tidak dibuka saat observasi | Kontrol "Sort" tidak melakukan apa-apa saat diklik (opsi belum teramati) | Observasi opsi sort lalu bangun | Medium |
| 7 | Layar aplikasi | Tombol "Enter Promo Code" | Tidak ada kode promo yang dimasukkan | Tombol tidak melakukan apa-apa saat diklik (perilaku belum teramati) | Observasi alur kode promo lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Header: "My Promos" besar bold hitam rata kiri, "Sort" kecil gelap di kanan atas dengan ikon sort (panah atas / bawah).
- Pill "Arunika North Pay" outline tipis gelap di bawah judul.
- Kartu putih kode promo: "Got a Promo code?" bold dengan ikon tag outline kecil, tombol "Enter Promo Code" pill outline.
- Banner gradasi lembut peach / oranye: logo "plus" oranye / merah, "Get 2x $1 off Arunika North Pay" bold gelap, "Enjoy exclusive bonuses, Promos, higher Cashback on Arunika North Plus." lebih kecil gelap, tombol lingkaran putih dengan panah kanan gelap di ujung kanan.
- Kartu promo 1: badge "New" pill biru teks putih menumpang sudut kiri atas, "$60 off purchases", "Min spend $450", "Arunika North Pay • Optiview", "Starts on Feb 18, 2025.", tombol "Coming Soon" teks biru di atas pill biru pucat.
- Kartu promo 2: "$15 off purchases", "Min spend $300", "Arunika North Pay • GoldMark Jewellery", "Use by Mar 31, 2025.", tombol "Shop Now".
- Kartu promo 3: "$10 off purchases", "Min spend $200", "Arunika North Pay • GoldMark Jewellery", "Use by Mar 31, 2025.", tombol "Shop Now".
- Kartu promo 4: hanya tepi atas "$20 off purchases" yang terlihat, terpotong di tepi bawah frame; tidak ada bottom navigation yang dibangun.
- Chrome halaman Screenvault (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — umpan balik ketuk kontrol "Sort", umpan balik ketuk tombol "Enter Promo Code", umpan balik ketuk banner peach, umpan balik ketuk tombol "Coming Soon" / "Shop Now", scroll daftar promo; semua durasi "tidak tercatat".
- Opsi kontrol "Sort".
- Perilaku tombol "Enter Promo Code" dan isi field kode promo.
- Tujuan banner peach dan tombol panahnya.
- Perilaku tombol "Coming Soon" / "Shop Now".
- Isi kartu promo ke-4 dan kartu setelahnya — gambar terpotong di tengah kartu ke-4.
- Ada tidaknya bottom navigation di bawah potongan.
- Ukuran persis frame ponsel dan tiap elemen; posisi persis potongan kartu ke-4 di tepi bawah frame.
