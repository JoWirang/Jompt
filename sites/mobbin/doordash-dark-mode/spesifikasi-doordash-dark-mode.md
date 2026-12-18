# Spesifikasi — Cinder Works 38 iOS Dark Mode (batch 272, #1357, Mobbin)

- Mobbin: https://cinderworks38.example
- Judul halaman Mobbin: "Cinder Works 38 iOS Dark Mode Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot diam aplikasi Cinder Works 38 iOS dalam dark mode, edge-to-edge tanpa bingkai/bezel perangkat (tampilan halaman Mobbin menambahkan sudut membulat di atas gambar; file sumber itu sendiri persegi panjang). Latar hitam/charcoal sangat gelap di seluruhnya; semua teks body putih atau abu-abu muda, harga putih, warna aksen merah/oranye-merah Cinder Works 38.

## §2 Header & footer
- Status bar: latar hitam/hitam sangat gelap. Kiri: "9:41" putih, dengan panah lokasi putih kecil tepat di kanannya. Tengah: pill Dynamic Island hitam, nyaris tidak bisa dibedakan dari latar hitam. Kanan: bar sinyal seluler putih, ikon Wi-Fi, dan ikon baterai hampir penuh.
- Header aplikasi (gelap, latar yang sama): kiri, "X" putih (tutup) di dalam tombol lingkaran abu-abu gelap; tengah, judul putih tebal "El Grullense Grill"; kanan, outline hati putih di dalam lingkaran abu-abu gelap dan ikon tiga titik vertikal putih "⋯" di dalam lingkaran abu-abu gelap.
- Baris tab/kategori tepat di bawah header: ikon daftar/burger putih kecil, ikon kaca pembesar/pencarian putih, lalu "Most Ordered" putih tebal dengan underline putih (aktif), dan "Beverages/Bebidas" abu-abu.
- Bar navigation bawah (charcoal gelap, sedikit lebih muda daripada latar utama): empat item, kiri ke kanan — "Home" (ikon rumah, merah/oranye, aktif/terpilih), "Pickup" (ikon orang berjalan, abu-abu), "Browse" (kaca pembesar di atas garis horizontal, abu-abu), "Me" (ikon orang-dalam-lingkaran, abu-abu); label dalam warna yang sama dengan ikonnya.
- Home indicator: pill/bar horizontal putih pendek, di tengah, tepat di atas bawah layar aplikasi.
- Di bawah home indicator, di dalam file sumber 720 × 1681, ada strip gelap yang ditambahkan Mobbin (bukan konten aplikasi Cinder Works 38): wordmark Cinder Works 38 di kiri dan teks abu-abu di tengah "curated by Mobbin" — TIDAK dibangun.

## §3 Hero & bagian layar
- Baris heading bagian: "Featured Items" putih tebal besar di kiri; "See all (25)" merah/oranye kecil di kanan (di tepi paling kanan gambar).
- Grid "Featured Items" — 2 baris penuh terlihat, 3 kolom, dengan kolom ketiga terpotong di tepi kanan file. Setiap item adalah foto makanan (sudut membulat, di atas latar meja kayu) dengan tombol "+" lingkaran hitam (plus putih) yang tumpang tindih dengan sudut kanan bawahnya, lalu, di bawah foto, nama item putih tebal, lalu harga dan ikon outline jempol ke atas + "% (jumlah)" abu-abu muda, dan untuk dua item badge pill abu-abu gelap.
  - Baris 1, kolom 1: foto dua potong burrito di atas piring hitam. "Super Burrito" / "$14.50 · 👍 89% (46)" / badge "#2 Most Liked".
  - Baris 1, kolom 2: foto kentang/nachos berisi dengan siraman saus putih. "Meaty Fries" / "$14.00 · 👍 89% (38)" / badge "#3 Most Liked".
  - Baris 1, kolom 3 (terpotong): foto hidangan dengan saus putih, hanya potongan sempit yang terlihat. Nama "Super…" (terpotong), harga "$14.0…" (terpotong).
  - Baris 2, kolom 1: foto dua potong burrito dibungkus foil di atas piring hitam. "Regular Burrito" / "$13.50 · 👍 78% (19)" — tanpa badge.
  - Baris 2, kolom 2: foto gelas plastik bening tinggi berisi minuman oranye dingin (Aguas Frescas) di atas kayu. "Aguas Frescas" / "$6.00 · 👍 90% (21)" — tanpa badge.
  - Baris 2, kolom 3 (terpotong): foto item makanan dibungkus/di piring, hanya potongan. Nama "Califo…" (terpotong), harga "$15.0…" (terpotong).
