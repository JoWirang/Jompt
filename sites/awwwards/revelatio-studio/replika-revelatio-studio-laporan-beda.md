# Laporan Beda — Folio System Collective (replika vs situs asli)

- **URL:** https://foliosystemcollective.example
- **JENIS SITUS:** Studio Folio System Collective / desain produk / kode (konsultan independen)
- **Tanggal observasi:** 27 Nov 2026, 15:25–15:28 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 13 (laporan-inspeksi-batch-13-dps.md) — bagian Site 3 (No. 263) — + replika-foliosystemcollective-studio-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Work sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu, merah, abu-abu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif / monospace untuk ASCII | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Gambar hero berupa foto sekelompok orang yang di-render sebagai karakter ASCII | Blok karakter acak (monospace) yang di-reshuffle JS — pola gambar orang tidak direplika karena tidak ada data pikselnya di laporan | Ganti dengan render ASCII dari gambar asli bila tersedia | Medium |
| 3 | Homepage | Preloader | Layar hitam dengan logo kecil di tengah; konten baru muncul setelah scroll (masih hitam setelah tunggu 6 detik di load kedua) | Preloader hitam dengan wordmark "Folio System Collective" kecil di tengah + teks kiri/kanan; hilang saat pengguna scroll — sesuai observasi | Tidak perlu diperbaiki — perilaku sesuai observasi (catatan: tanpa scroll, halaman tetap hitam seperti situs asli) | Low |
| 4 | Homepage | Text scramble | Heading hero dan baris lokasi bersiklus simbol sebelum menetap di kata asli | Scramble JS dengan simbol "*^^!?&@^%#" yang menetap ke teks final | Tidak perlu diperbaiki — efek direplika; durasi tidak tercatat di kedua sisi | Low |
| 5 | Homepage | Gambar ASCII | Karakter kecil reshuffle / berubah antar screenshot (looping / autoplay) | Blok karakter di-reshuffle tiap interval via JS | Tidak perlu diperbaiki — efek direplika | Low |
| 6 | Homepage | Kota | Satu kota menyala putih bergiliran di antara 25 nama kota | Satu kota menyala putih bergiliran via JS (dimulai dari "Natal," seperti di screenshot observasi) | Tidak perlu diperbaiki — efek direplika | Low |
| 7 | Semua | Custom cursor | Lingkaran putih besar mengikuti pointer, membesar di atas elemen interaktif | Lingkaran putih (mix-blend-mode: difference) mengikuti pointer via JS, membesar di atas link/tombol | Tidak perlu diperbaiki — efek direplika | Low |
| 8 | Homepage | Zona waktu | Jam live "Your Timezone (AS)" dan "Folio System Collective Timezone (BR)" | Jam live sungguhan via JS (jam lokal pengunjung + zona America/Recife); nilai "15:28:20" / "09:28:20" TIDAK di-hardcode | Tidak perlu diperbaiki — jam live, bukan teks statis | Low |
| 9 | Homepage | Selected Clients | Logo klien tampil sebagai kotak hitam / gambar pending di screenshot | Catatan teks bahwa logo tampil sebagai kotak hitam / gambar pending; tidak ada nama klien yang dikarang | Ganti dengan logo asli bila tersedia | Low |
| 10 | Homepage | Footer ASCII | Gambar footer besar dari karakter ASCII dengan tombol "Click to interact" di tengah | Blok karakter di-reshuffle via JS + tombol "Click to interact" yang tampil tetapi inert (klik tidak diuji saat observasi) | Uji klik tombol di situs asli bila memungkinkan, lalu terapkan efeknya | Low |
| 11 | Homepage | Cookie banner | Banner kanan bawah ("Deny" / "Accept", "Privacy Notice") — tidak diterima/ditolak | TIDAK ada di build (hanya didokumentasikan di spesifikasi §12) | Tidak perlu diperbaiki — banner sengaja tidak direplika karena tidak ada interaksi yang tercatat | Low |
| 12 | Semua | Semua | Durasi / easing animasi persis | Durasi custom cursor kini terukur dari CSS (transform 0.4s, opacity 0.2s); durasi animasi lain masih tidak tercatat; interval JS di build adalah implementasi, bukan klaim durasi terukur | Dicatat — durasi cursor kini terukur di §8A/terminal; build tidak diubah (transisi build width/height 0.2s adalah implementasi, bukan nilai transform CSS yang terukur) | Low |
| 13 | Work | Filter | Filter "Folio System Collective", "Website", "Product", "Code" — klik tidak diuji | Tombol filter tampil tetapi inert (tidak memfilter) | Uji klik filter di situs asli bila memungkinkan, lalu terapkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: logo "Folio System Collective"; navigasi "Work", "Approach", "About", "Careers", "EN" / "PT"; tombol "Get in touch"; badge vertikal merah "W. / Site of the Day".
- Hero: "Folio System Collective, Product Design & Code. One integrated vision." + "We partner with companies of all sizes, across industries and borders, delivering a broad spectrum of design and code services." + "Ondaluz, Brazil / Working Globally".
- Daftar layanan: Folio System Collective, Website, Product, Code.
- Featured projects: 5 proyek (Vitalis, Veridane, Quiet Atelier, KindRoster, Giftwell) dengan deskripsi terpotong persis sampai titik potong + "See all projects".
- Capabilities: 5 grup lengkap dengan semua item, termasuk "Art DirectionIllustration" (tanpa spasi) dan "Al Implementation" (huruf I) + "See all work".
- Kota: 25 nama lengkap + highlight bergilir.
- Angka: "Since 2020", "Projects 300+", "Countries 9", "Recognitions 40+" + heading terpotong + "Folio System Collective is an independent consultancy based in Ondaluz, working with clients across nine countries." + "Know us better".
- "What happens after the work goes live." + 19 metrik verbatim.
- Testimonials: kutipan Davi Montenegro lengkap + "Founder, Vitalis - Porto Sereno, Verdania" + tombol "previous testimonial" / "next testimonial".
- News: "1 / 6" + 6 item verbatim (terpotong sampai titik potong) + tombol "Previous slide" (disabled) / "Next slide".
- "Want to talk about a project?" + "Tomás Arraial", "Co-founder & CBO" + "Let’s talk" + zona waktu live.
- Footer: "Let’s build something together", "Get a quote", "Join our team", "Just say hello", "Location", "Ondaluz, Marítima", "Brazil", link Home/Work/Approach/About/Careers/Contact, Instagram/Behance/Linkedin, "© Folio System Collective 2026", "Privacy Notice".
- Halaman kedua Work: heading + filter + 22 proyek dengan kategori dan deskripsi terpotong persis + footer sama.
- Kontradiksi dipertahankan apa adanya: teks teracak saat load pertama vs bersih kemudian (animasi scramble); "Art DirectionIllustration"; "Al Implementation"; angka "40" dipakai dua kali; "Since 2020" / "© Folio System Collective 2026" berdampingan dengan berita 2026.
- Animasi §8A: 6 Terverifikasi, 3 BELUM TERAMATI — preloader, scramble, reshuffle ASCII, highlight kota, custom cursor, scroll reveal direplika; hover "Work", hover "Get in touch" (warna tombol), dan tombol cookie tidak diberi gerakan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek klik tombol "Click to interact" di gambar ASCII footer.
- Efek klik filter "Folio System Collective" / "Website" / "Product" / "Code" dan tombol testimoni / News.
- Penjelasan "Hello Lumo" (hanya teks page data, §12 saja).
- Nama klien di "Selected Clients".
- Deskripsi proyek yang terpotong (featured projects 5, halaman Work 22 — beberapa tanpa deskripsi, mis. "Arcanjo Law Corporate TV Platform").
- Durasi / easing semua animasi (tidak ada yang terukur).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
