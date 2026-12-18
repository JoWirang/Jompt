# Laporan Beda — Nolan Reyes Press (replika vs situs asli)

- **URL:** https://nolanreyespress.example
- **JENIS SITUS:** Situs portofolio front-end developer
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + dialog proyek Robin satu halaman)
- **Sumber:** laporan inspeksi DPS batch 187 OnePageLove (laporan-inspeksi-batch-187-dps.md) — bagian No. 1135 — + replika-yasffiralmeida-com-spesifikasi.md + terminal-inspeksi-batch-187.md (bagian 1135)
- **Build yang dibandingkan:** index.html (satu file; homepage + view dialog Robin)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Top bar | Jam live "09:37" → "09:38" → "09:39" selama sesi observasi | Jam live dengan JS nyata (HH:mm 24 jam, waktu lokal browser, titik dua berkedip) — menampilkan waktu saat ini, bukan 09:37 | Tidak perlu diperbaiki — jam adalah data live; nilai 09:37–09:39 adalah keadaan saat observasi | Low |
| 2 | Homepage | Loader | Loader persentase full-screen ("11%" pada load 2, "6%" pada reload final; load 1 putih kosong) | Loader tidak dibangun; homepage langsung ditampilkan berisi | Tidak perlu diperbaiki — loader TIDAK dibangun sesuai aturan | Low |
| 3 | Homepage | Hero | Huruf "Nolan Reyes Press" duduk di baseline yang bergelombang lembut | Huruf hero ditampilkan statis | Tidak perlu diperbaiki — hero letter wave BELUM (pose tak tertangkap 2 state), build statis sesuai catatan drafting | Low |
| 4 | Homepage | Technologies | Dua baris logo teknologi tersusun berlawanan arah (marquee) | Dua baris teknologi ditampilkan sebagai baris statis | Tidak perlu diperbaiki — marquee BELUM (gerak tak tertangkap 2 state), build statis sesuai catatan drafting | Low |
| 5 | Homepage | About | Kalimat-kalimat belakangan paragraf berwarna abu-abu pucat di screenshot (keadaan scroll-fill awal) | Kalimat-kalimat itu ditampilkan abu-abu pucat seperti tertangkap | Tidak perlu diperbaiki — keadaan scroll-fill, bukan teks yang berbeda | Low |
| 6 | Homepage | Works | Foto asli tiap proyek (Robin, H2O, Omnia, Adikt Ink, New Cooking) | Placeholder berlabel "[GAMBAR] foto proyek …" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 7 | Dialog Robin | Gambar dialog | Area gambar besar berisi dua preview situs Robin ("ROBIN FABRICANT" dan "ROBIN DISTRIBUTEUR") | Placeholder berlabel "[GAMBAR] preview situs Robin" + dua kotak teks "ROBIN FABRICANT …" dan "ROBIN DISTRIBUTEUR …" seperti dikutip di laporan | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 8 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih pucat, hitam, abu-abu, oranye-merah — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 9 | Homepage, dialog | Tautan | Tautan "About", "Works", "Visit site", "Instagram", "Github", "Linkedin", dan kartu proyek "H2O", "Omnia", "Adikt Ink", "New Cooking" menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik; dialog proyek lain tidak dibuka) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: top bar ("Nolan Reyes Press 86'" "folio" "● UNAVBL 09:37 @nolanreyespress"), hero ("Nolan Reyes Press" / "Nolan Reyes Press" "FRONT-END DEVELOPER BASED IN LUXEMBOURG."), About beserta keempat kalimat paragraf, "Technologies I'm familiar with:" beserta kedua belas nama teknologi, "Works" / "Selected works" beserta kelima proyek, dialog Robin beserta paragraf dan "Visit site", dan blok kontak ("Get in touch" "Don't be shy, say hi" "© Y.A - 26'" "info[at]nolanreyespress.example" "Instagram Github Linkedin").
- Jam top bar berdetak live (HH:mm, ticking + blinking, zona lokal browser).
- Hover kartu "Robin": gambar meredup + panah putih muncul, 300 ms.
- Custom cursor: dot oranye kecil mengikuti pointer.
- Dialog Robin dibuka dari kartu "Robin" dan ditutup dengan "×", kembali ke section Works.
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 3/10 Terverifikasi (r2 jam live, r3 hover Robin 300 ms, r5 custom cursor); 7 baris BELUM; tidak ada stand-in selain fill §8A yang diterapkan.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "About", "Works", "Visit site", "Instagram", "Github", "Linkedin", dan kartu proyek "H2O", "Omnia", "Adikt Ink", "New Cooking".
- Isi foto-foto proyek dan gambar preview di dialog Robin (selain teks yang dikutip di §7.6 spesifikasi).
- Durasi / easing baris §8A selain r3 (300 ms) — tidak tercatat.
- Tablet dan mobile: not verified.
