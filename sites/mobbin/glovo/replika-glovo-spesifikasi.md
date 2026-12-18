# Spesifikasi Replika 1:1 — Terra & Clay Studio (iOS Shop & Storefront)

- **URL Mobbin:** https://terraclaystudio.example
- **JENIS:** Layar aplikasi iOS — shop & storefront (satu layar; bagian bawah layar terlihat penuh sampai home indicator)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: Terra & Clay Studio
- URL Mobbin: https://terraclaystudio.example
- Jenis: layar aplikasi iOS — shop & storefront
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "Terra & Clay Studio iOS Shop & Storefront Screen"
- Mobbin tags: "Shop & Storefront", "Badge", "Searching & Finding". Alt text: "Terra & Clay Studio iOS Shop & Storefront Screen containing Badge UI element".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari toko "The Dirty Vegans" (misalnya keranjang / checkout): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih / abu-abu sangat muda.
- Foto hero: foto makanan (burger / sandwich dalam bungkus kertas di permukaan gelap).
- Badge kecil putih membulat di kiri bawah foto hero.
- Nama toko: hitam bold besar; bintang rating hitam / gelap; info pengiriman abu-abu kecil.
- Search field: pill abu-abu muda, teks placeholder abu-abu.
- Heading "Promotions": teks gelap bold; ikon diskon kecil kekuningan di kiri.
- Baris promo: latar putih; thumbnail foto sandwich merah muda; judul teks gelap sedang; harga teks gelap bold; harga lama abu-abu kecil dicoret; label "-20%" di atas highlight kuning pucat; deskripsi abu-abu pendek.
- Tombol "+" tiap baris promo: hijau pucat.
- Baris bawah "Reach 10,00 € to save 1,99 € in fees!": strip latar sangat pucat; angka bernuansa hijau / gelap.
- Home indicator: bar gelap pendek di tengah paling bawah.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Nama toko "The Dirty Vegans": bold besar, gelap.
- Rating "4.7 (1k+)": teks gelap dengan bintang; "1k+" lebih kecil abu-abu.
- Info pengiriman dan pengiriman gratis: kecil, abu-abu.
- Placeholder search: abu-abu.
- Heading "Promotions": bold, gelap.
- Judul promo: teks gelap sedang; harga bold gelap besar rata kanan; harga lama kecil abu-abu dicoret; deskripsi abu-abu pendek.
- Baris bawah fees: kecil, abu-abu / hijau, rata tengah.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Foto hero full-width menempati sekitar seperempat atas layar, dengan badge putih kecil di kiri bawah foto.
- Blok nama toko di bawah foto, di atas latar putih; strip tiga thumbnail kecil di kanan area nama toko (sebagian terlihat).
- Search field pill abu-abu muda lebar penuh di bawah blok nama toko.
- Heading "Promotions" dengan ikon diskon di kiri dan panah ">" di kanan.
- Daftar promo vertikal: dua baris promo putih bertumpuk.
- Baris bawah fees di strip sangat pucat, rata tengah.
- Home indicator gelap pendek di tengah paling bawah; TIDAK ADA tab bar bawah.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Foto hero makanan + badge putih kecil di kiri bawah foto
3. Blok nama toko — "The Dirty Vegans" / "4.7 (1k+)" / "20-35 min • 2.7 km" / "Free delivery on orders above 20,00 €" + strip 3 thumbnail kecil di kanan
4. Search field — "Search in The Dirty Vegans"
5. Heading — "Promotions" (ikon diskon kiri, panah ">" kanan)
6. Promo 1 — "The dirty vegan lunch deal" / "13,68 €" / "17,10 €" dicoret / "-20%" / "Sandwiches, desserts and drinks" + tombol "+"
7. Promo 2 — "The dirty combo, homemade sausage roll + sandwich" / "12,72 €" / "15,90 €" dicoret / "-20%" / deskripsi terpotong + tombol "+"
8. Baris bawah — "Reach 10,00 € to save 1,99 € in fees!"
9. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Foto hero
- Foto full-width makanan (burger / sandwich dalam bungkus kertas di permukaan gelap), menempati sekitar seperempat atas layar.
- Di kiri bawah foto menumpang badge / kartu kecil putih membulat.
- Foto hero dan thumbnail promo adalah satu-satunya foto; tidak ada ilustrasi lain.

### 7.3 Blok nama toko
- Di bawah foto, di atas latar putih.
- Nama toko verbatim, besar bold gelap, rata kiri atas: "The Dirty Vegans".
- Rating verbatim dengan ikon bintang (bintang gelap / hitam): "4.7 (1k+)" — "1k+" dalam teks abu-abu lebih kecil di bawah / kanan.
- Info pengiriman verbatim, teks abu-abu kecil di bawah nama: "20-35 min • 2.7 km".
- Info pengiriman gratis verbatim, teks kecil: "Free delivery on orders above 20,00 €" (angka euro tampil sebagai "20,00 €").
- Strip horizontal kecil tiga thumbnail membulat / lingkaran (foto makanan) di kanan area nama toko — sebagian terlihat.

### 7.4 Search field
- Pill abu-abu muda membulat, lebar penuh, dengan ikon kaca pembesar dan teks placeholder abu-abu.
- Placeholder verbatim: "Search in The Dirty Vegans".

