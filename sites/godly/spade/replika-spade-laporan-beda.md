# Laporan Perbedaan — OrbitDesk 20

- **URL:** https://orbitdesk20.example
- **JENIS SITUS:** Company profile / landing page (Fintech / Data AI — homepage panjang + halaman About)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Baris logo "Powering teams at" | Logo perusahaan hanya gambar (Meridian, Monza Bank, Strayline, Coinpocket, Builtwell, FINSYS, Greenlamp, Mastergrid) | Nama logo ditampilkan sebagai label teks ber-border (nama sesuai laporan) | Tidak bisa diperbaiki — logo asli berupa gambar | Low |
| 2 | Homepage | Hero | Panel preview produk + kartu data mengambang dengan logo merchant (gambar) | Panel dan kartu dibuat sebagai blok teks deskriptif dengan isi verbatim ("MEAT CRATE", "GROCERY", "•• 0008", "$59.99", "Cedar Creek Grocery", "Builtwell Rewards 4x", "• Open now") | Tidak bisa diperbaiki — aset gambar asli tidak tersedia | Low |
| 3 | Homepage | Seksi INTRODUCING | Body terpotong di "...We provide the merchant name, category, and location..." | Body ditulis persis sampai titik terpotong, dengan penanda "[terpotong di sini — sisanya BELUM TERAMATI]" | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 4 | Homepage | Use cases | Body panjang keempat kartu terpotong / tidak terbaca lengkap di tampilan teks live | Judul + sub-judul verbatim; body hanya kalimat pembuka yang teramati ("Real-time merchant and spend intelligence that catches fraud earlier...") untuk Risk & Authorization, sisanya ditandai BELUM TERAMATI | Tidak bisa diperbaiki tanpa observasi ulang | Medium |
| 5 | Homepage | Industries | Kartu "Banks" terpotong di "Bring a modern card experience to your accountholders." | Teks ditulis persis sampai titik terpotong, dengan penanda BELUM TERAMATI | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 6 | Homepage | Developers | Body terpotong di "...with a single API call..." | Body ditulis persis sampai titik terpotong, dengan penanda BELUM TERAMATI; jendela kode "Try it out" lengkap dengan payload verbatim | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 7 | Homepage | Statistik | Angka count-up dari "0" ke nilai final saat masuk viewport | Count-up dari "0" ke nilai final diimplementasikan dengan JS saat seksi masuk viewport | Tidak perlu diperbaiki | Low |
| 8 | Homepage | Case studies | Carousel 3 kartu dengan panah kiri/kanan; efek klik panah BELUM TERAMATI | Ketiga kartu ditampilkan sekaligus; panah dibuat data-dead | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 9 | About | H2 + kolom JSON | Kolom scrolling berisi data transaksi bergaya JSON di kanan H2 | Kolom deskriptif berisi baris-baris JSON contoh (dari payload "Try it out" yang teramati) dengan scroll | Tidak bisa diperbaiki — isi kolom JSON asli tidak terbaca lengkap di laporan | Medium |
| 10 | About | Body misi | Body terpotong di "...into structured intelligence that ban..." | Body ditulis persis sampai titik terpotong, dengan penanda BELUM TERAMATI | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 11 | About | Blok [SECURITY] | Body terpotong di "...and builds security into every..."; angka "STAT / UPTIME" tertangkap ">0%" | Body ditulis persis sampai titik terpotong; angka "STAT / UPTIME" ditampilkan ">0%" sesuai capture | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 12 | About | "Backed by forward-thinkers" | Logo investor ACORN, Bloomfield Ventures, Calquette, Z Accelerator, Gradiant Fund + satu logo hanya gambar | Nama investor ditampilkan sebagai label teks; logo keenam ditampilkan sebagai label "[logo — nama BELUM TERAMATI]" | Tidak bisa diperbaiki — nama logo keenam tidak teramati | Low |
| 13 | About | Baris logo | Logo hanya gambar (Monza Bank, Civitas, strayline, Coinpocket, Casepa, MERIDIAN) | Nama logo ditampilkan sebagai label teks, ejaan dipertahankan ("strayline" huruf kecil, "Casepa") | Tidak bisa diperbaiki — logo asli berupa gambar | Low |
| 14 | About | "Proof from across the payments ecosystem" | Carousel dengan panah; efek klik BELUM TERAMATI | Ketiga item ditampilkan sekaligus; panah dibuat data-dead | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 15 | Homepage + About | Header | Dropdown "Solutions" dan "Company" — isi BELUM TERAMATI | Hanya label dropdown di nav; klik data-dead, isi tidak dikarang | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 16 | Homepage + About | Tombol & link | Efek klik Get started, Book a demo, Contact sales, Explore use case, Explore, Read case study, Explore the Docs, Get Started, Subscribe to newsletter, Learn more about us, Learn more about our security measures, Read more, Join our team: BELUM TERAMATI | Semua dibuat data-dead (klik tidak melakukan apa pun) | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 17 | Homepage + About | Navigasi antar-view | Klik nav "Company" / footer "About" membuka halaman About (teramati) | Nav "Company" (header) dan link "About" (footer) mengganti view ke About; klik logo kembali ke homepage | Tidak perlu diperbaiki | Low |
| 18 | Semua | Warna & tipografi | Warna dideskripsikan dengan kata-kata saja; nama font tidak dipublikasikan | Warna memakai nama warna CSS generik (white, dark green, mint green, black); font generik sans-serif | Tidak perlu diperbaiki — tidak ada hex atau nama font yang dikarang | Low |
| 19 | Semua | Responsif | Observasi hanya di satu ukuran desktop (1919 × 998) | Build dibuat untuk lebar desktop; perilaku tablet/mobile tidak ditiru | Tidak bisa diperbaiki tanpa observasi ulang | Low |

## Yang tidak direplika (sesuai laporan observasi)

- Kelanjutan body paragraf yang terpotong (INTRODUCING, use cases, "Banks", Developers, misi About, blok [SECURITY]) — hanya ditulis sampai titik terpotong.
- Nilai final angka "STAT / UPTIME" — hanya ">0%" sesuai capture.
- Nama logo investor keenam — hanya tampil sebagai gambar.
- Isi dropdown "Solutions" dan "Company" — tidak dibuka saat observasi.
- Harga — tidak ada di situs ini; satu-satunya angka uang adalah "$59.99" contoh transaksi di preview hero.
- Banner cookie — tidak ada di situs ini.
