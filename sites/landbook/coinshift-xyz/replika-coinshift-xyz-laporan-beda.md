# Laporan Beda — Oakridge Capital (replika vs situs asli)

- **URL:** https://oakridgecapital.example
- **JENIS SITUS:** Fintech / tokenized credit (landing page produk token Oakridge Capital)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×)
- **Status observasi:** Teramati penuh (homepage + halaman kedua Analytics di subdomain eksternal)
- **Sumber:** laporan inspeksi DPS batch 170 Landbook (laporan-inspeksi-batch-170-dps.md) — bagian No. 1047 — + replika-coinshift-xyz-spesifikasi.md + terminal-inspeksi-batch-170.md (bagian 1047)
- **Build yang dibandingkan:** index.html (satu file; homepage saja)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hampir hitam, putih, abu-abu, oranye-merah — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Gelombang dekoratif hero berjalan terus di latar (keyframes di CSS) | Latar hero statis — gelombang tidak dianimasikan (dekorasi latar, bukan load-in headline; gerak tidak terkonfirmasi visual sebagai elemen yang diamati) | Konfirmasi tampilan gelombang secara visual; bila perlu, tambahkan dekorasi latar statis | Low |
| 3 | Homepage | Hero, panel statistik | Dot "Live" berdenyut (pulse di CSS) | Dot "Live" statis | Konfirmasi denyut dot secara visual; bila terkonfirmasi, animasikan dan isi §8A | Low |
| 4 | Homepage | Hero, panel statistik | Angka live (NAV, yield, reserves) adalah data live dari situs | Nilai statis seperti teramati ("$1.038006", "5.62%", "$34.8M") — tidak diperbarui | Tidak perlu diperbaiki — replika statis sesuai observasi | Low |
| 5 | Homepage | Header, footer | Tautan nav ("Season 1 Points", "Legal") dan tombol "Launch App" menuju halaman/tujuan tertentu | Tautan/tombol tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik; "Analytics" mengarah ke subdomain eksternal yang tidak dibangun) | Cek tujuan tautan/tombol di situs asli | Low |
| 6 | Analytics (eksternal) | Semua | Halaman Analytics di https://oakridgecapital.example dengan angka "$1.038007", "30-DAY APR +5.48%", dan seterusnya | TIDAK dibangun (subdomain eksternal) — isinya hanya didokumentasikan di §6 spesifikasi | Tidak perlu diperbaiki — sesuai instruksi drafting (halaman kedua eksternal jangan dibangun) | Low |
| 7 | Homepage | Semua | Beberapa kalimat terpotong di tepi screenshot (mis. "The world's", "the market's best", "and holding", "money marke", "Choose your chain — Ethereum,", "Season 1 is already") | Fragmen terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 8 | Homepage | Semua | Homepage + halaman-halaman lain sebagai halaman terpisah (URL berbeda) | Satu file index.html; homepage saja, tanpa halaman kedua | Observasi halaman lain bila ada; pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap di homepage: header, hero (headline, sub-headline, panel statistik lengkap dengan footnote), "BACKED BY" beserta kelima nama pendukung, "THE PROBLEM", "THE SOLUTION" / "THE FUND", "HOW TO INVEST", "BUILT TO BE TRUSTED", "THE PORTFOLIO", "THE INFRASTRUCTURE", "Airdrop" / "Season 1 points", "Get started", dan footer lengkap termasuk disclaimer dan "© 2025 Oakridge Capital".
- Nilai homepage dipakai apa adanya: NAV "$1.038006" dan "30-day yield 5.62%" — TIDAK diselaraskan dengan nilai Analytics ("$1.038007" / "30-DAY APR +5.48%"); kedua sisi dicatat di §11.
- Reload mengembalikan posisi scroll sebelumnya (bukan ke atas) — dicatat di §11.
- Tidak ada teks cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/5 Terverifikasi, semua BELUM — tidak ada animasi yang diklaim di build; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan nav "Season 1 Points" / "Legal" dan tombol "Launch App".
- Gerak load-in headline hero dan panel statistik.
- Efek hover pada "Analytics" dan "Launch App".
- Update angka live (NAV, yield, reserves) — tidak ada interval/animasi angka di CSS.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
