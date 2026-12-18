# Prompt Final — Bramble Labs 561 (Batch 196)

## Informasi situs
- Nomor: #978
- Situs: Bramble Labs 561 — bramblelabs561.example
- Sumber: SiteInspire
- Judul tab: "News | Bramble Labs 561 Studio" (homepage); "504 Gateway Time-out" (/pricing, /blog, /careers); "About | Bramble Labs 561 Studio" (/about); "Contact | Bramble Labs 561 Studio" (/contact).
- Lingkungan observasi: Environment 1.
- Tidak ada redirect di halaman mana pun. Alamat root menyajikan halaman News, bukan etalase toko terpisah.

## Struktur halaman
- index.html: daftar News (judul-judul 2022–2025; level heading TIDAK bisa ditentukan — dibangun sebagai teks biasa, bukan heading). pricing.html / blog.html / careers.html: halaman error 504 (H1 "504 Gateway Time-out"). about.html: halaman About (tanpa judul besar terlihat; level tidak ditentukan). contact.html: halaman Contact (judul "Meet with Us" / "Manhattan Studio" / "Virtual Meeting" / "Stockists"; level tidak ditentukan).
- Jumlah H1 per halaman: index 0, pricing 1, about 0, blog 1, contact 0, careers 1.

## Isi homepage
- Navigasi tipis: "Shop", "Press", "About", "Trade", "Contact", "Search", "Cart (0)"; logo "LA" di tengah.
- Hero: empat persegi taupe/grey lebar tanpa foto pada load pertama, lalu setelah reload menampilkan foto: chandelier cabang pahatan hitam, mobile gantung, sconce dinding dengan cakram bercahaya, dan pandangan panjang lampu gantung.
- Daftar News (judul, urutan seperti terlihat; tanggal 2025 sampai 2022): "Introducing Andromeda", "Introducing Overglow", "Bramble Labs 561 Studio at the AD PRO Directory Summit", "Bramble Labs 561 Studio x J.Lindeberg", "On the Ground at Salone del Mobile 2025", "LA Studio Spring 2025 Collections at Maison&Objet", "Introducing Halo", "Introducing the Knot Collection", "Studio Holiday 2024: Introducing the New York Flagship", "LA Studio at TEFAF New York", "The Lighting Issue: Elle Decoration Netherlands", "Bramble Labs 561 Studio at the 1stDibs Gallery", "The 2024 Wallpaper* Design Awards", "Inside LA Studio's Tribeca Flagship", "Introducing Branching Disc BD.20", "The 2023 Wallpaper* Design Awards", "Lighting Up the Joshua Tree House", "Knot Collection", "Designing with Bramble Labs 561", "An Illuminating Experience", "Introducing the Cascade Series", "Introducing "Slightly Tilted"", "Behind the Scenes: The LA Studio Team at Maison&Objet 2023", "A Conversation with Bramble Labs 561", "Bramble Labs 561 Studio at the 1stDibs Gallery – London", "Introducing the "Cherry Bomb" at Salone del Mobile 2022", "Branching Disc", "Introducing the Catenary", "Catching Up with Bramble Labs 561"; "More News"; tombol "Read More".
- Ringkasan: Andromeda — chandelier pahatan mirip mobile, dibuat bersama co-founder studio, sebagai cahaya sekaligus patung, di interior gelap. Overglow — sconce dinding dengan cakram bercahaya dan lengan logam, juga bisa dipakai sebagai rak/permukaan. Item lain merangkum penampilan pameran dagang, penghargaan, kolaborasi, pembukaan flagship, dan liputan pers.
- 1 video Vimeo di "Lighting Up the Joshua Tree House": still gurun dengan pohon Joshua, durasi 15:39, tidak diputar — dibangun sebagai panel berlabel (1 iframe vimeo-player di listing).
- Cookie banner kanan bawah: "We use cookies to improve your experience." + "Read More" / "OK"; tidak memblokir scroll.
- Footer: label "Newsletter", "Legal", "FAQ", "Email", "(212) 473-2501", "New York Flagship", "Los Angeles Flagship", "London Flagship", "Follow Us", "Get Our Newsletter", "< Top". "Email" hanya label/link tanpa alamat; tanpa alamat jalan.
- Tanpa produk/harga/testimoni. Gambar hero awal kotak taupe/grey kosong (0 decoded, 10 pending), setelah reload foto tampil — loading lambat/selang, bukan gagal total.
- Carousel hero tidak visibel maju selama observasi.

