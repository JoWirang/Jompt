# Spesifikasi Replika 1:1 — Pebble Craft Co (pebblecraftco.example)

- Nomor gabungan: 312 (DPS-500 #112)
- Sumber: Landbook
- Jenis: E-commerce / Fashion
- URL: https://pebblecraftco.example
- Diobservasi live: Jumat 27 November 2026, sekitar 15:48–15:58 UTC (18:48–18:58 Asia/Riyadh). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Pebble Craft Co
- Deskripsi: merek kacamata (eyewear) handmade yang terinspirasi Tangier, perjalanan, dan seni bercerita; didirikan 2020 oleh Bina Bellweather, suaminya, dan Valeria Rook.
- Bahasa tampilan: Inggris. Mata uang tampilan: riyal Saudi (SAR), sebagaimana terlihat pada situs live.

## 2. Peta Situs

- Homepage: https://pebblecraftco.example
- Halaman kedua yang dibuka: About us — https://pebblecraftco.example
- Navigasi header: "Shop Journal Search" (kiri); "Brand Account Bag 00" (kanan).
- Tautan footer: "About / Contact / FAQ / Privacy policy / Terms & Conditions".

## 3. Header & Navigasi

- Bar pengumuman di atas, berputar antara dua pesan:
  - "Inspired by the prolific and tumultuous city of Tangier — Welcome to Pebble Craft Co."
  - "A Gift from Pebble Craft Co: A Limited-Edition Zine with Every Purchase. While Stocks Last."
- Header: kiri "Shop Journal Search"; kanan "Brand Account Bag 00". Wordmark "Pebble Craft Co" besar dengan huruf kapital berjarak di tengah header.
- Kontrol "Brand" membuka menu: "About us / Contact / FAQ's" (apostrof sebagaimana ditampilkan). Menu ini muncul saat diklik; tidak ada gerak geser/pudar yang teramati pada pembukaannya.
- Hover pada "Shop" (2×): tidak ada menu dan tidak ada perubahan yang terlihat.
- Huruf: huruf kapital kecil biasa untuk navigasi; huruf kapital besar berjarak untuk wordmark "Pebble Craft Co".

## 4. Hero

- Hero berupa foto besar berwarna abu-abu pucat berisi tumpukan kacamata hitam, dengan dua thumbnail kecil di tengah kakinya, satu tajam dan satu buram.
- Tautan belanja di hero:
  - "Shop Icons 33"
  - "Shop Jadhb 52"
  - "Shop All 08"
- Latar: putih. Teks: hitam.

## 5. Bagian Homepage

- Grid produk selebar lima kolom, dengan foto produk berlatar abu-abu pucat.
- Teks merek di footer (terpotong di data halaman): "Pebble Craft Co is inspired by Tangier, travel, and the art of storytelling. Founded in 2020 by Bina Bel…" — teks lengkap ada di halaman About (lihat §10).
- Bagian lain di luar yang tercatat di atas tidak terverifikasi.

## 6. Produk

- Contoh produk, harga dalam riyal Saudi sebagaimana terlihat pada situs live:
  - "Sama | Myrrh Acetate | Grey Lens — Sama 1,950.00 SR"
  - "Ihya 1,850.00 SR"
  - "Gambia 1,850.00 SR"
  - "Noor 1,850.00 SR"
  - "Dil 1,850.00 SR"
  - "Agha 1,850.00 SR"
  - "Gray 1,850.00 SR"
  - "Ruh 1,450.00 SR"
  - "Saudade 1,950.00 SR"
  - "Mektoub 1,700.00 SR"
  - "Bamba 1,950.00 SR"
  - "Quwa 1,850.00 SR"
  - "Leila 1,950.00 SR"
  - "Junayd 1,850.00 SR"
  - "Nazim 1,950.00 SR"
  - "Daryan 1,850.00 SR"
- Lencana yang terlihat: "NEW", "BESTSELLER", "POPULAR", "LAST ITEM". Pemetaan lencana ke produk tertentu tidak tercatat.
- Setiap produk memiliki kontrol berbentuk hati "Toggle wishlist" (35 buah di seluruh halaman) dan dua gambar di data halaman.
- Hover pada produk "Sama" (2×): gambar tile berubah antara tampilan model dan tampilan produk sendiri; tidak ada perubahan harga, lencana, atau tombol yang terlihat. Ini adalah perubahan keadaan saat hover (state), bukan animasi gerak.

## 7. Footer

- Newsletter footer: "Sign up and receive 10% off on your first order"; "Email address"; "Subscribe" (nonaktif sampai alamat dimasukkan — tidak ada yang dimasukkan).
- Tautan: "About / Contact / FAQ / Privacy policy / Terms & Conditions".
- "Saudi Arabia LOCATION SAR ر.س CURRENCY"
- "INSTAGRAM / FACEBOOK / SPOTIFY"
- "2026© Pebble Craft Co ALL RIGHTS RESERVED"
- "CREDITS"

## 8. Animasi & Interaksi

- Satu-satunya animasi yang terverifikasi adalah bar pengumuman yang berputar antara dua pesannya (pesan berubah antar tampilan).
- Thumbnail hero yang satu tajam dan satu buram adalah keadaan statis; tidak ada crossfade atau geseran yang terlihat berubah.
- Perubahan gambar produk saat hover terjadi seketika tanpa gerak yang teramati — dicatat sebagai keadaan hover, bukan animasi.
- Gambar yang memuat buram lalu menajam adalah efek pemuatan (loading), bukan animasi; efek ini TIDAK direplika di build.
- Menu "Brand" muncul saat diklik tanpa gerak geser/pudar yang teramati — dicatat BELUM TERAMATI sebagai animasi.
- Hover "Shop" tidak membuka menu apa pun.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Bar pengumuman berganti pesan (2 pesan) | Otomatis, atas halaman | Terverifikasi | tidak tercatat |
| 2 | Thumbnail hero, satu tajam / satu buram | Otomatis, hero, di bawah foto hero | BELUM TERAMATI | tidak tercatat |
| 3 | Gambar produk berubah (model ↔ produk sendiri) | Hover, tile produk Sama | BELUM TERAMATI | tidak tercatat |
| 4 | Gambar memuat buram lalu menajam | Muat / scroll, halaman About dan grid produk | BELUM TERAMATI | tidak tercatat |
| 5 | Menu "Shop" terbuka | Hover, header | BELUM TERAMATI | tidak tercatat |
| 6 | Menu "Brand" terbuka | Klik, header | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 (No. 1). Belum teramati: 5 (No. 2, 3, 4, 5, 6).

## 9. Warna & Tipografi

- Latar: putih. Teks: hitam. Foto produk berlatar abu-abu pucat.
- Huruf: huruf kapital kecil biasa untuk navigasi; huruf kapital besar berjarak untuk wordmark "Pebble Craft Co".
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua — About us

- URL: https://pebblecraftco.example
- Teks verbatim:
  - "Pebble Craft Co is inspired by Tangier, travel, and the art of storytelling. Founded in 2020 by Bina Bellweather, her husband and Valeria Rook, we transform personal memories, global cultures, and creative perspectives into distinctive handcrafted eyewear. Due to the founders' acclaimed backgrounds in fashion, the brand transforms colors, cultures, and characters into distinctive designs. Each style reflects a specific love of exploration, craftsmanship, and expression."
- Halaman berlanjut ke grid belanja di bawah teks tersebut, dan foto model besarnya tampak buram (placeholder resolusi rendah yang menajam saat memuat) pada tampilan yang diambil.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Muat pertama tampil sebagai halaman putih kosong dengan gambar yang masih memuat; konten muncul setelah muat ulang dan saat scroll. Kondisi pemuatan ini adalah keadaan lingkungan dan TIDAK direplika di build.
- Semua foto produk, foto hero, dan foto model direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada banner cookie yang teramati di situs ini pada tampilan apa pun.
- Pop-up newsletter ("Sign up and receive 10% off…") terlihat di atas grid saat scroll. Pop-up ini TIDAK direplika di build.
- Lencana "NEW", "BESTSELLER", "POPULAR", "LAST ITEM" tercatat sebagai lencana yang terlihat, tetapi produk mana yang memakai lencana mana tidak tercatat; pemetaan lencana tidak dikarang.
- Foto model besar di halaman About yang tampak buram adalah placeholder pemuatan; efek buram-lalu-tajam TIDAK direplika di build.
- Teks merek di footer yang terpotong di data halaman ("Founded in 2020 by Bina Bel…") dilengkapi hanya oleh teks lengkap di halaman About (§10); tidak ada teks tambahan yang dikarang.
