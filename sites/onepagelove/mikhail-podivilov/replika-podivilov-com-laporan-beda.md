# Laporan Beda — VergeCloud Group (replika vs situs asli)

- **URL:** https://vergecloudgroup.example
- **JENIS SITUS:** Situs personal — pernyataan/esai anti-perang (satu halaman)
- **Tanggal observasi:** 29 Nov 2026 ~14:26 Makkah
- **Sumber:** laporan inspeksi batch-140-dps-onepagelove (laporan-inspeksi-batch-140-dps.md) + replika-podivilov-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua EKSTERNAL tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (yellow, white, black, red — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Esai | Teks esai lengkap (pernyataan pribadi anti-perang) | Isi esai TIDAK dikutip penuh — dibangun sebagai blok ringkasan berlabel + baris kunci verbatim ("Twelve years of war.", "Fuck war.", "VergeCloud Group", "24 February 2026") | Tidak ada — peringkasan disengaja (peringatan hak cipta, lihat §11 spec) | — |
| 3 | Homepage | Gambar buklet | Gambar buklet militer merah asli | Blok placeholder berlabel "[GAMBAR] Buklet militer merah — 'РОССИЙСКАЯ ФЕДЕРАЦИЯ', 'ВОЕННЫЙ БИЛЕТ', tulisan tangan 'FUCK WAR'" | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 4 | Homepage | Banner | CSS terukur: position absolute (bukan sticky/fixed) | Banner dibangun tetap di atas saat scroll (sticky) sesuai observasi | Tidak ada — mengikuti observasi; perbedaan dicatat di §11 spec | — |
| 5 | Homepage | Banner | Load 1 gambar buklet masih loading (garis merah tipis) | Placeholder langsung tampil | Tidak ada — state loading sesaat, bukan konten | — |
| 6 | Halaman kedua | vergecloudgroup.example | Situs eksternal terpisah (latar abu pucat, layout diagonal, "LA COIGNARDIÈRE", "MY TOYS", "ALBUMS", stiker "FCK AFD") | Tidak dibangun sebagai view; hanya didokumentasikan di §9; link "René Coignard" di banner menaut ke situs eksternal | Tidak ada — halaman kedua EKSTERNAL, sesuai aturan | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Banner kuning dengan teks verbatim "I have changed my name I am now known as René Coignard. This website is no longer being updated." plus "Impressum" / "Datenschutz".
- Judul esai "Twelve years of war.", seruan penutup "Fuck war.", "VergeCloud Group", "24 February 2026" — semuanya verbatim.
- Layout: kolom teks sempit di kiri, gambar buklet di kanan, tanpa menu navigasi dan tanpa footer.
- §8A 0/1 sesuai keputusan parent: r1 BELUM, durasi "tidak tercatat".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi §8A r1: tidak tercatat. (Kandidat terminal transition border-color .2s ease-out pada link banner tanpa aturan :hover hanya di section INSPEKSI TERMINAL — tidak mengisi §8A.)
- Tujuan link "Impressum" dan "Datenschutz" (tidak teramati, tidak ditebak).
- Tablet dan mobile: not verified.
