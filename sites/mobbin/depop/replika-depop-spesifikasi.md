# Spesifikasi Replika 1:1 — ArcadeNine North (iOS Cart & Bag)

- **URL Mobbin:** https://arcadeninenorth.example
- **JENIS:** Layar aplikasi iOS — Cart / Bag, daftar bertumpuk dikelompokkan per penjual (dua penjual terlihat)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: ArcadeNine North
- URL Mobbin: https://arcadeninenorth.example
- Jenis: layar aplikasi iOS — Cart / Bag, daftar bertumpuk dikelompokkan per penjual
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "ArcadeNine North iOS Cart & Bag Screen"
- Mobbin tags: "Stacked List", "Toolbar", "Button", "Adding to Cart & Bag", "Purchasing & Ordering".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Screenshot ponsel lebih tinggi dari satu viewport, sehingga grup penjual bawah dibaca setelah scroll halaman Mobbin.
- Halaman checkout / penawaran (di balik tombol "Checkout" / "Make offer"): tidak dibuka saat observasi — BELUM TERAMATI.
- Tab "Selling": tidak dibuka saat observasi — BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Teks: hitam (nama penjual, harga, judul); abu-abu (teks sekunder, "1 item", "Active yesterday", teks bundle).
- Warna hijau hanya dipakai untuk "+ free shipping".
- Ikon api di bawah foto: pink/merah.
- Tombol "Make offer": putih dengan teks hitam dan outline hitam tipis.
- Tombol "Checkout": hitam solid dengan teks putih.
- Tab "Buying" terpilih: teks hitam dengan garis bawah hitam; tab "Selling": teks abu-abu.
- Chip "2 items": abu-abu muda.
- Divider antar grup: abu-abu muda.
- Foto produk: foto asli (jaket denim gelap; gaun garis hitam-putih) — di build diganti blok placeholder berwarna deskriptif.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Judul "Bag": bold, terpusat.
- Nama penjual ("sallyscloset", "ruiray") dan harga ("SGD 22", "SGD 14"): bold, hitam.
- Baris sekunder ("1 item", "Active yesterday", "+ free shipping", "In 8+ people's bags"): lebih kecil, abu-abu (kecuali "+ free shipping" yang hijau).
- Teks kotak bundle ("Add more items" / "to make a bundle"): abu-abu, rata tengah, dua baris.
- Teks tombol "Make offer" dan "Checkout": bold / regular, hitam di atas putih dan putih di atas hitam.
- Tab "Buying" / "Selling": kecil; "Buying" hitam bold, "Selling" abu-abu.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame). Frame lebih tinggi dari rasio ponsel biasa karena screenshot lebih tinggi dari satu viewport (lihat laporan beda).
- Status bar di paling atas layar.
- Top bar: chevron kembali kiri, judul "Bag" terpusat, ikon tiga titik "..." kanan.
- Toolbar tipis dua item di bawah top bar: "Buying" (kiri, terpilih) / "Selling" (kanan).
- Chip kecil "2 items" abu-abu muda di kiri, di bawah toolbar.
- Grup penjual 1: header penjual (avatar + nama di kiri, harga di kanan), lalu foto produk di kiri dengan kotak bundle dashed di kanan, lalu baris api "In 8+ people's bags", lalu dua tombol berdampingan, lalu divider.
- Grup penjual 2: pola yang sama (header, foto + kotak bundle, baris api "In 5+ people's bags", dua tombol, divider).
- TIDAK ADA tab bar bawah — layar berakhir di tombol "Checkout" kedua dan divider.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Top bar — chevron kembali + judul "Bag" + ikon "..."
3. Toolbar — "Buying" (terpilih) / "Selling"
4. Chip — "2 items"
5. Grup penjual 1 — header "sallyscloset" / "1 item" / "SGD 22" / "+ free shipping"
6. Grup penjual 1 — foto jaket denim ("SGD 22") + kotak bundle "Add more items" / "to make a bundle"
7. Grup penjual 1 — "In 8+ people's bags" + tombol "Make offer" / "Checkout"
8. Divider
9. Grup penjual 2 — header "ruiray" / "Active yesterday" / "1 item" / "SGD 14" / "+ free shipping"
10. Grup penjual 2 — foto gaun garis ("SGD 14") + kotak bundle yang sama
11. Grup penjual 2 — "In 5+ people's bags" + tombol "Make offer" / "Checkout"
12. Divider (layar berakhir di sini — tidak ada tab bar bawah)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Top bar
- Satu baris di bawah status bar.
- Kiri: chevron / panah kembali menunjuk kiri.
- Tengah: judul bold "Bag", terpusat.
- Kanan: ikon "more" tiga titik ("...").

### 7.3 Toolbar "Buying" / "Selling"
- Kontrol tipis horizontal dua item di bawah top bar.
- Kiri: "Buying" — terpilih (teks hitam, dengan garis bawah hitam).
- Kanan: "Selling" — teks abu-abu.

### 7.4 Chip "2 items"
- Chip kecil membulat abu-abu muda di kiri, di bawah toolbar, dengan ikon kecil (tanda mirip list/filter).
- Teks verbatim: "2 items" (chip menunjukkan jumlah 2 item).

### 7.5 Grup penjual 1 — header
- Kiri: avatar (lingkaran gelap dengan badge biru kecil di kanan bawahnya) dan nama penjual bold hitam "sallyscloset" (dengan tanda mirip verifikasi setelahnya); di bawah nama, teks abu-abu kecil "1 item".
- Kanan: harga bold hitam "SGD 22", di bawahnya teks hijau kecil "+ free shipping".

