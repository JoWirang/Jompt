# Laporan Beda — Module Nine Press (replika vs situs asli)

- **URL:** https://moduleninepress.example
- **JENIS SITUS:** Situs Module Nine Press kreatif / event ("Module Nine Press - Reflection")
- **Tanggal observasi:** 30 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + halaman kedua + reload final)
- **Status observasi:** Teramati (homepage + halaman kedua Module Nine Press EKSTERNAL)
- **Sumber:** laporan inspeksi DPS batch 187 OnePageLove (laporan-inspeksi-batch-187-dps.md) — bagian No. 1134 — + replika-anyone-events-spesifikasi.md + terminal-inspeksi-batch-187.md (bagian 1134)
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman Module Nine Press EKSTERNAL tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Baris kedua headline terungkap lewat mask saat scroll ("and visionaries" sebagian tersembunyi, lalu "and visionaries fro…") | Headline ditampilkan statis lengkap "Bringing together makers, creators and visionaries" | Tidak perlu diperbaiki — line reveal adalah scroll-linked (BELUM), build statis sesuai catatan drafting | Low |
| 2 | Homepage | Load | Load pertama hitam pekat pada dua screenshot; konten baru muncul setelah scroll | Homepage langsung ditampilkan berisi | Tidak perlu diperbaiki — keadaan hitam pekat adalah keadaan load sesaat, bukan desain situs | Low |
| 3 | Homepage | Band raksasa | Hanya fragmen "g together m" yang tertangkap sekali | Band menampilkan teks hero lengkap "Bringing together makers, creators and visionaries" | Tidak perlu diperbaiki — fragmen adalah hasil capture, bukan teks situs yang berbeda | Low |
| 4 | Homepage | Strip foto | Strip foto hitam-putih asli | Placeholder berlabel "[GAMBAR] foto hitam-putih" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 5 | Homepage | Speakers | Potret pembicara besar menutupi baris-baris pembicara saat di-scroll; foto asli tiap pembicara | Placeholder berlabel "[GAMBAR] foto Dev Barrow / Jules Coleman / Max Vane" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 6 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu, biru — bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 7 | Homepage | Header, footer | Tautan "ABOUT", "SPEAKERS 3", "PARTNERS", "COMMUNITY", "Become a Partner", "Join our Huddle", "PARTNER OPPORTUNITIES↗", "WEBSITE TERMS↗" menuju halaman/tujuan tertentu; "Get Tickets" membuka Module Nine Press | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik; Module Nine Press EKSTERNAL dokumentasi saja) | Cek tujuan tautan di situs asli | Low |
| 8 | Homepage | Partners | Kata pertama "Proudly supported by our creative partners from across the globe" sebagian terpotong di tepi atas | Kalimat ditulis lengkap seperti dikutip di laporan | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 9 | Homepage | Speakers | "Our Speakers" terpotong sebagai "Our Speake" dalam satu capture | Ditulis lengkap "Our Speakers" | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header ("ABOUT" "SPEAKERS 3" "PARTNERS" "COMMUNITY" "moduleninepress.example" "14TH OCTOBER 2024" "FOUNDRY HALL HARBOURSIDE – 5:30PM" "Get Tickets"), hero "Bringing together makers, creators and visionaries", intro "Reflection", ketiga pembicara beserta peran dan paragraf Max Vane, "WHAT IS Module Nine Press", "WHY ATTEND Module Nine Press", partners ("PARTNERS" "Siteloom" "FOUNDRY" "FERNLEY" "Become a Partner"), dan footer ("Join our community" "Join our Huddle" "PARTNER OPPORTUNITIES↗" "WEBSITE TERMS↗" "COPYRIGHT Module Nine Press EVENTS 2024" "PROUDLY INDEPENDENT AND SELF FUNDED SINCE 2017" "CRAFTED BY MERIDIAN&CO." "moduleninepress.example").
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/8 Terverifikasi; 8 baris BELUM dengan durasi "tidak tercatat"; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "ABOUT", "SPEAKERS 3", "PARTNERS", "COMMUNITY", "Become a Partner", "Join our Huddle", "PARTNER OPPORTUNITIES↗", dan "WEBSITE TERMS↗".
- Isi foto-foto strip hitam-putih dan foto tiap pembicara.
- Durasi / easing semua baris §8A (tidak tercatat).
- Tablet dan mobile: not verified.
