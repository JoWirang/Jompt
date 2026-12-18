# Laporan Beda — Lina Bergstrom Plus (replika vs situs asli)

- **URL:** https://linabergstromplus.example
- **JENIS SITUS:** Portofolio praktik arsitektur — Lina Bergstrom Plus Architecten
- **Tanggal observasi:** 28 Nov 2026, ~02:28–02:38 Makkah, Env 1
- **Sumber:** laporan inspeksi DPS batch 58 (laporan-inspeksi-batch-58-dps.md) — bagian Site 487 (gabungan No. 487) — + replika-dmva-architecten-be-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Visie sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, kuning, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Foto asli halaman bata (dinding bata cokelat-merah, langit pucat) | Kotak placeholder berlabel "[GAMBAR] Foto halaman bata, dinding bata cokelat-merah, langit pucat" di latar cokelat-merah gelap | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Hero | Headline "door middel van Architectuur" terbelah per karakter (SplitText) dengan durasi 0.3s/karakter, stagger 0.03s, ease power1 | Animasi per karakter diterapkan dengan durasi 0.3s dan delay stagger 0.03s; easing power1 didekati dengan CSS ease-out (power1 GSAP tidak tersedia di CSS murni) | Ukur easing persis bila memungkinkan; sampai saat itu biarkan pendekatan ease-out | Low |
| 4 | Homepage | Peta udara | Peta udara hitam-putih asli dengan bentuk kuning terang | Kotak placeholder abu-abu muda berlabel "[GAMBAR] Peta udara hitam-putih dengan bentuk kuning terang" + bentuk kuning (div) | Ganti placeholder dengan peta asli bila tersedia | Medium |
| 5 | Homepage | Foto jalanan | Dua foto jalanan hitam-putih asli dengan bentuk kuning terang | Dua kotak placeholder berlabel + bentuk kuning (div) | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 6 | Homepage | Blok teks besar | String huruf "o" dan "a" berulang dengan jumlah persis yang tidak teramati | Satu baris huruf "o" berulang dan satu baris huruf "a" berulang ditampilkan sebagai tekstur visual; panjang baris di build adalah stand-in, jumlah aslinya tidak dinyatakan | Hitung jumlah persis hurufnya dari situs asli bila memungkinkan, lalu samakan | Low |
| 7 | Homepage | Scroll reveal | Reveal didukung GSAP: gambar scale 1.1 scrub (tanpa durasi tetap), kartu proyek 0.4s, kartu post 0.3s | Reveal diterapkan via IntersectionObserver dengan 0.4s (blok proyek/peta/foto) dan 0.3s (blok news); scrub scale gambar tidak direplika (durasi mengikuti scroll, bukan durasi tetap) | Terapkan scrub scale bila memungkinkan; sampai saat itu biarkan fade/slide | Low |
| 8 | Homepage | Hover pill | Pill "Visie" terbalik hitam/teks putih; transisi warna 0.2s ease terukur di CSS, tanpa gerakan | Pill terbalik secara instan saat hover (tanpa transisi) — sesuai pengamatan browser (ganti warna tanpa gerakan); transisi warna 0.2s dari terminal tidak dipakai di build | Tidak perlu diperbaiki — pengamatan browser yang menentukan tampilan | Low |
| 9 | Visie | Gambar kanan atas | Tiga gambar hanya terlihat sebagai strip tipis, tidak teramati penuh | Tiga strip tipis placeholder berlabel "[gambar kecil]" di kanan atas view Visie | Observasi isi ketiga gambar itu bila memungkinkan, lalu bangun | Low |
| 10 | Visie | Baris terpotong | Baris "STIJLLOOSHEID wordt hier bewust gebruikt om een concept aan te duiden dat" terpotong di bawah screenshot; sisanya tidak teramati | Baris itu TIDAK dibangun sebagai teks terlihat (hanya §12) | Observasi kelanjutan kalimatnya bila memungkinkan, lalu bangun | Low |
| 11 | Semua | Navigasi pill | Tautan "Projecten", "Publicaties", "Nieuws", "Contact", "Over", "Gallery Miss Pelters" — halaman-halamannya tidak teramati | Hanya pill "Visie" yang membuka view Visie; pill lain inert (tanpa halaman tujuan, karena halamannya tidak teramati); logo "Lina Bergstrom Plus" di view Visie kembali ke homepage (navigasi internal file) | Observasi halaman-halaman itu bila memungkinkan, lalu bangun view-nya | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: "Lina Bergstrom Plus" tebal hitam kiri atas; pill "Projecten", "Visie", "Publicaties", "Nieuws", "Contact", "Over", "Gallery Miss Pelters"; ikon kecil mirip matahari kanan atas.
- Hero: foto halaman bata + headline "IT DOESN'T ALWAYS HAVE TO MAKE SENSE FOR EVERYONE" dan "door middel van Architectuur" sangat besar.
- Peta udara hitam-putih dengan bentuk kuning terang; "A NARRATIVE THAT UNFOLDS AMIDST THE URBAN CHAOS" + tombol "Our vision"; dua foto jalanan hitam-putih dengan bentuk kuning terang.
- Blok teks besar: "A SHOUT and then a silence" / "Achieving MAXIMALISM through minimalism" / "An intervention can concern a LARGE mass or is acupunctural" / "Emo a architecture" / "MATERIALITY MATERIALITY" + string "o"/"a" berulang (tanpa hitungan).
- News: "News" / "More news" / "dmvAfterwork" / "11.12.2026" / "Waar: Sint-Katelijnestraat 16, 2800 Mechelen" / "Wanneer: 11.12.2026, vanaf 17u" / "13.11.2026" / "DMVAFTERWORK 11.12.2026".
- Footer: hanya "Lina Bergstrom Plus" + navigasi pill yang sama; tanpa alamat jalan.
- Visie: "OUR VISION" sangat besar + paragraf Belanda verbatim + "Some thinkings" miring.
- Hover pill "Visie": terbalik hitam dengan teks putih (tanpa gerakan).
- Tidak ada cookie banner di build (tidak ada yang teramati di situs asli).
- Kontradiksi dipertahankan apa adanya: load pertama blank lalu muncul setelah scroll vs reload langsung identik; satu gambar jalanan putih/loading di satu screenshot vs tampil penuh di screenshot lain.
- Animasi §8A: 2 Terverifikasi, 1 BELUM TERAMATI — build mengimplementasikan kedua animasi terverifikasi dan tidak menambahkan gerakan untuk yang BELUM.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Jumlah persis huruf "o" dan "a" berulang.
- Kelanjutan kalimat "STIJLLOOSHEID…" yang terpotong.
- Isi tiga gambar kanan atas halaman Visie.
- Isi halaman "Projecten", "Publicaties", "Nieuws", "Contact", "Over", "Gallery Miss Pelters".
- Alamat jalan di footer.
- Durasi/easing hover pill (hanya ganti warna tanpa gerakan).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
