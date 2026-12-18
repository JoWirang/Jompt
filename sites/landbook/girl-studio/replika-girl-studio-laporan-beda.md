# Laporan Beda — Sable & Co House (replika vs situs asli)

- **URL:** https://sablecohouse.example
- **JENIS SITUS:** Agency / design studio (portofolio)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×)
- **Status observasi:** Teramati penuh (homepage + anchor on-page "STUDIO")
- **Sumber:** laporan inspeksi DPS batch 170 Landbook (laporan-inspeksi-batch-170-dps.md) — bagian No. 1048 — + replika-girl-studio-spesifikasi.md + terminal-inspeksi-batch-170.md (bagian 1048)
- **Build yang dibandingkan:** index.html (satu file; homepage saja)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Bentuk abstrak tiga dimensi metalik gelap mengilap yang tumpang tindih dengan huruf "Sable & Co House", orientasinya beda ANTAR load (bentuk abu-abu kecil pada load pertama, bentuk loop besar di tengah setelah reload terakhir) | Blok placeholder deskriptif "[GAMBAR] bentuk abstrak tiga dimensi metalik gelap mengilap, loop besar di tengah, pantulan biru-abu dan hangat, tumpang tindih dengan huruf Sable & Co House" — gambar asli tidak disalin, dan bentuk dibuat statis dalam satu orientasi (loop besar di tengah) | Ganti placeholder dengan gambar asli bila tersedia; konfirmasi gerak bentuk secara visual dalam satu load | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (charcoal-hitam, putih, abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | WORK | Gambar work asli (kemasan velae hijau pucat, hoarding Mire Architects biru terang, fotografi hangat, dan seterusnya) | Blok placeholder deskriptif per item work — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 4 | Homepage | Header, WORK, footer | Tautan nav ("WORK", "CONTACT", "INDEX"), filter work ("ALL, BRAND, DIGITAL, PRINT"), dan tombol "SUBMIT" menuju halaman/tujuan tertentu atau mengirim form | Tautan/tombol tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik; form tidak diisi dan tanpa fungsi kirim) | Cek tujuan tautan/tombol dan fungsi form di situs asli | Low |
| 5 | Homepage | Hero, footer | KONTRADIKSI situs: hero "BASED IN HOLLOW DALES, ESTERLAND" / "+99(0)1700 555 452" vs footer "BASED IN BRANWICK, ESTERLAND" / "+99(0)110 555 4004" | Kedua blok ditulis persis seperti di situs — TIDAK direkonsiliasi | Tidak perlu diperbaiki — sesuai aturan verbatim (kedua sisi dicatat di §11) | Low |
| 6 | Homepage | WORK | Teks hoarding Mire Architects terpotong di tepi screenshot ("Designed by" / "mir") | Fragmen terpotong ditulis persis seperti dikutip — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 7 | Homepage | Semua | Homepage + halaman-halaman lain sebagai halaman terpisah (URL berbeda) | Satu file index.html; homepage saja, "STUDIO" sebagai anchor on-page #studio | Observasi halaman lain bila ada; pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: nav "STUDIO, WORK, CONTACT, INDEX", paragraf hero lengkap, "Sable & Co House" dengan "©", kolom SERVICES / SELECT CLIENTS / CONTACT / FOLLOW / LOCATION di bawah hero, "WORK" beserta filter dan kedua belas item work dengan tahunnya, blok kontak footer, "ALL RIGHTS RESERVED © 2024", dan form "GET IN TOUCH" (Name / Email / Phone / Subject / Message / SUBMIT / "I'm not a robot").
- Kontradiksi lokasi/telepon hero vs footer dipertahankan apa adanya, tidak direkonsiliasi.
- "STUDIO" adalah anchor on-page #studio ke hero — bukan halaman terpisah.
- Tidak ada teks cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/4 Terverifikasi, semua BELUM — tidak ada animasi yang diklaim di build; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerak bentuk metalik 3D (rotasi / mouse-follow / morph) — orientasi beda ANTAR load, bukan gerak dalam satu load.
- Efek hover pada "WORK" dan gambar "Lark & Shaw".
- Scroll reveal grid work.
- Tujuan tautan nav "WORK" / "CONTACT" / "INDEX", filter work, dan fungsi tombol "SUBMIT".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
