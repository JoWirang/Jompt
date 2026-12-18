# Laporan Beda — Kestrel Studio Systems (replika vs situs asli)

- **URL:** https://kestrelstudiosystems.example
- **JENIS SITUS:** Studio arsitektur (Italia) — portofolio proyek
- **Tanggal observasi:** 29 Nov 2026 ~14:32 Makkah
- **Sumber:** laporan inspeksi DPS batch-137-dps-siteinspire (laporan-inspeksi-batch-137-dps.md) + replika-studio-gerosa-it-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Regesto)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto asli gedung kantor saat dusk (biru-abu) | Placeholder berlabel "[GAMBAR] Foto gedung kantor saat dusk (fullscreen)" — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Hero | Slow zoom/reframing foto hero, durasi tidak tercatat (Terverifikasi, §8A r1) | Slow zoom (Ken Burns) dengan STAND-IN 10 detik/siklus — nilai stand-in dinyatakan di §11 spek dan prompt | Ukur durasi persis dari situs asli bila memungkinkan; sampai saat itu biarkan stand-in 10 detik/siklus | Medium |
| 3 | Homepage | Hero | Scroll memperbesar foto, bukan menampilkan section/footer lain | Scroll memperbesar foto via JS (skala bertambah dengan scroll); tidak ada section/footer homepage lain | Tidak ada perbaikan | Low |
| 4 | Homepage | Slide | Slide 1 "Uffici tecnici Boffi" dengan angka 1–4; tidak ada pergantian slide teramati | Slide 1 saja; angka 2–4 tidak mengganti slide | Tidak ada perbaikan — tidak ada pergantian teramati | Low |
| 5 | Homepage | Hero | Load pertama gambar hero masih loading saat ditangkap | Placeholder berlabel (foto tidak pernah tampil sebagai foto asli) | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 6 | Regesto | Tabel proyek | Baris "2026 — Nuova sede produttiva" dan "2026 — Uffici tecnici" tanpa COMMITTENTE/LUOGO yang tertangkap di laporan | Sel COMMITTENTE dan LUOGO pada dua baris itu dibiarkan kosong | Lengkapi dari situs asli bila tertangkap | Low |
| 7 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (kuning-hijau pucat, putih, hitam — bukan kode hex terukur); font memakai keluarga generik sans-serif | Nilai hex/font terukur hanya ada di section INSPEKSI TERMINAL pada spek dan prompt final; sampai saat itu biarkan deskriptif | Medium |
| 8 | Homepage | Hero | Durasi slow zoom persis | Durasi §8A r1 "tidak tercatat"; zoom di build memakai stand-in 10 detik/siklus | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header kuning-hijau pucat "Kestrel Studio Systems", "Selezione lavori", "Regesto", "+" persis.
- Strip intro "Dal 1980 lo Kestrel Studio Systems progetta con la massima attenzione i luoghi del lavoro, della ricerca e della produzione." persis.
- Slide 1 "Uffici tecnici Boffi" dengan angka 1–4 persis.
- View Regesto lengkap: filter, heading tabel, baris-baris proyek, dan footer Regesto ("Kestrel Studio Systems ©2025", "P. IVA 02619050136", "hello@kestrelstudiosystems.example", "+39 031 608216", "VIA MILANO, 11 22045 LAMBRUGO (CO)", "PRIVACY POLICY", "WEBSITE ATTO") persis.
- Hover "Selezione lavori" dan "Regesto": tidak ada perubahan terlihat — diterapkan (tanpa efek hover).
- Animasi §8A: 1/2 Terverifikasi (r1 slow zoom hero, durasi "tidak tercatat"); r2 BELUM dengan Durasi "tidak tercatat" — diterapkan; tidak ada fill terminal di situs ini.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi slide 2–4 ("Uffici tecnici Boffi" hanya slide 1 yang tertangkap) — tidak dibangun.
- Sisa baris tabel Regesto di luar yang dikutip di §7 — tidak dilengkapi.
- Tujuan tautan footer "PRIVACY POLICY" dan "WEBSITE ATTO" — tidak diklik, tidak dibangun sebagai halaman.
- Tampilan selain desktop: not verified.
