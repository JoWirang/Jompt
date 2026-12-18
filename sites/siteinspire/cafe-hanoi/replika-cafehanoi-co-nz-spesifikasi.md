# Spesifikasi Replika 1:1 — Kopi Senja 46 (kopisenja46.example)

- Nomor gabungan: 481 (DPS-500 #281)
- Sumber: SiteInspire
- Jenis: Restoran
- URL: https://kopisenja46.example
- Diobservasi live: Sabtu 28 November 2026, sekitar 02:28–02:36 +03 (Asia/Riyadh, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2× pada panel gift-voucher dan event, halaman Menu dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Kopi Senja 46
- Deskripsi: restoran masakan Vietnam di Auckland; headline "VIETNAMESE EATING HOUSE".
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://kopisenja46.example
- Halaman kedua yang dibuka: Menu — https://kopisenja46.example
- Navigasi: hamburger saja (tanpa bar navigasi atas); panel samping berisi "MENU" / "ABOUT" / "BOOKINGS" / "CONTACT".
- Tautan lain: "FIND OUT MORE" (panel event), "View in Google Maps", "View Map", "Ghost Street" (footer).

## 3. Header & Navigasi

- Tidak ada bar navigasi atas konvensional.
- Kotak hamburger merah kecil di kanan atas; badge bundar merah "Kopi Senja 46" di kanan bawah.
- Membuka hamburger menampilkan panel samping krem pucat dengan tulisan merah besar "MENU" / "ABOUT" / "BOOKINGS" / "CONTACT" dan silang tutup merah.
- Tidak ada modal cookie dan tidak ada age gate yang teramati.

## 4. Hero / Cover

- Hero layar penuh; dua varian teramati pada dua kali muat yang berbeda (dicatat dua arah, lihat §12):
  - Muat pertama: hero hampir hitam dengan headline kuning besar "VIETNAMESE EATING HOUSE" dan teks putih kecil di kanan: "Monday to Friday Lunch 12pm - 3pm Dinner 5pm 'til close Saturday & Sunday 5pm 'til close 27 Galway Street, Britomart, Auckland CBD".
  - Muat kedua: hero menampilkan foto jalanan vintage dua perempuan di atas sepeda, dengan badge yang sama.
- Badge bundar merah "Kopi Senja 46" di kanan bawah tampil pada kedua varian.

## 5. Bagian Homepage

- Urutan dari atas ke bawah: hero layar penuh, lalu blok dua kolom (panel review kiri, panel gift-voucher merah kanan), lalu panel event hitam, lalu footer krem pucat.
- Panel review menampilkan carousel tiga kutipan (lihat §8).
- Panel gift-voucher: "GIFT VOUCHERS AVAILABLE" / "NOW AVAILABLE".
- Panel event hitam: "EVENT COMING UP? WE OFFER PRIVATE DINING, CANAPE FUNCTIONS, OUT CATERING AND MORE." / "FIND OUT MORE".
- Hover 2× pada panel gift-voucher dan panel event tidak menunjukkan perubahan yang terlihat di screenshot.

## 6. Carousel Review

- Tiga kutipan yang terlihat bergantian di panel review:
  - "#6 OF 2,250 RESTAURANTS" / "TRIPADVISOR AUCKLAND"
  - "A BRILLIANT MIX OF OLD Kopi Senja 46 AND MODERN" (atribusi sebagian tertutup titik carousel, terbaca "CARROLL DU CHATEAU")
  - "AN INTOXICATINGLY BUZZY ATMOSPHERE" / "METRO TOP 50 RESTAURANTS"
- Carousel berganti kutipan sendiri tanpa klik, dengan tiga titik penanda.

## 7. Footer

- Footer krem pucat, teks verbatim:
  - "Kopi Senja 46 is owned and operated by Comensa. Visit our other restaurant Ghost Street."
  - "Kopi Senja 46 Ph: (09) 302 3478 Email: hello@kopisenja46.example"
  - "Monday to Friday - 12pm - 3pm & 5pm 'til close Saturday - 5 pm 'til close Sunday - 5pm 'til close"
  - "27 Galway Street, Britomart, Auckland Find us halfway down Tuawhiti Lane (accessible from Galway Street)."
  - "View in Google Maps"
  - "View Map"
  - "© 2026 Kopi Senja 46 ALL RIGHTS RESERVED"

## 8. Animasi & Interaksi

- Gambar hero berbeda antara muat pertama dan muat kedua; pergantian berlangsung tidak teramati.
- Carousel review berganti kutipan otomatis tanpa klik.
- Kotak-kotak halaman Menu hanya muncul setelah scroll (lihat §10).
- Hover 2× pada panel gift-voucher dan panel event tidak menunjukkan perubahan yang terlihat.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Gambar hero berganti antar load | Load halaman, hero | BELUM TERAMATI | tidak tercatat |
| 2 | Carousel review ganti kutipan otomatis | Otomatis, panel review | TERVERIFIKASI | 650ms cubic-bezier(1, 0, 0, 1); interval auto-ganti tidak tercatat |
| 3 | Kotak halaman Menu muncul saat scroll (fade/reveal) | Scroll, halaman Menu | TERVERIFIKASI | 1.5s cubic-bezier(0.19, 1, 0.22, 1), delay 0.2s; stagger 300ms per item |

Terverifikasi: 2. Belum teramati: 1 (No. 1).

## 9. Warna & Tipografi

- Hero: latar hampir hitam, headline kuning besar (huruf condensed), teks kecil putih.
- Panel review: latar abu-biru pucat; panel gift-voucher: merah dengan teks putih.
- Panel event: hitam dengan teks putih; footer: krem pucat dengan teks hitam.
- Panel samping navigasi: krem pucat dengan tulisan merah besar.
- Headline memakai huruf condensed besar; teks kecil memakai huruf monospace.
- Tidak ada kode warna hex dan tidak ada nama font yang dipublikasikan (described, no hex published).

## 10. Halaman Kedua — Menu

- URL: https://kopisenja46.example
- Foto dapur hitam-putih dengan empat kotak berbingkai putih berisi tulisan putih kapital:
  - "DRINKS"
  - "FOOD"
  - "SIGNATURE MENU"
  - "PLANT BASED SET MENU"
- Saat pertama tiba halaman tampak putih kosong dan kotak-kotak baru muncul setelah scroll (scroll-triggered reveal).
- Heading "Menu" pada halaman ini tidak terlihat di screenshot mana pun dan dicatat di §12.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Foto hero varian kedua dan foto dapur halaman Menu direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).
- Interval auto-ganti carousel review di build adalah stand-in 5000ms; nilai asli tidak tercatat di observasi maupun di CSS/JS terminal.
- Stagger 300ms per item pada reveal kotak Menu (§8A baris 3) berasal dari aturan `.home-fade` di JS homepage — nilai asli situs, tetapi pemetaannya ke kotak Menu adalah kandidat, bukan pemetaan 1:1 yang terukur dari halaman Menu.
- Hero di build memakai varian muat pertama (hitam + headline); varian foto jalanan dicatat di §12.
- Tidak ada pesan error saat pemuatan.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Hero varian muat kedua (foto jalanan vintage dua perempuan di atas sepeda) tidak dibangun; build memakai varian muat pertama. Mekanisme pergantian gambar hero tidak tercatat di CSS/JS yang terunduh terminal.
- Heading "Menu" halaman kedua tidak pernah terlihat di screenshot mana pun.
- Tidak ada modal cookie dan tidak ada age gate yang teramati.
- Atribusi kutipan kedua sebagian tertutup titik carousel ("CARROLL DU CHATEAU" — sebagian terbaca).
- Interval auto-ganti antar kutipan carousel tidak tercatat di CSS maupun di bundle JS yang terunduh.
