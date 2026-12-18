# Laporan Beda — Harbor Craft West (replika vs situs asli)

- **URL:** https://harborcraftwest.example
- **JENIS SITUS:** Aplikasi / produk (aplikasi bernyanyi untuk iPhone dan iPad)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×, scroll penuh, hover 2×, halaman Press dibuka, reload 1×)
- **Status observasi:** FULL
- **Sumber:** laporan inspeksi DPS batch 117 Godly (laporan-inspeksi-batch-117-dps.md) — bagian No. 784 — + replika-iorama-studio-spesifikasi.md + terminal-inspeksi-batch-117.md (bagian 784)
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Press sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Video hero di frame ponsel main (karakter bernyanyi, pose/mulut berubah antar screenshot) — video Vimeo asli | Siklus pose JS sederhana (karakter berubah pose/mulut tiap 3 detik) — stand-in, nilai 3 detik per pose dipilih sendiri, tercatat di §11 spec, prompt, dan laporan ini | Ganti stand-in dengan video asli bila tersedia; konfirmasi durasi video asli dulu (§8A r1 tetap "tidak tercatat") | Medium |
| 2 | Homepage | Fitur (Harmonious, Lyrical, Connected) | Frame video besar (video Vimeo asli; di screenshot terlihat hitam/kosong) | Placeholder berlabel "[VIDEO] … — frame video (hitam/kosong di observasi)" | Ganti placeholder dengan video asli bila tersedia | Medium |
| 3 | Homepage | Latar | Bentuk daun hijau gelap besar; menurut kode IX2 situs daun bergerak parallax mengikuti scroll (depan y 218→-500 px, belakang 0→-145 px, smoothing 50) | Daun statis (bentuk elips hijau gelap) — mengikuti yang teramati secara visual (observasi mencatat daun diam) | Putuskan dengan parent/Moy: ikuti observasi visual (statis) atau ikuti kode (parallax scroll-driven); nilai kode tercatat di §11 | Low |
| 4 | Homepage | Semua | Halaman lebih lebar dari viewport — scrollbar horizontal terlihat di bawah hero | Lebar normal, tanpa scrollbar horizontal | Tidak perlu diperbaiki — build memakai lebar normal; dicatat sebagai perbedaan | Low |
| 5 | Homepage | Hero | Ikon speaker/mute terlihat; fungsi klik tidak teramati | Tombol "♪" mati (tidak berbuat apa-apa) | Cek fungsi tombol mute di situs asli bila observasi dilanjutkan | Low |
| 6 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, hijau gelap, oranye, hijau terang — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 7 | Homepage | Header, hero, footer | Tombol menu, logo makhluk, badge App Store, tautan footer "Newsletter" / "Terms" / "Contact" menuju halaman/tujuan tertentu | Tombol/tautan mati di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan/tombol di situs asli | Low |
| 8 | Press | Semua | Halaman Press terpisah (https://harborcraftwest.example) dengan detail tiap rilisan | View terpisah dalam file build yang sama; hanya nama rilisan yang dibangun (detail tanggal/isi/tautan tidak tercatat di laporan) | Observasi detail halaman Press bila diperlukan | Low |
| 9 | Homepage | Footer | Ikon sosial (platform tidak tercatat di laporan) | Label teks "Social icons" sebagai placeholder | Ganti dengan ikon sosial asli bila platformnya terkonfirmasi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: hero "Harbor Craft West", "Explore tone and harmony,", "Converse in rhythms and", "rhymes.", "Download on the", "App Store", "Welcome Clayton", "NEW!", teks Clayton, teks cerita, ketiga teks fitur (termasuk "compliment" seperti terlihat), teks kolaborasi, semua label diagram, footer "Newsletter" / "Press" / "Terms" / "Contact", "© 2026 Harbor Craft West", dan halaman Press ("Press Releases", "Graintouch", "LOOOM", "Harbor Craft West", "GRAND TOUR", "LEGENDS", "THE JERKS").
- Layout: halaman hitam, teks putih, daun hijau gelap, pil "NEW!" oranye terang, frame ponsel di kanan hero, tiga section fitur dengan frame video, section kolaborasi/diagram, footer.
- Tidak ada banner cookie — sesuai situs asli (tidak ada banner cookie).
- Animasi §8A: r1 Terverifikasi — video hero dibangun sebagai siklus pose (stand-in 3 detik per pose, §8A tetap "tidak tercatat"); r2–r4 BELUM — tidak ada animasi yang diklaim di build untuk menu/logo/badge, frame fitur, atau daun.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi video hero dan ketiga video fitur (frame hitam/kosong di screenshot).
- Fungsi klik tombol menu, logo, badge App Store, ikon speaker/mute, dan tautan footer "Newsletter" / "Terms" / "Contact".
- Platform ikon sosial di footer.
- Detail tiap rilisan di halaman Press (tanggal, isi, tautan).
- Susunan/hubungan antar label diagram kolaborasi.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
