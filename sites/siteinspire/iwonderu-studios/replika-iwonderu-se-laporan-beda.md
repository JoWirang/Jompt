# Laporan Beda — Freja Lind 20 (replika vs situs asli)

- **URL:** https://frejalind20.example (https://frejalind20.example)
- **JENIS SITUS:** Studio retouching & post-production (portofolio studio)
- **Tanggal observasi:** 29 Nov 2026 ~13:51 Makkah
- **Sumber:** laporan inspeksi batch-134-dps-siteinspire (laporan-inspeksi-batch-134-dps.md) + replika-iwonderu-se-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage 5 slide + view About maroon gelap)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu hangat pucat, abu-abu gelap, maroon, krem — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero / slide | Foto hero tidak melukis dulu (area pucat kosong di kedua load; muncul setelah scroll pergi-balik — close-up mata dengan eyeshadow emas berkilau) | Foto hero dan tiap slide memakai placeholder berlabel "[GAMBAR]"; bukan gambar asli | Tidak ada — foto asli tidak tertangkap sebagai aset | — |
| 3 | Homepage | Slide proyek | Slide lain yang lewat saat scroll tidak tertangkap terbaca (hanya 5 slide dikutip) | Hanya 5 slide yang tertangkap dibangun (FENTY BEAUTY, SWAROVKSI, MAC, ACNE STUDIOS, W MAGAZINE & MAYBELLINE); slide lain tidak dikarang | Tidak ada — slide lain tidak tertangkap | — |
| 4 | Homepage | Slide proyek | Typo "SWAROVKSI" dieja persis begitu di screenshot | "SWAROVKSI" dipertahankan verbatim [sic]; tidak "diperbaiki" | Tidak ada — typo asli dipertahankan | — |
| 5 | Homepage | Header | Klik pertama "ABOUT" di header tidak berfungsi; "ABOUT" di footer yang menavigasi | Tautan "ABOUT" header dan footer keduanya menuju view About (perilaku gagal dicatat di §11, bukan dibangun sebagai tautan mati) | Tidak ada — perilaku gagal adalah anomali observasi | — |
| 6 | About | Halaman kedua | Halaman About mendarat di tengah saat dibuka dan harus di-scroll ke atas | View About ditampilkan dari atas; pendaratan di tengah dicatat di §11, bukan dibangun | Tidak ada — pendaratan di tengah adalah anomali observasi | — |
| 7 | About | SERVICES / CLIENTS | Section "SERVICES" dan "CLIENTS" ada, tapi isinya tidak tertangkap di screenshot | Judul section ditampilkan dengan catatan "isi tidak tertangkap"; isi tidak dikarang | Tidak ada — isi tidak tertangkap | — |
| 8 | Homepage | Header / monogram | Tint monogram berubah mengikuti slide (§8A r1 BELUM — instant colour swap); hover "WORK" pudar (§8A r3 BELUM — instant state change); hover "FENTY BEAUTY" tanpa perubahan (§8A r2 BELUM) | Monogram statis abu-abu gelap; hover "WORK" memakai perubahan warna instan; hover "FENTY BEAUTY" tanpa perubahan | Tidak ada — sesuai §8A (semua BELUM, tanpa gerak) | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk header rule "Freja Lind 20, Est. 2016" / "Retouch & Post-Production" / "WORK ABOUT CONTACT", kelima caption slide ("FENTY BEAUTY" / "Marcus Ohlsson", "SWAROVKSI" [sic] / "Charles Negre", "MAC" / "Richard Burbridge", "ACNE STUDIOS" / "Sam Abell", "W MAGAZINE & MAYBELLINE" / "Marcus Ohlsson"), dan seluruh teks About yang tertangkap ("Est. 2016", alamat "Snickarbacken 10" "111 39" "Stockholm, Sweden", kedua paragraf pengantar, "INQUIRIES" "hello@frejalind20.example", tim MOA LIVERSTAM / MARIA HJORD / THERESE BRATT beserta email, "DESIGN AND CODE" "Here-Now and Bobby Digital", dan kutipan "…after being self-taught as a retoucher…").
- Animasi §8A: 0 Terverifikasi — r1–r3 semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent. Tidak ada fill §8A dari terminal untuk situs ini.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Slide proyek selain 5 yang dikutip.
- Isi section "SERVICES" dan "CLIENTS" di halaman About.
- Perilaku klik "WORK" dan "CONTACT" di header (tujuan navigasi).
- Perilaku klik "Follow us on Instagram" di halaman About.
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.