- Banner merah: strip lebar penuh merah gelap/maroon dengan ikon kamera putih kecil di kiri, teks merah merah muda "Earn credit by sharing a photo of select items", dan chevron merah muda "›" di kanan.
- Warna: latar hitam/charcoal sangat gelap; teks putih/abu-abu muda; harga putih; aksen merah/oranye-merah Cinder Works 38; banner merah gelap/maroon dengan teks merah muda; navigation bawah charcoal gelap; home indicator putih.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "El Grullense Grill", "Most Ordered", "Beverages/Bebidas".
- H1: "Featured Items" (satu H1 — heading bagian besar di layar).
- "See all (25)".
- "Super Burrito", "$14.50", "89% (46)", "#2 Most Liked", "Meaty Fries", "$14.00", "89% (38)", "#3 Most Liked", "Super…" [terpotong], "$14.0…" [terpotong], "Regular Burrito", "$13.50", "78% (19)", "Aguas Frescas", "$6.00", "90% (21)", "Califo…" [terpotong], "$15.0…" [terpotong].
- "Earn credit by sharing a photo of select items".
- "Home", "Pickup", "Browse", "Me".

## §5 Formulir
- Tidak ada kolom input. Tidak ada search bar di layar ini.

## §6 Harga
- Harga item: "$14.50", "$14.00", "$14.0…" [terpotong], "$13.50", "$6.00", "$15.0…" [terpotong].
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni. Angka "% (jumlah)" adalah rating suka item, bukan testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" + Dynamic Island (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "El Grullense Grill" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris tab "Most Ordered" / "Beverages/Bebidas" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Featured Items" + "See all (25)" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Grid item makanan 2 baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Banner merah "Earn credit…" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Navigation bawah + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto makanan dan ikon dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Harga item: "$14.50", "$14.00", "$14.0…" [terpotong], "$13.50", "$6.00", "$15.0…" [terpotong].
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Cinder Works 38 iOS Dark Mode Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Dark Mode", "Switching to Dark Mode", pill "See similar" (UI Mobbin), bagian "Explore similar screens", strip "curated by Mobbin" di bawah home indicator.
- Terminal: halaman Mobbin terdownload (459.069 byte) — CSS-nya milik Mobbin, bukan layar Cinder Works 38, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Terpotong di tepi kanan: seluruh kolom ketiga grid (nama item ketiga, harga, dan sebagian besar foto dan tombol "+"-nya di kedua baris). Pemotongan ini ada di file sumber Mobbin itu sendiri (720 × 1681 px, dibuka langsung dan dikonfirmasi pada zoom 1:1), bukan sekadar crop tampilan halaman. Nama penuh yang mungkin ("Super …", "Califo…") dan digit akhir harga-harganya tidak bisa dibaca dan tidak ditebak — dibangun persis sebagaimana terpotong.
- Dynamic Island ada tetapi hampir tidak ada kontras dengan status bar hitam, jadi outline persisnya tidak terbaca jelas.
- Tidak ada tombol/total keranjang/tas, alamat pengiriman, waktu pengiriman, search bar, banner promo, atau header rating/jarak restoran — tangkapan dimulai di dalam menu restoran di "Featured Items". Tidak ada baris ketiga item di bawah baris kedua; banner merah "Earn credit…" mengikuti baris kedua langsung.
- Pill Mobbin "See similar" menutupi tengah navigation bawah di tampilan halaman Mobbin saja; di file sumber, keempat item navigation bawah sepenuhnya terlihat.
