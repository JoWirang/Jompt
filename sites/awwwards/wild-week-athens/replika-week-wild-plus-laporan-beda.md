# Laporan Beda — Folio System Press (gabungan No. 718)

Perbandingan antara situs asli (laporan inspeksi batch 104) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Reveal blok biru (§8A r1, Terverifikasi) | Blok biru pucat menutupi huruf heading dan intro, lalu huruf terlihat penuh; tertangkap 2 state | Reveal blok biru pucat 0,6 detik saat load (stand-in §11) | Tidak — §8A tetap "tidak tercatat"; 0,6 detik stand-in, bukan terukur |
| 2 | Homepage | Rotasi teks intro (§8A r2, Terverifikasi) | Teks intro berubah dari versi pertama ke versi kedua dalam satu sesi setelah scroll; dua versi lengkap tertangkap | Kedua versi intro dirotasi, 8 detik/versi (stand-in §11) | Tidak — §8A tetap "tidak tercatat"; 8 detik/versi stand-in, bukan terukur |
| 3 | Homepage | Hover "VISIT SITE" (§8A r3, BELUM) | Sorot kuning terang pada "VISIT SITE" Folio System Press; sel baris Vienna terisi biru pucat; perubahan warna saja | Hover "VISIT SITE" menyorot kuning; hover baris Vienna mengisi sel biru pucat | Tidak — §8A BELUM |
| 4 | Homepage | Sel foto (§8A r4, BELUM) | Kotak biru pucat bersilang, statis; tidak ada foto yang load | Placeholder kotak biru pucat bersilang berlabel "[GAMBAR]" | Tidak — §8A BELUM; foto memang tidak pernah load |
| 5 | Homepage | Heading | "Folio System Press WEEK" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Paragraf intro | Dua versi lengkap (lihat §7 spec) | Dibangun verbatim, dirotasi | Tidak |
| 7 | Homepage | Baris kota 7–1 | "7" "Folio System Press" "03/26" "VISIT SITE" / "6" "VIENNA" "07/25" "VISIT SITE" / "5" "LONDON" "03/25" "NO SITE" / "4" "VIENNA" "06/24" "NO SITE" / "3" "MADRID" "03/24" "NO SITE" / "2" "VIENNA" "07/23" "NO SITE" / "1" "VIENNA" "01/23" "NO SITE" | Dibangun apa adanya; "VISIT SITE" Folio System Press membuka view kedua | Tidak |
| 8 | Homepage | Footer | "©2026 Folio System Press. ALL RIGHTS RESERVED." / "MADE BY Folio System Press PROUDLY IN RESIDENCE" — dua kata disorot kuning terang, kata mana tidak teridentifikasi di screenshot | Dibangun apa adanya tanpa sorot spesifik | Tidak — kata yang disorot tidak teridentifikasi |
| 9 | /athens-26 | Halaman kedua | Area atas kosong pucat, tanpa copy hero; "THE FACTS" / "D." / "March 26 – 29, 2026" / "P." [terpotong] / "27 Mythical Creatures" [terpotong] | Dibangun sebagai view kedua di file yang sama: area kosong pucat + copy apa adanya, teks [terpotong] tidak dilengkapi | Tidak |
| 10 | Homepage | Banner cookie | Tidak ada banner cookie yang terlihat | Tidak dibangun (tidak ada) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto di sel placeholder — tidak ada foto yang load di observasi (kotak biru pucat bersilang saja); dibangun sebagai placeholder berlabel "[GAMBAR]" + §11.
- Teks yang terpotong di halaman /athens-26 ("P.", "27 Mythical Creatures") — ditampilkan terpotong, JANGAN dilengkapi.
- §8A 2/4; r1 dan r2 Terverifikasi tapi durasi "tidak tercatat" — stand-in §11: r1 reveal 0,6 detik, r2 rotasi teks 8 detik/versi. Nilai fade appear 0,1 detik dari terminal hanya kandidat (efek teramati adalah wipe blok, bukan fade), bukan fill.
- Tidak ada banner cookie di situs ini.