### 7.5 Heading "Promotions"
- Heading verbatim, bold teks gelap: "Promotions".
- Ikon tag / diskon kecil kekuningan di kiri heading.
- Panah kanan ">" di ujung kanan baris yang sama.

### 7.6 Promo 1
- Baris / kartu putih: thumbnail foto makanan persegi kecil di kiri (foto sandwich merah muda), judul teks gelap sedang di tengah, harga bold gelap di kanan atas, harga lama abu-abu kecil dicoret di bawahnya, label "-20%" di atas latar kuning pucat, deskripsi abu-abu pendek di bawah.
- Tombol "+" hijau pucat kecil di kanan bawah baris promo.
- Teks verbatim:
  - Judul: "The dirty vegan lunch deal"
  - Harga: "13,68 €" (besar, rata kanan)
  - Harga lama: "17,10 €" (lebih kecil, dicoret, rata kanan di bawah harga)
  - Label: "-20%" (di atas highlight kuning pucat)
  - Deskripsi: "Sandwiches, desserts and drinks"

### 7.7 Promo 2
- Gaya baris sama seperti promo 1 (thumbnail persegi kiri, judul tengah, harga kanan atas, harga lama dicoret, label "-20%", tombol "+" hijau pucat kanan bawah).
- Teks verbatim:
  - Judul: "The dirty combo, homemade sausage roll + sandwich"
  - Harga: "12,72 €"
  - Harga lama: "15,90 €" (dicoret)
  - Label: "-20%" (highlight kuning pucat)
  - Deskripsi: "A dirty dawg (homemade sausage roll with mushrooms and caramelized onions, ..." — deskripsi TERPOTONG di tengah kalimat di bawah area kartu yang terlihat; sisanya tidak terbaca — JANGAN lengkapi kalimatnya.

### 7.8 Baris bawah fees
- Baris verbatim, rata tengah, teks kecil abu-abu / hijau: "Reach 10,00 € to save 1,99 € in fees!"
- Baris ini duduk di strip latar sangat pucat; angka tampil bernuansa hijau / gelap.

### 7.9 Home indicator
- Bar gelap pendek di tengah paling bawah, di bawah baris fees.
- Bagian bawah layar ponsel TERLIHAT penuh di sini: TIDAK ADA tab bar bawah — layar berakhir di baris fees dan home indicator.

## 8. KOMPONEN & INTERAKSI

- Search field ("Search in The Dirty Vegans") — tampak bisa diketuk / diketik; perilakunya tidak diuji — BELUM TERAMATI.
- Baris "Promotions" dengan panah ">" — tampak bisa diketuk; tujuannya tidak dibuka — BELUM TERAMATI.
- Dua tombol "+" di baris promo — tampak bisa diketuk (tambah ke keranjang); perilakunya tidak diuji — BELUM TERAMATI.
- Daftar promo yang bisa di-scroll — promo di bawah promo 2 tidak terlihat — BELUM TERAMATI.
- Tidak ada toggle, checkbox, atau form terisi yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk search field | Ketuk — search pill di bawah blok toko | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk baris "Promotions" | Ketuk — heading Promotions dengan panah ">" | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol "+" promo | Ketuk — tombol "+" kanan bawah baris promo | BELUM TERAMATI | tidak tercatat |
| 4 | Scroll daftar promo | Geser — daftar promo vertikal | BELUM TERAMATI | tidak tercatat |
| 5 | Perubahan baris bawah fees saat pesanan bertambah | Tambah item — strip "Reach 10,00 €..." | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar toko "The Dirty Vegans" terbuka dengan foto hero, nama toko, rating, dan info pengiriman.
2. Ketuk search field "Search in The Dirty Vegans": perilakunya BELUM TERAMATI (tidak diuji).
3. Ketuk baris "Promotions" (panah ">"): tujuannya BELUM TERAMATI (tidak dibuka).
4. Ketuk tombol "+" pada baris promo: perilakunya BELUM TERAMATI (tidak diuji); perubahan baris fees juga BELUM TERAMATI.
5. Scroll daftar promo ke bawah: promo di bawah promo 2 BELUM TERAMATI (tidak terlihat di capture).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada tab bar bawah di layar ini (layar berakhir di baris fees dan home indicator).
- Tidak ada kelanjutan deskripsi promo 2 — deskripsi terpotong di tengah kalimat ("A dirty dawg (homemade sausage roll with mushrooms and caramelized onions, ...").
- Tidak ada promo di bawah promo 2 yang terlihat di capture.
- Tidak ada toggle, checkbox, atau form terisi.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Perilaku search field, baris "Promotions", dan tombol "+" promo: BELUM TERAMATI.
- Promo di bawah promo 2 (jika ada): BELUM TERAMATI.
- Kelanjutan deskripsi promo 2: BELUM TERAMATI — terpotong di tengah kalimat.
- Perubahan baris fees saat item ditambah ke keranjang: BELUM TERAMATI.
- Isi badge putih kecil di kiri bawah foto hero: tidak dicatat di laporan — BELUM TERAMATI (hanya bentuknya yang tercatat: kartu kecil putih membulat).
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