### 7.6 Grup penjual 1 — foto dan kotak bundle
- Kiri: satu foto produk — jaket/kemeja denim gelap di atas latar gelap, dengan label harga gelap kecil di kiri bawah foto bertuliskan "SGD 22".
- Kanan: kotak kosong ber-border dashed dengan ukuran yang sama dengan foto, berisi tanda "+" besar dan teks abu-abu rata tengah dua baris:
  - "Add more items"
  - "to make a bundle"

### 7.7 Grup penjual 1 — baris api dan tombol
- Di bawah foto: ikon kecil mirip api berwarna pink/merah dan teks abu-abu: "In 8+ people's bags".
- Dua tombol dalam satu baris, pasangan lebar penuh, lebar sama dengan celah kecil:
  - Kiri: tombol putih dengan teks hitam dan outline hitam tipis — "Make offer"
  - Kanan: tombol hitam solid dengan teks putih — "Checkout"

### 7.8 Divider 1
- Garis horizontal tipis abu-abu muda di bawah tombol grup penjual 1.

### 7.9 Grup penjual 2 — header
- Kiri: avatar (lingkaran abu-abu gelap dengan "RL" putih) dan nama penjual bold hitam "ruiray"; di bawah nama, ikon centang/jam hijau kecil dan teks abu-abu kecil "Active yesterday", lalu teks abu-abu kecil "1 item".
- Kanan: harga bold hitam "SGD 14", di bawahnya teks hijau kecil "+ free shipping".

### 7.10 Grup penjual 2 — foto dan kotak bundle
- Kiri: satu foto produk — gaun garis hitam-putih di atas permukaan bermotif terang, dengan label harga gelap kecil di kiri bawah foto bertuliskan "SGD 14".
- Kanan: kotak kosong ber-border dashed yang sama dengan tanda "+" besar dan teks:
  - "Add more items"
  - "to make a bundle"

### 7.11 Grup penjual 2 — baris api dan tombol
- Di bawah foto: ikon kecil mirip api berwarna pink/merah dan teks abu-abu: "In 5+ people's bags".
- Dua tombol dalam satu baris, sama seperti grup 1:
  - Kiri: tombol putih outline hitam tipis — "Make offer"
  - Kanan: tombol hitam solid — "Checkout"

### 7.12 Divider 2 (akhir layar)
- Garis horizontal tipis abu-abu muda di bawah tombol grup penjual 2.
- TIDAK ADA tab bar bawah yang terlihat di layar ini — layar berakhir di tombol "Checkout" kedua dan divider.

## 8. KOMPONEN & INTERAKSI

- Chevron kembali kiri atas — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Ikon tiga titik "..." kanan atas — tampak bisa diketuk; isinya BELUM TERAMATI.
- Tab "Buying" / "Selling" — "Buying" terpilih; tab "Selling" tidak dibuka — BELUM TERAMATI.
- Chip "2 items" — tampak bisa diketuk; isinya BELUM TERAMATI.
- Dua area dashed "Add more items to make a bundle" — tampak bisa diketuk; perilakunya BELUM TERAMATI.
- Untuk tiap penjual: tombol "Make offer" dan tombol "Checkout" — tampak bisa diketuk; tidak ada penawaran atau checkout yang dimulai saat observasi.
- Tidak ada input teks, toggle, atau checkbox yang terlihat di layar ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada yang diketuk; tidak ada penawaran atau checkout yang dimulai).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Perpindahan tab "Buying" / "Selling" | Ketuk — toolbar atas | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk chip "2 items" | Ketuk — chip di bawah toolbar | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk area dashed "Add more items" | Ketuk — kotak bundle dashed | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk tombol "Make offer" | Ketuk — tombol putih per penjual | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk tombol "Checkout" | Ketuk — tombol hitam per penjual | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar "Bag" terbuka pada tab "Buying" dengan chip "2 items" dan dua grup penjual.
2. Ketuk tab "Selling": isi BELUM TERAMATI (tidak dibuka).
3. Ketuk chip "2 items": isi BELUM TERAMATI.
4. Ketuk area dashed "Add more items to make a bundle": perilaku BELUM TERAMATI.
5. Ketuk "Make offer" atau "Checkout" per penjual: halaman di baliknya BELUM TERAMATI (tidak ada penawaran atau checkout yang dimulai).
6. Scroll ke bawah melewati divider kedua: tidak ada konten lebih lanjut yang terlihat di capture — layar berakhir di situ.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait, lebih tinggi dari satu viewport). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada tab bar bawah di layar ini — layar berakhir di tombol "Checkout" kedua dan divider.
- Tidak ada penjual ketiga — hanya dua grup penjual yang terlihat ("sallyscloset" dan "ruiray").
- Tidak ada halaman checkout atau penawaran — tombol "Checkout" dan "Make offer" tidak diklik.
- Tidak ada isi tab "Selling" — tab tidak dibuka.
- Tidak ada input teks, toggle, atau checkbox di layar ini.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada pill "See similar" milik Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Tujuan chevron kembali, ikon tiga titik "...", dan chip "2 items": BELUM TERAMATI.
- Isi tab "Selling": BELUM TERAMATI.
- Perilaku area dashed "Add more items to make a bundle": BELUM TERAMATI.
- Halaman di balik tombol "Make offer" dan "Checkout": BELUM TERAMATI.
- Apa yang ada di bawah divider kedua (jika ada): BELUM TERAMATI — capture berakhir di situ.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Rasio tinggi frame (screenshot lebih tinggi dari satu viewport): diperkirakan dari capture (lihat laporan beda).