## Isi sub-halaman
- /pricing, /blog, /careers: halaman putih polos, H1 "504 Gateway Time-out", "nginx" di bawah garis horizontal; tanpa navigasi/konten situs. /pricing tetap 504 setelah reload.
- /about: latar abu-abu, "About" digarisbawahi di navigasi; ringkasan: Bramble Labs 561 mendirikan studio di New York tahun 2006, membuat lampu dengan tangan, bekerja lebih dari 20 tahun, kini memimpin tim lebih dari 60 orang; "@bramblelabs561"; link "CV" bertanda "PDF (36.9 kb)". Dari listing: 1 gambar pending dan 3 iframe Vimeo; tidak ada video terlihat di atas.
- /contact: latar hijau-abu, "Contact" digarisbawahi; 1 foto ter-decode (interior showroom, lampu globe gantung, orang di meja); judul "Meet with Us", "Manhattan Studio", "Virtual Meeting", "Stockists"; ringkasan: janji temu di studio Manhattan dan pertemuan virtual, mengarah ke stockists. Tanpa alamat jalan, telepon, atau email di atas.

## §8A — Durasi dan easing animasi (10 baris; filled 4/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video Vimeo | 1 video Vimeo terlihat, durasi 15:39 (tidak diputar, teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Cookie banner | tidak tercatat (banner di kanan bawah, scroll tidak terhalang, teramati) | tidak tercatat | Terverifikasi |
| 6 | Carousel hero | tidak tercatat (carousel tidak visibel maju, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 7 | Transition (CSS) | 0,2 detik (terukur di CSS, transition tersering) | tidak tercatat | Terverifikasi |
| 8 | Animasi (CSS) | tidak ada @bramblelabs561 di CSS | tidak tercatat | Terverifikasi |
| 9 | Halaman error 504 | tidak tercatat (halaman 504, bukan fakta timing, teramati) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 4/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 333.857 byte; 3 file CSS, 100.024 karakter (las.css 95.430 + slick.css 1.776 + slick-theme.css 2.818).
- Jumlah mentah: 0 `<video>`, 4 `<img>`, 0 `<h1>`, 2 `<iframe>` (keduanya template vimeo-player yang sama, diisi JS). Literal "USD": 0 kali.
- Keyframes: tidak ada @bramblelabs561 di CSS.
- Transition tersering: all 0,2 detik (10 kali); lalu all 0,3 detik, transform 0,5 detik, opacity 0,25 detik ease, all 0,25 detik, all 0,4 detik (masing-masing 1 kali). Easing: hanya "ease" 1 kali tercatat (opacity 0,25 detik ease); aturan tersering "all 0,2 detik" tanpa easing tercatat.
- Font: GrotesqueMTStd.
- Catatan JS: hero carousel memakai `transitionMs = 500` (reset timeout, bukan interval slide) — dicatat, bukan dipakai sebagai durasi slide.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>` di HTML mentah vs 1 video Vimeo terlihat di browser (durasi 15:39); 4 `<img>` mentah; 0 `<h1>` mentah; 2 `<iframe>` mentah (keduanya template vimeo-player yang sama, diisi JS) vs 1 iframe di listing browser.
- Terminal: OK. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Level heading judul-judul News homepage dan judul-judul halaman /contact tidak bisa ditentukan secara visual dan tidak diberi label di listing — dibangun sebagai teks biasa dengan catatan, bukan heading dengan level tebakan.
- Tidak ada testimoni di situs ini; tidak ada panel testimoni yang dibangun.
- Literal "USD": 0 kali di HTML mentah.
