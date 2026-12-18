# Laporan Beda — Haven Supply West

- **URL:** https://havensupplywest.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-21-lapa (laporan-inspeksi-batch-21.md) + replika-infinitemachine-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://havensupplywest.example) dengan halaman produk Olto (https://havensupplywest.example) sebagai view terpisah dalam satu file.
- Semua teks di build disalin verbatim dari laporan: judul tab, header (kedua varian nav), hero, kartu kendaraan OLTO/P1, "Best Non-Cars on the Planet", "Our Story" (label + link, tanpa intro yang tidak tertangkap), 5 kutipan pers, 3 awards, "Test Ride", form newsletter versi pendek, footer, carousel Olto (3 tampilan), harga + wrap, "Built for the bike lane" + 4 statistik, "Customer Love" (tab + rating 4.9 + kartu pers + testimonial Paolo + 10 kutipan lengkap + "10+" + 3 kutipan terpotong), "Automotive Grade Class 2 E-Bike" (teks lengkap), "Every detail, considered." (5 kartu), fitur-fitur (terpotong), "Power when you need it." (4 blok), "Haven Supply West Security®" (6 item terpotong), "Endlessly Customizable" (4 aksesori terpotong), mounting points 01–09, "Technology Built Throughout" (4 item), "Service & Warranty" (5 baris), "Olto now available to order", form newsletter versi panjang.
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Foto hero + foto-foto lain | Foto nyata: wanita dengan cotton candy pink di Olto; wanita mengendarai Olto di jalan kota malam hari (taksi kuning); pengendara berhelm di New York; foto kendaraan Olto/P1; foto Test Ride | Panel berwarna dengan deskripsi foto sebagai teks | Tanpa aset eksternal; deskripsi foto ditulis sebagai teks di panel. |
| 2 | Carousel Olto | 3 tampilan foto Olto perak (front three-quarter, rear three-quarter, side profile) + "Previous slide" / "Next slide" + link "Video" | Panel deskripsi tampilan yang berganti saat klik Previous/Next; link "Video" data-dead | Foto asli tidak bisa direplika tanpa aset; deskripsi tampilan dipakai sebagai isi slide. Video tidak jalan di browser observasi, jadi link "Video" tidak mengarah ke mana-mana. |
| 3 | Paragraf intro "Our Story" | Paragraf intro panjang ADA di struktur halaman tapi teks lengkap TIDAK tertangkap | Label "Our Story" + link "Read Our Story" (data-dead) + catatan kecil bahwa paragraf intro tidak tertangkap | Isi intro tidak dikarang; catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. |
| 4 | Lima elemen video "Unable to play media." | Lima elemen video ditampilkan sebagai "Video 'Unable to play media.'" dan disabled di halaman Olto | Catatan di view Olto: 5 elemen video ditampilkan sebagai "Video 'Unable to play media.'" dan disabled — video tidak jalan di browser ini | Posisi masing-masing video tidak teridentifikasi di laporan; tidak dikarang posisinya. |
| 5 | Tab filter "Customer Love" | Tab "All" (terpilih), "Commuters", "Families", "Press" memfilter menurut tipe pengendara | Tab "All" menampilkan semua konten; klik "Commuters" / "Families" / "Press" menampilkan catatan bahwa isi filter itu tidak tertangkap | Isi filter selain "All" tidak tertangkap di laporan — tidak dikarang. |
| 6 | Tombol warna/wrap | "Black wrap", "Sand wrap", "Blush wrap", "Forest wrap", "Crimson wrap", "Request a custom color" | Tombol ditampilkan; klik hanya mengubah status terpilih (tanpa mengganti gambar kendaraan) | Efek pergantian tampilan tidak diuji di observasi; gambar kendaraan adalah panel deskripsi, bukan foto. |
| 7 | Menu "Vehicles" (halaman Olto) | Menu "Vehicles" bisa diklik, tertutup | Ditampilkan sebagai tombol; klik menampilkan catatan bahwa isinya belum teramati | Isi menu tidak tertangkap — tidak dikarang. |
| 8 | Teks terpotong | Banyak body terpotong di ekstraksi (diakhiri "stable, secure platform", "hidden foo", "high and low-beam funct", "Boost, reverse,", "ensures you sta", "apartment-frie", "installation ne", "tap the vehicle to wak", "notified via the I", "remote veh", "vehicle is l", "recommend Krypton", "12 Volt ba", "powder-coated steel,", "turns your handlebars", "for the ride. It is", "multi-purpose platfor", "automotive-grade", "just pr", "workmanship, batte", "through any fix,", "if you need t", "so beaut", "across roads, as", "designed a beauti") | Ditampilkan persis sampai titik terpotongnya, tanpa dilengkapi | Sesuai spek; tidak ada kelengkapan karangan. |
| 9 | "Automotive GradeClass 2 E-Bike" | Laporan menulis bentuk tanpa spasi "Automotive GradeClass 2 E-Bike" di satu tempat | Kedua bentuk ditampilkan: heading "Automotive Grade Class 2 E-Bike" dan catatan bentuk "Automotive GradeClass 2 E-Bike" seperti di laporan | Kedua bentuk dari laporan dipertahankan; bukan kesalahan penyalinan. |
| 10 | Link belum teramati | "P1", "Accessories", "Test Ride", "Configure Now", "View Tech Specs", "View the Olto technical specifications", "View" (aksesoris), "Order", "Learn more", "Read Our Story", "Read the The Verge review", "Read the TIME review", "Explore", "Explore P1", link footer, "Cart (0)" — tidak dibuka | Semua diberi data-dead (tidak mengarah ke mana-mana), kecuali "Olto" dan "Explore Olto" yang membuka view Olto di file yang sama | "Olto"/"Explore Olto" membuka view Olto adalah representasi (halaman Olto memang ada sebagai view terpisah); link aslinya tidak diklik saat observasi. |
| 11 | Form newsletter | Versi pendek homepage ("Email Address" + "Sign up"); versi panjang halaman Olto (First name, Last name, Email Address, Phone country, Phone Number, ZIP code, "Submit") — tidak diisi | Kedua form ditampilkan dengan field yang sama; submit data-dead (tidak mengirim apa-apa) | Form tidak dikirim; sesuai observasi. |
| 12 | Warna | Latar putih/abu-abu muda, teks hitam, merah untuk "OLTO" dan aksen, taksi kuning di foto | Nama warna CSS deskriptif saja (white, whitesmoke, lightgrey, grey, dimgrey, darkgrey, black, crimson, red, gold, silver) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 13 | Hero load pertama | Gambar hero pending/loading (1 gambar pending); load kedua ter-decode | Build langsung menampilkan hero lengkap (tanpa keadaan pending) | Keadaan pending load pertama adalah peristiwa observasi, bukan keadaan desain; tidak direplika sebagai keadaan tetap. |
| 14 | Awards ketiga | "NY" "NEW YORK" "PRODUCT DESIGN AWARDS" — nama/tahun tidak sepenuhnya terbaca di screenshot | Ditampilkan dengan catatan kecil bahwa nama/tahun award ini tidak sepenuhnya terbaca | Catatan kecil di build adalah penanda verifikasi, bukan bagian situs asli. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA cookie banner, TIDAK ADA popup, TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA alamat email atau nomor telepon di footer — tidak ditambahkan.
- TIDAK ADA alamat showroom — tidak ditambahkan.
- TIDAK ADA video yang jalan — tidak ditambahkan.
- TIDAK ADA form yang dikirim.
- TIDAK ADA item di cart (Cart (0) / 0).
- TIDAK ADA checkout yang dimulai (link "Order" tidak diklik).

## 4. YANG BELUM TERAMATI (tetap belum teramati di build)

- Paragraf intro "Our Story" (teks lengkap).
- Kelanjutan semua paragraf body halaman Olto yang terpotong.
- Nama/tahun lencana Awards ketiga.
- Isi filter "Customer Love" selain "All".
- Efek tombol warna/wrap dan isi/perilaku menu "Vehicles".
- Posisi masing-masing dari 5 elemen video "Unable to play media.".
- Isi di balik link yang tidak dibuka saat observasi (lihat baris 10 di atas).
- Durasi semua animasi: tidak tercatat (tidak ada milidetik yang dikarang di build; jeda transisi di build adalah pilihan representasi, bukan klaim durasi asli).

## 5. KESIMPULAN

- Build mereplika homepage + halaman produk Olto dari laporan, dengan teks verbatim dan struktur yang sama.
- Perbedaan utama adalah representasi tanpa aset: semua foto diganti panel/teks deskriptif; video tidak direplika (dicatat sebagai "Unable to play media."); intro "Our Story" tidak dikarang.
- Tidak ada teks, angka, harga, atau elemen yang dikarang di luar laporan.
