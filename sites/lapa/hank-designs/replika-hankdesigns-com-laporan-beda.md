# Laporan Beda — Iris Lindholm West (replika vs situs asli)

- **URL:** https://irislindholmwest.example
- **JENIS SITUS:** Portfolio studio identitas merek (brand identity & creative direction)
- **Tanggal observasi:** 28 Nov 2026, ~00:28–00:35 +03
- **Sumber:** laporan inspeksi DPS batch-50-dps-siteinspire (laporan-inspeksi-batch-50-dps.md) + replika-irislindholmwest-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Work sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (red, black, white, dimgrey — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage, Work | Work grid | 18 gambar karya asli (foto/ilustrasi proyek) | Blok placeholder abu-abu gelap bertuliskan "[GAMBAR] ..." — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | Hero fade-in | Durasi fade persis | Durasi transisi di build adalah placeholder — durasi persis tidak tercatat di observasi; 600ms `image-fade-in` di CSS tidak pasti memetakan ke headline | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Work grid | Gambar termuat lambat (blank hitam dulu, "4 pending" pada satu titik) | Placeholder tampil langsung; tidak ada efek lazy-load yang didesain (lazy loading BELUM, bukan efek gerak) | Tidak ada — loading bukan efek gerak yang direplika | Low |
| 5 | Semua | Semua | Homepage + Work sebagai halaman terpisah (URL berbeda) | Satu file index.html; Work sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Header, footer | Tujuan tautan "About", "Contact", "Fuzzlies Co", "Start a Project", "HOW CAN I HELP?", "Manage", "Manage Account", "SITE CREDIT" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 7 | Homepage | Footer CTA | "HOW CAN I HELP?" tercantum sebagai teks kapital putih sangat besar dan juga sebagai tombol CTA hitam di atas putih dengan panah | Build menampilkan keduanya (heading besar + tombol dengan teks yang sama), mengikuti kedua butir spesifikasi | Periksa di situs asli apakah heading dan tombol memang dua elemen terpisah dengan teks sama | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Banner merah "New Website Under Contruction! Stay Tuned!" [sic] + tombol "×" yang menutup banner.
- Header "Iris Lindholm West STUDIO", navigasi "Home" "Work" "About" "Contact" + "Fuzzlies Co", tombol "Start a Project".
- Hero persis: "NO AWARDS." dengan coretan diagonal merah + "JUST HELPING BRANDS FLEX WITH IDENTITY DESIGN, ART DIRECTION, AND ILLUSTRATION", huruf kapital semua.
- Intro persis: tombol "View Our Work" + dua paragraf studio ("based in Birmingham, AL, led by Iris Lindholm West" / "Since 2020, we've helped brands big and small…").
- Work grid: 18 judul + kategori persis, termasuk "(coming soon)" pada RED RIDGE PARK, SUNDAZE, RENDERVILLE 2022, iMULLR BRAND IDENTITY, SPORTS MATTER; "SEE WORK" di bawah grid.
- Services persis: "OUR SERVICES" + paragraf + 16 layanan; section berlatar hitam.
- Clients persis: "OUR CLIENTS" + paragraf + 8 nama klien termasuk "Iris Lindholm West Studio" dua kali, seperti terlihat.
- Footer persis: "HOW CAN I HELP?", "GOT A PROJECT?", "SEE WORK", "ABOUT", "CONTACT", "Social", "Instagram", "Twitter", "Facebook", "Youtube", "hello@irislindholmwest.example", "Manage", "Manage Account", "© 2026 Iris Lindholm West STUDIO. ALL RIGHTS RESERVED. | SITE CREDIT".
- Kontradiksi dicatat dua arah: baris email tengah footer "hello@irislindholmwest.example" ditulis apa adanya (terpotong, JANGAN dilengkapi) di posisinya, sementara "hello@irislindholmwest.example" lengkap dibangun di baris bawah.
- Halaman Work: banner + header + headline yang sama + grid proyek yang sama + footer yang sama.
- Animasi §8A: hero fade-in saat load/reload diterapkan (durasi tidak tercatat); lazy image loading, hover "View Our Work", marquee — ditandai BELUM.
- Tidak ada banner cookie di build (tidak ada di situs asli).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi hero fade-in (600ms `image-fade-in` hanya kandidat, pemetaan ke headline tidak pasti).
- Efek hover pada "View Our Work" (tidak ada state hover terisolasi yang tercatat).
- Tujuan tautan "About", "Contact", "Fuzzlies Co", "Start a Project", "HOW CAN I HELP?", "Manage", "Manage Account", "SITE CREDIT".
- Ukuran H1; max-width container; durasi `tmpl-anim-fade-up`.
- Page title homepage dan halaman Work.
- Tablet dan mobile: not verified.
