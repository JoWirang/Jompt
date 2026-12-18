# Prompt Final — Halftone Studio Co (Batch 197)

## Informasi situs
- Nomor: #981
- Situs: Halftone Studio Co — halftonestudioco.example
- Sumber: SiteInspire
- Judul tab: "Halftone Studio Co" (homepage); "commune_v2" (/pricing, /blog, /careers); "Halftone Studio Co | About" (/about); "Halftone Studio Co | Contact" (/contact).
- Lingkungan observasi: Environment 1.
- Redirect: homepage halftonestudioco.example → halftonestudioco.example; /about dan /contact mendapat trailing slash; /pricing, /blog, /careers tanpa redirect (404).

## Struktur halaman
- index.html: homepage (TANPA H1/H2/H3 di listing; 4 baris besar adalah link, bukan heading). pricing.html / blog.html / careers.html: 404 situs (H1 "Page not found"). about.html: halaman About (TANPA heading). contact.html: halaman Contact (TANPA heading).
- Jumlah H1 per halaman: index 0, pricing 1, about 0, blog 1, contact 0, careers 1.

## Isi homepage
- Header: navigasi kiri "PARTNERSHIPS", "ABOUT", "CONTACT"; kanan wordmark merah huruf kecil "Halftone Studio Co".
- Empat baris besar di kiri (link, BUKAN heading — dibangun sebagai teks biasa + catatan): "From the Portfolio: Malibu Residence", "From the Portfolio: Casa Chiqui", "From the Shop: The Casa Chiqui Collection", "From the Studio: A New Collection of Handmade Tiles".
- Kanan: foto ruang tamu terang — sofa putih, meja kopi kayu, karpet, jendela besar menghadap taman, tanaman pot di kiri depan.
- Di bawah daftar kiri: teks kecil "1/4" dan tombol "GO TO PROJECT". Footer bar di bawah viewport: "Halftone Studio Co SHOP", "Halftone Studio Co POST", "EMPLOYMENT OPPORTUNITIES", "JOIN OUR MAILING LIST", "INSTAGRAM", "© 2026 Halftone Studio Co".
- Homepage muat dalam satu viewport (1,919 × 998 px); tiga scroll 0,7 layar tidak menghasilkan gerakan; tidak ada vertical scrollbar. Horizontal scrollbar terlihat di bawah screenshot.
- Field email newsletter + tombol "Subscribe" di footer HANYA dari listing, tidak terlihat di screenshot — dibangun + panel catatan listing-only.
- Tanpa harga, produk, testimoni, banner cookie. 0 video, 0 iframe. Gambar sempat pending lalu termuat semua (3 decoded pada kunjungan terakhir) — transien, bukan gagal permanen.

## Isi sub-halaman
- /pricing, /blog, /careers: 404 situs (H1 "Page not found", link "Home page", footer bar sama, lalu area putih kosong besar; judul tab "commune_v2"). /careers 404 meskipun link footer "EMPLOYMENT OPPORTUNITIES" ada di setiap halaman.
- /about: halaman distinct di /about/ (sub-navigasi kiri "Studio", "Client List", "Awards", "Press"; foto besar interior studio — lima orang di sekitar meja di ruangan berpanel kayu dengan pinboard; TANPA heading di listing). Foto sempat hanya strip atas yang terlihat lalu termuat penuh pada kunjungan berikutnya. Teks di bawah foto HANYA dari listing (tidak terlihat di atas): studio didirikan 2004, berbasis di Los Angeles dan New York, bekerja di desain residensial, komersial, dan hospitality, dengan daftar klien, penghargaan, dan pers.
- /contact: halaman distinct di /contact/ (form dengan opsi "General" dan "Employment", field "Name*", "Email*", "Phone*", "Regarding +", "Message", tombol "SUBMIT"; kanan: "2504 W 7th St. Suite A Los Angeles, CA 90057", "General" / "hello@halftonestudioco.example", "Shop" / "hello@halftonestudioco.example", "Press" / "hello@halftonestudioco.example", "Employment" / "hello@halftonestudioco.example"; TANPA nomor telepon; TANPA heading).

## §8A — Durasi dan easing animasi (10 baris; filled 7/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 video teramati di browser (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Homepage satu viewport | tidak tercatat (halaman muat satu viewport, tidak ada gerakan scroll, teramati) | tidak tercatat | Terverifikasi |
| 6 | Gambar pending lalu decoded | tidak tercatat (gambar pending lalu termuat, teramati) | tidak tercatat | Terverifikasi |
| 7 | Transition color (CSS) | 0,2 detik ease-in-out (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 8 | Transition transform/all (CSS) | 0,5 detik ease-in-out (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 9 | Animasi (CSS) | tidak ada @halftonestudioco di CSS | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 7/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK (parsial — inline `<style>` saja, tanpa file CSS eksternal). Homepage 81.042 byte; 0 file CSS eksternal; 1 blok `<style>` inline, 72.002 karakter.
- Jumlah mentah: 0 `<video>`, 4 `<img>`, 0 `<h1>`, 0 `<iframe>`. Literal "USD": 0 kali.
- Keyframes: tidak ada @halftonestudioco di CSS.
- Transition terukur: color 0,2 detik ease-in-out (2 kali); opacity 1 detik; width 0,1 detik + opacity 0,4 detik; transform 0,5 detik ease-in-out; all 0,5 detik ease-in-out. Easing tersering: ease-in-out (4 kali).
- Font: Chesterfield Ant D, Copernicus, Copernicus-Book, Larish-Neue, Trade-Gothic.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 0 `<video>` di HTML mentah; 4 `<img>` mentah; 0 `<h1>` mentah (sama dengan browser); 0 `<iframe>` mentah.
- Terminal: OK (parsial — inline `<style>` saja). Lihat "INSPEKSI TERMINAL" di prompt-final.
- Empat baris besar homepage bukan heading — dibangun sebagai teks biasa + catatan.
- Field email newsletter + tombol "Subscribe" di footer hanya dari listing — dibangun + panel catatan listing-only.
- Teks studio di bawah foto /about hanya dari listing — dicatat sebagai listing-only.
- Tidak ada harga, produk, testimoni, atau banner cookie di situs ini; tidak ada panel testimoni yang dibangun.
