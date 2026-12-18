# Laporan Beda — Lumen Craft 949 (replika vs situs asli)

- **URL:** https://lumencraft949.example
- **DPS:** DPS #267 (gabungan No. 467)
- **JENIS SITUS:** Situs restoran fine dining satu gambar (sangat minimal)
- **Tanggal observasi:** 28 Nov 2026, ~00:53–01:01 +03
- **Sumber:** laporan inspeksi DPS batch-54-dps-siteinspire (laporan-inspeksi-batch-54-dps.md) + terminal-inspeksi-batch-54.md + file spesifikasi
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Information sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto hidangan asli yang sangat gelap (hijau gelap dan cokelat gelap, dengan bidang cahaya diagonal) | Foto diganti blok placeholder gelap (gradien CSS) — bukan aset foto asli; bidang cahaya diagonal dibuat dari gradien, bukan foto | Ganti dengan aset foto asli bila tersedia | Medium |
| 3 | Homepage | Teks tengah | Durasi fade-in persis teks "Lumen Craft 949" / "Eskil Holm Brandt" | Durasi fade-in di build adalah placeholder — durasi persis tidak tercatat (transisi opacity 0.6s di CSS tidak dapat diikat ke elemen teks itu) | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Gambar hero | Kecepatan dan arah pan/zoom persis | Pan/zoom di build dipetakan ke posisi scroll (tanpa durasi) — kecepatan persis tidak tercatat (keyframes sideways di CSS adalah loader) | Ukur gerakan persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Teks tengah | Tiga simbol kecil mirip bunga/bintang asli di antara "Lumen Craft 949" dan "Eskil Holm Brandt" | Tiga simbol dibuat dari karakter ✳ — bukan aset/simbol asli | Ganti dengan simbol asli bila tersedia | Low |
| 6 | Semua | Semua | Homepage + Information sebagai halaman terpisah (URL berbeda) | Satu file index.html; Information sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Semua | Semua | Tujuan tautan "Reservations", "Gift Cards", "Contact", dan "hello@lumencraft949.example" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Homepage persis apa adanya: satu foto gelap memenuhi viewport, tanpa headline saat load pertama, tanpa section, tanpa footer.
- Navigasi sudut persis: "Information" (kiri atas), "Reservations" (kanan atas), "Gift Cards" (kiri bawah), "Contact" (kanan bawah).
- Teks tengah persis: "Lumen Craft 949" dan "Eskil Holm Brandt" dengan tiga simbol kecil di antaranya; teks mulai hampir tak terlihat lalu menjadi terbaca (fade-in lambat saat load/scroll).
- Halaman Information persis: latar hitam, teks putih, heading "Information", harga "Seasonal tasting menu: 5 900 NOK per guest", "Wine selections: 3 950 NOK per guest", "Prestige wine selections: 8 950 NOK per guest", "Seasonal non-alcoholic drink selections: 1 900 NOK per guest", aturan reservasi "We release reservations on the 1st of each month at 12:00PM CET (mid day), two months ahead of the desired booking.", kapasitas meja "We offer tables for 1-6 guests in our main dining room. For larger tables we offer our private dining room.", "hello@lumencraft949.example", dan 12 pasangan bulan "January → March" sampai "December → February" (teks di bawahnya terpotong, tidak dilengkapi).
- Animasi §8A: fade-in teks tengah diterapkan; pan/zoom gambar hero yang sangat lambat diterapkan (dipetakan ke scroll); hover "Information" / "Reservations" ditandai BELUM tanpa efek yang dikarang.
- Tidak ada banner cookie di build (tidak ada di situs asli).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi fade-in teks tengah dan durasi pan/zoom gambar hero.
- Apakah fade-in dipicu load, scroll, atau waktu berlalu (tidak dapat dipisahkan dari observasi).
- Efek hover pada "Information" dan "Reservations".
- Teks di bawah pasangan bulan di halaman Information (terpotong di bawah screenshot).
- Tujuan klik "Reservations", "Gift Cards", "Contact", dan "hello@lumencraft949.example".
- Nama font teks tengah & navigasi; ukuran H1; container/grid.
- Page title homepage dan halaman Information.
- Tablet dan mobile: not verified.
