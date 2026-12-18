# Spesifikasi Replika 1:1 — Kestrel Works Collective — https://kestrelworkscollective.example

Gabungan No. 753 (DPS batch 111, Landbook). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua dibuka. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada sign-in yang diklik, tidak ada kontrol cookie yang diklik.

## 1. Identitas

- Nama situs: Kestrel Works Collective
- URL: https://kestrelworkscollective.example
- Jenis: marketplace transparan untuk seniman menjual karya dan brand bercerita lewat seni (beta).
- Bahasa: EN.
- Observasi PENUH.

## 2. Struktur

- Header hitam di atas dengan navigasi putih.
- Hero hitam dengan teks putih dan foto besar: tangan meraih jeruk di atas lantai abu-abu di bawah sinar matahari.
- Section putih dengan potret oranye besar di kiri dan teks gelap di kanan.
- Mission statement putih dengan teks gelap besar di tengah.
- Area galeri abu-abu gelap besar yang tetap kosong di screenshot.
- Footer putih dengan teks gelap.
- Strip cookie hitam tetap di bawah sepanjang halaman (tidak dibangun; teksnya di §12).
- Urutan halaman: header — hero — potret oranye — mission statement — area galeri — footer.

## 3. Warna

- Header hitam teks putih; hero hitam teks putih dengan foto tangan dan jeruk; section potret putih dengan potret oranye besar; mission statement putih teks gelap; area galeri abu-abu gelap kosong; footer putih teks gelap; strip cookie hitam di bawah.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul hero putih besar; teks misi gelap besar di tengah; teks footer gelap.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris: navigasi kiri ("Explore" — "Pricing" — "For brands" — "For artists"), wordmark "Kestrel Works Collective" + "beta" di tengah, tombol kanan ("Join as Artist" — "Sign Up" — "Login").
- Hero: judul besar di kiri/atas, foto tangan meraih jeruk di kanan/bawah, atribusi "BY ZIQIAN LIU" dan "BY KIMMO METSÄRANTA".
- Potret: gambar oranye besar di kiri, teks gelap di kanan.
- Mission statement: satu blok teks besar di tengah.
- Galeri: area abu-abu gelap besar tanpa teks yang terlihat.
- Footer: form signup email di atas, kolom tautan "GET INVOLVED" dan "FOLLOW US" di bawah.

## 6. Komponen

- Header: "Explore" — "Pricing" — "For brands" — "For artists" — "Kestrel Works Collective" — "beta" — "Join as Artist" — "Sign Up" — "Login".
- Hero: "Empowering artists." — "Powering brands." — "0% commission during Beta" — "BY ZIQIAN LIU" — "BY KIMMO METSÄRANTA".
- Potret dan misi: "We're building a transparent marketplace that helps artists sell their best work and brands tell their story." — "At Kestrel Works Collective, we believe in the value of creation – and authentic art's role in value creation. That's why we're on a mission to connect talented artists with selective brands."
- Galeri: tidak ada teks yang terlihat di screenshot mana pun pada area ini; area tampak abu-abu gelap kosong, dengan gambar dilaporkan pending / tidak ter-decode saat screenshot diambil, sehingga tidak ada judul galeri yang dikutip.
- Footer: "Sign up for updates from Team Kestrel Works Collective" — "Your email" — "Send" — "GET INVOLVED" — "Blog" — "Join as artist" — "Sign up to buy" — "FOLLOW US" — "Facebook" — "Instagram" — "Twitter".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (lihat §6 untuk daftar lengkap per komponen; di sini diringkas):

- Header: "Explore" / "Pricing" / "For brands" / "For artists" / "Kestrel Works Collective" / "beta" / "Join as Artist" / "Sign Up" / "Login"
- Hero: "Empowering artists." / "Powering brands." / "0% commission during Beta" / "BY ZIQIAN LIU" / "BY KIMMO METSÄRANTA"
- Misi: "We're building a transparent marketplace that helps artists sell their best work and brands tell their story." / "At Kestrel Works Collective, we believe in the value of creation – and authentic art's role in value creation. That's why we're on a mission to connect talented artists with selective brands."
- Footer: "Sign up for updates from Team Kestrel Works Collective" / "Your email" / "Send" / "GET INVOLVED" / "Blog" / "Join as artist" / "Sign up to buy" / "FOLLOW US" / "Facebook" / "Instagram" / "Twitter"

