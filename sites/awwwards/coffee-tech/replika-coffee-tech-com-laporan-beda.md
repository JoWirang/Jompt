# Laporan Beda — Clover Mill (replika vs situs asli)

- **URL:** https://clovermill.example
- **JENIS SITUS:** Produk / perusahaan (mesin roasting kopi)
- **Tanggal observasi:** 27 Nov 2026, 07:50–08:12 +03
- **Sumber:** laporan inspeksi DPS batch-05-dps-awwwards (laporan-inspeksi-batch-05-dps.md) + replika-coffee-tech-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Technology sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, krem gading, oranye terbakar — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto mesin roaster hitam asli | Blok placeholder abu-abu gelap berlabel — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Preloader, hero, marquee | Durasi / easing preloader (~7 detik load pertama), reveal hero, kecepatan marquee persis | Nilai durasi placeholder di build (preloader 2 detik) — durasi persis preloader dan marquee tidak tercatat di observasi; reveal gambar hero terukur 1200 ms dari CSS (lihat §8A No. 2) tetapi belum diterapkan di build | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Testimonials | Carousel testimoni (counter "0 / 1", kontrol berganti) | Counter "0 / 1" + 1 testimoni ditampilkan; kontrol tidak berfungsi (tidak diklik saat observasi) | Klik kontrol carousel di situs asli dan tambahkan perilakunya | Medium |
| 5 | Homepage | Our Specialty | Isi tab "Cocoa" dan "Nuts" | Tab hanya memindahkan label aktif; area konten kosong untuk "Cocoa"/"Nuts" (isi BELUM TERAMATI, tidak dikarang) | Buka tab "Cocoa" dan "Nuts" di situs asli dan tambahkan isinya | Medium |
| 6 | Homepage | Hero | Paragraf pengantar lengkap ("Always pushing the coffee industry forward with revolutionary technology, we design and manufacture …") | Disalin sampai titik potongnya + penanda "[terpotong di ekstraksi]" — tidak dilengkapi | Kutip paragraf lengkap dari situs asli | Low |
| 7 | Homepage | Technology | Gerakan transisi halaman ke /technology | Navigasi langsung ganti view (transisi BELUM TERAMATI — hanya tumpukan konten sesaat yang terlihat di observasi) | Amati transisi halaman di situs asli dan tambahkan gerakannya | Low |
| 8 | Semua | Semua | Homepage + Technology sebagai halaman terpisah (URL berbeda) | Satu file index.html; Technology sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Preloader oranye terbakar full-screen dengan logo ring lingkaran hitam di tengah persis (load kedua: bar horizontal menyapu ring).
- Header "Clover Mill", "About", "Technology", "Efficiency", "Sustainability", "Products" (pil oranye), "Contact Us" (pil gelap), "English" persis.
- Hero "Coffee Roasting Reinvented", "Reinventing coffee roasting with new technology for over three decades", "Explore our catalog", "Read more about us" persis.
- Marquee "Beyond your expectations" (4×) dan "Get in touch" (6×) persis.
- "[ Our Products ]" dengan 4 produk persis ("KV72 Evo / SPECIALTY ROASTERS", "Tavik MR5 / COMMERCIAL ROASTERS", "Mistral R90 / INDUSTRIAL ROASTERS", "Lab Extractor / ACCESSORIES") + "See all products" persis.
- "[ Our Specialty ]" dengan tab "Coffee", "Cocoa", "Nuts" dan placeholder "Feature Title" / "Feature description will appear here." DIREPLIKA verbatim apa adanya (memang tampil di situs asli).
- "[ Testimonials ]" dengan counter "0" / "1" dan testimoni Dario Fontane lengkap persis.
- "[ Our Approach ]" dengan "Technology", "Efficiency", "Sustainability" persis; klik "Technology" membuka halaman /technology.
- "[ From Our Blog ]" dengan "Stay tuned with all recent updates" dan 14 kartu blog (kategori + judul + deskripsi) verbatim persis.
- "Interested in learning more?", "Products Catalog", "Contact Us" persis.
- Footer lengkap persis ("Visit us / 12 Mill Lane / Fernbridge / Valeria", "Sitemap", "Products" dengan "Speciality Roasters", "Socials", "Scroll to top", "© Clover Mill 2026", "Privacy & Terms", "Open accessibility menu").
- Halaman Technology: "Built for perfection" + paragraf, "[ 01 ] / Thermal engineering", "[ 02 ] / Vortex aerodynamics", "[ 03 ] / User & Environment Protection", "[ 04 ] / Energy Efficiency" verbatim lengkap persis.
- Kontradiksi dicatat apa adanya di kedua sisi: placeholder "Feature Title" / "Feature description will appear here." di kedua halaman; "SPECIALTY ROASTERS" vs "Speciality Roasters".
- Animasi terverifikasi di build: preloader oranye + ring logo; heading hero + gambar roaster reveal naik/scale; marquee "Beyond your expectations" dan "Get in touch" bergerak horizontal; kartu produk + tab Specialty + heading Approach reveal saat scroll.
