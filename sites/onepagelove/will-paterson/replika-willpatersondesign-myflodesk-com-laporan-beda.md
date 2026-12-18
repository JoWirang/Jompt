# Laporan Beda — Arjun Mehta One (replika vs situs asli)

- **URL:** https://arjunmehtaone.example
- **JENIS SITUS:** Landing page newsletter — Flodesk landing page (graphic designer / brand identity)
- **Tanggal observasi:** 29 Nov 2026 ~15:16 Makkah
- **Sumber:** laporan inspeksi batch-143-dps-onepagelove (laporan-inspeksi-batch-143-dps.md) + replika-willpatersondesign-myflodesk-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua Logo Launch EKSTERNAL tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs (bundle Flodesk) | Warna memakai nama warna CSS deskriptif (beige, black, orangered, darkred, white — bukan kode hex terukur); font memakai keluarga generik serif/cursive | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Foto potret | Foto pria berambut keriting berkacamata, latar merah karat | Blok placeholder berlabel "[GAMBAR]" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Logo + tanda tangan | Logo script "Arjun Mehta One" dan tanda tangan tulisan tangan asli (gambar) | Logo dan tanda tangan dibangun sebagai teks dengan keluarga generik cursive | Ganti dengan gambar asli bila tersedia | Low |
| 4 | Homepage | Form | Form Flodesk (tidak pernah diisi/dikirim saat observasi) | Form dibangun apa adanya (kosong, tanpa opsi terpilih, tombol tanpa aksi kirim) | Tidak ada — perilaku kirim tidak teramati | — |
| 5 | Homepage | Loader | Kode loader ada di shell (spinner 1 detik/putaran, fade 0,4 detik) tetapi tidak pernah terlihat di observasi | Tidak ada loader yang dibangun | Tidak ada — loader tidak teramati; §8A tetap 0/0 | — |
| 6 | Halaman kedua | Logo Launch | Situs eksternal arjunmehtaone.example (halaman biru gelap, "Logotype Design Course") | Tidak dibangun sebagai view; hanya didokumentasikan di §9; kartu "LOGO LAUNCH" menaut ke situs eksternal | Tidak ada — halaman kedua EKSTERNAL, sesuai aturan | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "I guide graphic designers on how to succeed in the creative industry", "Get weekly guidance and insights into how I run our brand identity agency and extensive behind-the-scenes conversations. ✨", label form dan opsi ("Weekly Newsletter", "Assets 4D", "Logo Launch", "Join the list"), keempat kartu "What I'm Up To" — termasuk kartu ke-4 yang berakhir "every time.Add a description here..." verbatim — dan teks about "This was meant to be" / "Nice to meet you! I'm Arjun Mehta One…".
- Satu kolom tengah sempit krem hangat, tanpa navigasi, form sign-up, satu foto potret, empat kartu bordered, about pendek, dua ikon sosial bundar oranye-merah.
- Halaman sepenuhnya statis; §8A 0/0 sesuai keputusan parent (tidak ada baris §8A).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Perilaku form saat diisi/dikirim (tidak pernah dicoba).
- Loader (hanya ada di kode shell; tidak pernah terlihat).
- Tablet dan mobile: not verified.
