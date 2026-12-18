# Spesifikasi Replika 1:1 — Arunika Lab (arunikalab.example)

- Nomor gabungan: 319 (DPS-500 #119)
- Sumber: Landbook
- Jenis: E-commerce / Fashion
- URL: https://arunikalab.example
- Diobservasi live: Jumat 27 November 2026, sekitar 15:48–16:00 UTC (18:48–19:00 Asia/Riyadh). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Arunika Lab
- Deskripsi: toko perlengkapan lari (running) di Melbourne, Australia.
- Bahasa tampilan: Inggris. Mata uang tampilan: dolar Australia (AUD); pemilih mata uang "USD $" terlihat di header.

## 2. Peta Situs

- Homepage: https://arunikalab.example
- Halaman kedua yang dibuka: About Us — https://arunikalab.example
- Navigasi header: "Shop", "Brands", "News", "SEARCH", "USD $", ikon akun dan tas.
- Tautan footer: "ABOUT US", "TERMS AND CONDITIONS", "RETURNS AND EXCHANGES", "SHIPPING AND DELIVERY", "PRIVACY AND COOKIES POLICY", "SITEMAP".

## 3. Header & Navigasi

- Bar pengumuman hitam, teks hijau terang: "adidas Adizero Evo SL ATR by UT x UTA | Live Now" berulang.
- Header putih: "Arunika Lab®" ("Arunika Lab" berwarna hijau), "Shop", "Brands", "News", "SEARCH", "USD $", ikon akun dan tas.
- Hover pada "Brands" (2×): garis bawah muncul pada hover — keadaan hover, bukan animasi.
- Hover pada "Shop" (2×): tidak ada dropdown yang terbuka.
- Huruf: teks hitam biasa; huruf kapital besar biasa untuk "LATEST" / "SEASONAL" / "NEWS".

## 4. Hero

- Hero dua panel: sepatu norda di atas kerikil, dan pelari adidas.
- Tidak ada judul hero yang tercatat; teks hero adalah pop-up newsletter (lihat §12 — pop-up TIDAK direplika di build).
- Latar: putih. Teks: hitam; hijau terang untuk bar pengumuman dan kata "Arunika Lab".

## 5. Bagian Homepage

- "LATEST" — contoh produk:
  - "Satisfy PeaceShell™ Running Cap – Ghost" "$90.00 AUD"
  - "Hoka Mafate X" "$359.99 AUD"
  - "Nike Pegasus Premium" "$310.00 AUD"
  - "adidas Adizero Evo SL ATR" "$320.00 AUD"
  - "Hoka Rocket X Trail" "$380.00 AUD"
  - "Satisfy MothTech™ T-Shirt" "$230.00 AUD"
- "SEASONAL":
  - "A Closer Look: The New adidas Adizero Evo SL ATR by UT x UTA"
  - "A Closer Look: The New HOKA Mafate X"
  - "adidas Adizero Evo SL ATR by UT x UTA | Live Now"
  - "An Introduction to Satisfy: The World of Satisfy Running"
  - "Introducing 'Running Remedies' – a new editorial series from Arunika Lab"
  - "Trail Running: What to Wear"
- "NEWS" bertanggal "24.11.26", "20.11.26", "18.11.26", "10.11.26", "07.11.26", "23.10.26".
- Label vertikal "UP Arunika Lab" di tepi kanan halaman.
- Bagian lain di luar yang tercatat di atas tidak terverifikasi.

## 6. Produk

- Contoh produk "LATEST" (lihat §5), harga dalam dolar Australia sebagaimana terlihat pada situs live.
- Hover pada produk "LATEST" pertama (topi Satisfy, 2×): tidak ada perubahan yang terlihat di tangkapan.

## 7. Footer

- "179 FLINDERS LANE, MELBOURNE VIC 3000" "MON-SAT: 11:00AM - 05:00PM" "SUNDAYS: 12:00PM - 05:00PM" "+61 3 9639 5574"
- "RETAIL 4, 60 OXFORD STREET, DARLINGHURST NSW 2010" "MON-SAT: 10:00AM - 6:00PM" "SUNDAYS: 11:00AM - 5:00PM" "+61 2 9453 0263"
- "ONLINE ENQUIRIES" "hello@arunikalab.example"
- Tautan: "ABOUT US", "TERMS AND CONDITIONS", "RETURNS AND EXCHANGES", "SHIPPING AND DELIVERY", "PRIVACY AND COOKIES POLICY", "SITEMAP"
- "PAYMENTS" "MASTERCARD" "VISA" "AMEX" "PAYPAL" "AFTERPAY" "ZIP PAY"
- Newsletter footer: "SIGN UP TO OUR NEWSLETTER" "FOR CONSTANT UPDATES:"
- "INSTAGRAM", "FACEBOOK", "TO TOP"

## 8. Animasi & Interaksi

- Dua animasi terverifikasi: bar pengumuman hijau yang bergeser ke samping (posisi teks berubah antar tangkapan) dan pop-up newsletter yang tiba dengan geseran (pada muat pertama sebagian di luar tepi kiri; pada muat ulang tampil penuh di atas hero).
- Pop-up newsletter TIDAK direplika di build meskipun geserannya terverifikasi — pop-up hanya §12.
- Garis bawah "Brands" saat hover adalah perubahan gaya hover, bukan animasi.
- Dropdown "Shop" tidak terbuka saat hover; tidak ada pergantian gambar produk saat hover; tidak ada fade-in saat scroll yang teramati.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Marquee pengumuman, hijau di atas hitam | Otomatis, bar atas | Terverifikasi (posisi teks bergeser antar tangkapan, konsisten dengan geser ke samping) | tidak tercatat (tidak ada durasi marquee di data terminal) |
| 2 | Pop-up newsletter bergeser masuk | Muat / muat ulang, sisi kiri | Terverifikasi (tiba sebagian di luar layar pada muat pertama, tampil penuh di tengah pada muat ulang) | tidak tercatat (tidak ada durasi geser pop-up di data terminal; pop-up hanya §12, tidak direplika) |
| 3 | Garis bawah nav / "Brands" | Hover, header | BELUM TERAMATI (garis bawah muncul — keadaan hover, tanpa gerakan) | tidak tercatat |
| 4 | Dropdown nav / "Shop" | Hover, header | BELUM TERAMATI (tidak ada yang terbuka saat hover) | tidak tercatat |
| 5 | Pergantian gambar produk / kartu "LATEST" pertama | Hover, grid Latest | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |
| 6 | Scroll reveal / bagian-bagian | Scroll, homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 (No. 1, 2). Belum teramati: 4 (No. 3, 4, 5, 6).

## 9. Warna & Tipografi

- Latar: putih. Teks: hitam biasa. Hijau terang untuk bar pengumuman dan kata "Arunika Lab" pada wordmark.
- Huruf: teks hitam biasa; huruf kapital besar biasa untuk "LATEST" / "SEASONAL" / "NEWS".
- Warna dan nama font dideskripsikan dengan kata-kata pada observasi visual (described, no hex published); nilai terukur dari inspeksi terminal ada di section "INSPEKSI TERMINAL — NILAI CSS TERUKUR" pada prompt final.

## 10. Halaman Kedua — About Us

- URL: https://arunikalab.example
- Judul: "About Us"
- "179 Flinders Lane" — "LOCATION:" "179 Flinders Lane, Melbourne, VIC 3000" "HOURS:" "MON-SAT: 11:00am – 5:00pm" "SUN: 12:00pm – 5:00pm" "CONTACT:" "+61 3 9639 5574" "hello@arunikalab.example" "GET DIRECTIONS"
- "60 Oxford Street" — "Retail 4, 60 Oxford Street, Darlinghurst, NSW 2010" "MON-SAT: 10:00am – 6:00pm" "SUN: 11:00am – 5:00pm" "+61 2 9453 0263"
- Awal cerita: "Arunika Lab was born from a love of running and a belief that everyone belongs on the start l" [terpotong di data halaman].
- Gambar utama halaman masih memuat sebagai area abu-abu kosong pada tangkapan.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Gambar utama halaman About masih memuat sebagai area abu-abu kosong — kondisi pemuatan, TIDAK direplika sebagai efek.
- Semua foto (hero, produk, About) direplika sebagai placeholder berlabel (tidak ada gambar asli yang dipakai).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Tidak ada banner cookie yang terlihat di situs ini.
- Pop-up newsletter — "Don't get left behind..." "Never miss a release, sale or event." "First Name" / "Last Name" / "Enter Your Email..." "Road" / "Trail" / "Both" "Sign Up" (tombol hijau terang) "By submitting, you agree to receive marketing emails and/or SMS messages from Arunika Lab at the address provided. We may use information collected on this site to suggest products & offers. You can withdraw your consent at any time by unsubscribing through any email we send." — pop-up ini TIDAK direplika di build; tidak ada yang dimasukkan ke dalamnya.
- Teks cerita halaman About terpotong di data halaman ("…belongs on the start l" [terpotong]); tidak dilengkapi.
- Durasi animasi: tidak ada durasi yang terukur dari observasi visual; nilai CSS terukur ada di section terminal pada prompt final, dan tidak ada satu pun yang jelas milik animasi yang terverifikasi — semua sel durasi "tidak tercatat".
