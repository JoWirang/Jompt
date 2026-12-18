# Laporan Beda — Henrik Solberg Co (replika vs situs asli)

- **URL:** https://henriksolbergco.example
- **JENIS SITUS:** Situs firma investasi / venture capital (portofolio + tulisan)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua Vertical AI)
- **Sumber:** laporan inspeksi DPS batch 185 SiteInspire (laporan-inspeksi-batch-185-dps.md) — bagian No. 1121 — + replika-henriksolbergco-spesifikasi.md + terminal-inspeksi-batch-185.md (bagian 1121)
- **Build yang dibandingkan:** index.html (satu file; homepage + view halaman Vertical AI)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Footer | Suhu data live: SF 59°F / NY 39°F di observasi pertama, 62°F / 55°F di observasi ulang | Nilai pertama dipakai statis: "12 Harbor Row, Bay City, CA ☀️ 59°F" dan "8 Lantern Lane, Port City, NY ☁️ 39°F" | Sambungkan ke API cuaca live bila tersedia; sampai saat itu biarkan statis | Low |
| 2 | Halaman Vertical AI | Grid | Dua screenshot pertama setelah klik menampilkan layar gelap kosong sepenuhnya; grid baru muncul setelah reload | View halaman Vertical AI dibuka dalam keadaan gelap kosong dengan tombol reload; grid muncul setelah reload ditekan | Tidak perlu diperbaiki — keadaan gelap kosong adalah keadaan sesaat satu klik, bukan desain situs | Low |
| 3 | Halaman Vertical AI | Grid | Grid kotak-kotak gelap berisi 12 industri tersembunyi; penghitung "(0 of 12 found)" | Grid kotak gelap yang dapat diklik; penghitung berubah saat kotak ditemukan; isi industri tidak dilabeli (tidak tercatat di laporan) | Observasi ulang isi grid bila ada; sampai saat itu biarkan tanpa label | Low |
| 4 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih pucat, hitam, kuning-hijau terang, ungu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Kartu fokus | Teks body kartu "AI Infra" sudah terlihat dalam satu screenshot setelah scroll ke atas, sebelum hover sengaja pada kartu itu | Teks body kartu hanya muncul saat hover | Tidak perlu diperbaiki — keadaan asli sesaat, bukan perilaku hover yang berbeda | Low |
| 6 | Homepage | Artikel | Foto dengan kaos bertuliskan "RAVEL" dan "ARCLIGHT" / "THINK DIFFERENTLY AGAIN" | Placeholder deskriptif berlabel "[GAMBAR] foto" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 7 | Homepage | Header, footer | Tautan "About", "Team", "Founders Handbook", "Cap Table Worksheet", "Apply", kartu "AI Infra", kartu "AI Health" menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 8 | Homepage | Hero, artikel | Fragmen teks terpotong di tepi screenshot ("Deck", "…ords. No Hype. We invest in founders") | Fragmen terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, headline "No Buzzwords. No Hype. We invest in founders solving real problems with AI", tiga kartu fokus beserta teks body hover, ketujuh artikel beserta kutipan dan "Read more →", testimonial "Henrik Solberg Co has the superpower of being my first ChatApp if everything is going well or badly." + "Jonah Hartley" "CEO of PathPilot" "1 2 3 4 5", footer beserta kolom tautan dan "© Henrik Solberg Co", serta teks halaman Vertical AI "Every sector of the economy is now a vertical AI opportunity." dan "Find the industries hidden in the grid. (0 of 12 found)".
- Menu "Portfolio" menampilkan tiga item "Vertical AI" "AI Infra" "AI Health".
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/4 Terverifikasi; 4 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "About", "Team", "Founders Handbook", "Cap Table Worksheet", "Apply", kartu "AI Infra", dan kartu "AI Health".
- Isi kotak-kotak grid halaman Vertical AI (industri yang tersembunyi).
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.
