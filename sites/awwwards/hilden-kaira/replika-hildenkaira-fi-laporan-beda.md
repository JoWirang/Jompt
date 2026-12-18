# Laporan Beda — Currents Media (replika vs situs asli)

- **URL:** https://currentsmedia.example
- **JENIS SITUS:** Agensi / Studio social media (Valmarin, Northmere)
- **Tanggal observasi:** 27 Nov 2026, 08:28–09:03 +03
- **Sumber:** laporan inspeksi DPS batch-08-dps-awwwards (laporan-inspeksi-batch-08-dps.md) + replika-hildenkaira-fi-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Our approach sebagai view terpisah)
- **CATATAN PENTING:** TIDAK ADA screenshot homepage yang tertangkap di browser observasi. Warna dan tipografi homepage TIDAK teramati secara visual — deskripsi warna/tipografi di build hanya dari screenshot halaman Our Approach dan markup.

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua | Warna dan tipografi homepage persis dari situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif / sans-serif — DAN warna/tipografi homepage TIDAK teramati secara visual (tidak ada screenshot homepage yang tertangkap) | Tangkap screenshot homepage dan ukur nilai persis bila memungkinkan | High |
| 2 | Homepage | Video carousel | Video asli (judul Northmere + angka views) — di browser observasi semuanya "Unable to play media." | Placeholder berlabel dengan judul + angka dari laporan (bukan video asli, video tidak diputar) | Gunakan video asli bila tersedia | Medium |
| 3 | Homepage | Gambar emoji metalik | Gambar bergaya emoji metalik (hati, tangan bertepuk, wajah mengedip, api, merpati, podcast, mata, tanda kutip) | Placeholder berlabel "[Gambar: ...]" (bukan gambar asli; warna persis tidak teramati) | Gunakan gambar asli bila tersedia | Medium |
| 4 | Semua | Animasi | Durasi / easing persis tiap animasi | Tidak ada nilai durasi — semua "tidak tercatat" di observasi; situs ini TIDAK PUNYA animasi yang terverifikasi (§8A: 0 Terverifikasi) | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Semua | Semua | Homepage + Our approach sebagai halaman terpisah (URL berbeda) | Satu file index.html; Our approach sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Carousel | Pergantian slide 1/3, 2/3, 3/3 di situs asli (gerakannya tidak teramati) | Pergantian slide instan lewat kontrol "Previous slide" / "Next slide" (tanpa gerakan — sesuai status BELUM TERAMATI) | Amati gerakan pergantian slide bila memungkinkan | Low |
| 7 | Homepage | Pemberitahuan cookie | Pemberitahuan cookie dengan tautan "Cookie Policy" dan "Accept" (Accept tidak diklik di observasi) | Pemberitahuan tampil dengan teks verbatim + kontrol tutup (X); tautan "Cookie Policy" dan "Accept" tidak mengarah ke mana-mana (tujuan tidak teramati) | Amati tujuan tautan bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Pemberitahuan cookie (load pertama): "Zone 1" / "Notice" / "Currents Mediaén &Currents Media uses cookies..." + "Cookie Policy" + "Accept"; ditutup dengan kontrol tutupnya.
- Navigasi: "Our approach", "Our story", "Work", "Blog", "EN", tombol "Get in touch".
- Heading: "If you can't reach a million people with 0€ ad spend, your branding sucks." + "We will 10x your social presence or work for free until it's done." + tautan "Our approach", "Work with us".
- Testimoni: Alma Rowe ("CMO, Fitcentral Rally") dan Nea Marlowe ("CMO, Fenwick & Co").
- Carousel kasus 3 slide lengkap dengan judul video (sampai titik potong), angka, hari, views, dan angka reach per slide ("1 962 142" / "42 514"; "1 334 927" / "38 617"; "1 452 391" / "30 227") + "Show case" + kontrol "Previous slide" / "Next slide".
- "Our services" dalam urutan halaman: "Training" (03), "Ads for social" (02), "Organic content" (01) — dengan nomor aslinya.
- Testimoni "1/5" / "What our clients say:" / Jonas Seppel / "Co-Founder" / "Read our story".
- Blok kontak: "We'll call you" / "Share your contact info"; "Contact us" / "Contact information".
- Footer: "Sitemap" (Home, Our approach, Our story, Work, Blog); "Podcast" (Spotify, YouTube, Apple Podcast); "Social" (Instagram, TikTok, Facebook); "©" / "2026" / "All rights reserved"; "Privacy Policy", "Cookies", "©Design by Studio D".
- Halaman Our approach: "Organic is where the money is. Ads are the amplifier."; tiga kartu kuning limau pucat ("TRUST COMES BEFORE SALES.", "ORGANICS GIVES YOU LEVERAGE.", "ADVERTISING AMPLIFIES WHAT WORKS.") dengan centang hijau / silang merah; bar bawah menempel "Navigate to:" / "Organic vs. Ads" / "How we do organic" / "How we do ads" / "1-day start"; bagian "How we do organic" / "How we do ads" (tidak sepenuhnya teramati).
- Kontradiksi dipertahankan apa adanya: "Currents Mediaén &Currents Media uses cookies"; "fromcompanies"; "as your are"; "watch ads.Advertising"; "ORGANICS GIVES YOU LEVERAGE."; "Show case" dua kata; urutan layanan 03/02/01 vs nomor 01/02/03; penghitung testimoni "1/5"; semua video "Unable to play media."
- Animasi §8A: 0 Terverifikasi, 4 BELUM TERAMATI — build TIDAK menambahkan gerakan apa pun.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Warna dan tipografi homepage secara visual (tidak ada screenshot homepage yang tertangkap).
- Pergantian slide carousel sebagai animasi (hanya pergantian tampilan, tanpa gerakan teramati).
- Hover "Next slide" (tidak ada perubahan yang terkonfirmasi secara visual).
- Efek scroll-reveal (tidak ada yang terkonfirmasi secara visual).
- Konten video (semua video "Unable to play media.").
- Judul video carousel yang terpotong dan paragraf layanan yang terpotong (disalin sampai titik potong).
- Bagian lanjutan halaman Our approach ("How we do organic" / "How we do ads") — tidak sepenuhnya teramati.
- Gambar bergaya emoji metalik — warna persisnya tidak teramati secara visual.
- Tujuan tautan "Our story", "Work", "Blog", "Get in touch", "Read our story", "Work with us", "Discover our approach", "Share your contact info", "Contact information", dan semua tautan footer.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