## 8. Animasi

- Judul hero terungkap bertahap huruf demi huruf dan bergantian antara dua baris; tertangkap di tengah reveal sebagai "Pow" dalam satu screenshot, lalu sebagai "Powering brands." penuh, dan dalam screenshot lain sebagai "Empowering artists." penuh.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Page load / rotasi carousel hero | Judul hero | Huruf judul muncul bertahap, dan judul bergantian antara dua baris; tertangkap di tengah reveal sebagai "Pow", lalu penuh "Powering brands." dan penuh "Empowering artists." | Terverifikasi | 6,5 detik/siklus (nominal; ketik 75 ms/karakter, hapus 50 ms/karakter, jeda 1000 ms) | Nilai terukur dari inspeksi terminal (Typed.js): ketik 75 ms/karakter, mulai 500 ms, hapus 50 ms/karakter, jeda 1000 ms, loop, tanpa kursor |
| 2 | Page load | Gambar hero | Gambar hero tampak gelap / belum termuat pada load pertama, lalu termuat sebagai foto tangan dan jeruk | BELUM | tidak tercatat | Loading |
| 3 | Scroll | Header navigasi dan strip cookie | Keduanya tetap di tempat saat halaman di-scroll | BELUM | tidak tercatat | Sticky / fixed elements |
| 4 | Hover | Tautan "Explore" dan "Pricing" | Garis bawah tipis putih muncul di bawah kata | BELUM | tidak tercatat | Hover reveal tanpa gerak yang teramati |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Pricing — https://kestrelworkscollective.example — sebagai view terpisah di file yang sama. Teks yang terlihat: "PRICING AND LICENSING" — "Kestrel Works Collective was founded on a simple idea: artists do their best work when they set their own prices. With two types of licenses, brands can choose between exclusive or flexible usage — whichever their campaign" [terpotong] — "FLEXIBILITY AT YOUR FINGERTIPS" — "Market Freeze" — "Large" — "Original resolution @ 300 dpi" — "For previously unlicensed images available exclusively on Kestrel Works Collective, you can request an exclusive buyout for the duration of your" [terpotong].

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Area galeri kosong abu-abu gelap: gambar tidak ter-decode saat screenshot diambil, sehingga tidak ada judul atau teks galeri yang dikutip; di build area ini berupa placeholder berlabel, bukan gambar.
- Strip cookie hitam di bawah TIDAK dibangun; teksnya hanya dicatat di §12.
- KONTRADIKSI: tidak ada kontradiksi internal yang tercatat untuk situs ini.
- Stand-in: tidak ada stand-in yang berlaku untuk situs ini. Stand-in §11 sebelumnya untuk r1 ("siklus reveal 8 detik") sudah DIGANTI oleh nilai terukur dari inspeksi terminal (6,5 detik/siklus nominal; ketik 75 ms/karakter, hapus 50 ms/karakter, jeda 1000 ms) — nilai itu kini tertulis di §8A r1, dan tidak ada stand-in yang tersisa.

## 12. Yang TIDAK direplika / tidak teramati

- Strip cookie hitam di bawah — teks yang terlihat di screenshot: "Notice" — "This website or its third-party tools use cookies, which are necessary to its functioning and required to achieve the purposes illustrated in the cookie policy. If you want to know more or withdraw your consent to all or some of the cookies, please refer to the cookie policy." — "By closing this banner, scrolling this page, clicking a link or continuing to browse otherwise, you agree to the use of cookies." — TIDAK dibangun (banner cookie tidak pernah di build); teksnya hanya dicatat di sini. Tidak ada strip cookie yang terlihat di screenshot halaman Pricing.
- Isi galeri (judul, nama karya, nama seniman) — tidak ada yang terlihat karena gambar tidak ter-decode; tidak dibangun, hanya placeholder berlabel.
- Tautan header lain ("Explore", "For brands", "For artists", "Join as Artist", "Sign Up", "Login") dan tautan footer ("Blog", "Join as artist", "Sign up to buy", "Facebook", "Instagram", "Twitter") — tidak dibuka sebagai halaman; di build berupa nav data-dead.
