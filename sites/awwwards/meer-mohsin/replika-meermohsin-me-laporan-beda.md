# Laporan Beda — Henrik Solberg (replika vs situs asli)

- **URL:** https://henriksolberg.example
- **JENIS SITUS:** Portfolio (front-end developer, UI/UX designer & 3D web developer)
- **Tanggal observasi:** 27 Nov 2026, Env 1 07:45–08:47 +03 (overlay mentok) dan Env 2 08:49–09:09 +03 (19 menit, 5 load — overlay flaky, homepage penuh terobservasi visual pada load yang lolos)
- **Sumber:** laporan inspeksi DPS batch 02 (laporan-inspeksi-batch-02-dps.md) — bagian No. 210 + suplemen Env 2 — + replika-meermohsin-me-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + article overlay sebagai view terpisah di alamat yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua foto | Foto asli (wajah pria di hero, foto kolase services bernuansa merah, falling-men, tangan memegang ponsel aplikasi keuangan hijau limau, gambar batu gelap bertepi merah) | Blok placeholder berwarna deskriptif dengan label isi gambar — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, merah terang, putih, abu pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Overlay aktivasi | Counter menghitung "000" → "100" dengan kecepatan asli yang tidak tercatat; perilaku FLAKY — kadang hilang sendiri (terlihat di "099", "091"), kadang mentok di "000" meski diklik 6× + tunggu 60 detik; klik tidak pernah membantu | Overlay dipercepat wajar di build (counter 000 → 100 dalam sekitar 8 detik) lalu pergi dan hero terungkap; perilaku mentok TIDAK dibuat di build, hanya didokumentasikan di spesifikasi §7.1 dan §12 | Tidak perlu diperbaiki — percepatan disengaja dan perilaku mentok adalah cacat situs asli, bukan desain; dicatat di sini | Low |
| 4 | Homepage | Hero | Adegan 3D / foto asli wajah pria di atas cahaya radial merah dengan grafik putih berduri menutupi mata | Blok placeholder berlabel + grafik duri CSS di atasnya; huruf raksasa "IT WAS ALWAYS GOING TO BE THIS WAY." sebagai teks | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 5 | Homepage | Scroll | Scroll sangat pinned: beberapa langkah scroll memajukan satu animasi pinned; scroll bawah berulang sempat tidak bergerak melewati interstitial marquee | Scroll normal per section: services dan awards memakai section sticky tinggi (320vh) yang berganti panel/kartu ikut scroll; process beam tumbuh ikut scroll; section lain reveal saat masuk viewport | Tidak perlu diperbaiki — pemadatan disengaja agar replika bisa dipakai; perilaku scroll-driven dipertahankan | Low |
| 6 | Homepage | Services | Panel services 3D asli dengan foto kolase dan grid geometris merah; gambar tengah berganti saat scroll | Panel disederhanakan: kata script besar ("UI-UX" / "3D WEB" / "LEGACY") + blok placeholder kolase + garis grid CSS; pergantian panel ikut scroll | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 7 | Homepage | Awards | Terrain 3D merah low-poly asli; kartu award 3D meluncur/berputar ke tengah | Terrain diganti latar hitam; kartu award berupa panel berwarna (merah, biru pucat, ungu) yang meluncur/berputar masuk ikut scroll | Tidak perlu diperbaiki — penyederhanaan 3D disengaja | Low |
| 8 | Homepage | Story | Televisi kecil tua dengan static asli (video/static bergerak) | Static dibuat dengan canvas noise JS (pola acak yang diperbarui tiap 120 ms) | Tidak perlu diperbaiki — efek setara | Low |
| 9 | Homepage | Navigasi | Klik "W O R K" dan "CONTACT US" melompat ke section (contact section ada di situs asli) | Klik "W O R K" melompat ke #work (sesuai situs asli); "CONTACT US" tidak berfungsi karena section kontak hanya dari page text (§12) dan tidak masuk build; tautan "ABOUT", "SERVICES", "BLOG", "CLIPSTREAM", "SNAPGRAM", "SHOWREEL" tidak berfungsi (tujuan BELUM TERAMATI) | Cek tujuan tautan di situs asli bila memungkinkan | Low |
| 10 | Homepage | Semua | Durasi / easing animasi persis (counter overlay, fade hero, marquee, carousel, beam, award) | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 11 | Homepage | Gambar gagal | Beberapa gambar gagal load/decode di browser observasi (2 gagal + 2 pending tiap load; sampai 10 di services) — nama file tidak diketahui | Tidak ada gambar gagal di build; semua visual adalah placeholder berlabel | Tidak perlu diperbaiki — kegagalan load adalah kondisi browser observasi, bukan desain | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk navigasi berjarak "H O M E" / "A B O U T" / "S E R V I C E S" / "W O R K" / "B L O G" / "C O N T A C T U S" / "C L I P S T R E A M" / "S N A P G R A M" / "S H O W R E E L"; hero "I create digital experiences that aren't just seen they're felt. ..."; "VISUAL STORYTELLER", "UI/UX DESIGNER", "3D WEB DEVELOPER"; "IT WAS ALWAYS GOING TO BE THIS WAY."; "TENSION x IMMERSION x IMPACT x"; "THIS WILL FEEL DIFFERENT" + paragraf lengkap; statistik "10+ EACH ONE DIFFERENT. ..." / "25+ EACH ONE PUSHED BEYOND THE OBVIOUS." / "6+ LEARNING FAST. MOVING FASTER."; kalimat transisi "Design attracts attention. Development brings it to life. ..."; services "UI-UX" / "3D WEB" / "LEGACY" + 8 skill; story "The fall was always part of the path. ..."; lorem ipsum pertama; "Gallery", "CONTRIBUTION", "VIEW", "01", "05 FINANCE" + deskripsi; 4 langkah process dengan typo "viual" dan huruf "i" kecil; "VISUAL JOURNAL" + 3 kartu dan tanggalnya; "AWARDS & RECOGNIZATIONS" + 3 kartu award + "Pinnacle. winners" + kalimat sertifikat sampai titik potong "…"; "EVERY GREAT STORY NEEDS A POWERFUL ENDING." + "LET'S BE CREATIVE"; artikel "June 12, 2026", "Designing Through Motion", paragraf lengkap, "Henrik Solberg".
- Overlay aktivasi: layar merah bertekstur, counter tulisan tangan hitam raksasa "000" → "100", "CLICK ANYWHERE TO ACTIVATE THE EXPERIENCE" di tengah bawah.
- Kontradiksi dipertahankan apa adanya: label nav berjarak vs tanpa spasi di page text; "10+"/"25+"/"6+" vs "1 0 +"/"2 5 +"/"6 +"; pemisah strip "x" vs "+"; penomoran work "Work 0/1/3/5/9" vs hanya "05 FINANCE" terkonfirmasi visual; "AWARDS & RECOGNIZATIONS"; "viual"; huruf "i" kecil di process; dua blok "lorem ipsum" di samping copy selesai; kartu journal "July 1, 2026" vs artikel "June 12, 2026"; overlay flaky (hilang sendiri vs mentok "000").
- Animasi §8A: counter overlay naik lalu overlay pergi; hero fade/menajam masuk; marquee bergerak horizontal; section "THIS WILL FEEL DIFFERENT" slide/fade masuk; statistik muncul; services carousel crossfade/slide + gambar berganti; panel falling-men berganti + static TV; work showcase berganti; process beam maju + langkah fade masuk; kartu award slide/rotate bersiklus; ending wreath muncul/membesar; article overlay buka/tutup dengan X — diterapkan; hover "W O R K" dan kartu journal pertama — ditandai belum teramati, tidak dibuat sebagai animasi.
- Kontak form, kalimat "lorem ipsum" kedua, dan item "CODEFORGE" TIDAK masuk build (hanya §12 spesifikasi) — 0 bocor terverifikasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Hover pada link "W O R K" dan kartu journal pertama (2× masing-masing, tidak ada perubahan terlihat).
- Tujuan tautan navigasi "ABOUT", "SERVICES", "BLOG", "CLIPSTREAM", "SNAPGRAM", "SHOWREEL".
- Nama file gambar yang gagal load / pending (2 gagal + 2 pending tiap load; sampai 10 di services).
- Isi lengkap kalimat sertifikat award setelah "…" (terpotong di laporan).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
