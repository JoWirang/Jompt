# Laporan Beda — Clearway Collective (gabungan No. 1022)

Perbandingan antara situs asli (laporan inspeksi batch 165) dan build replika di `index.html`. Situs PARTIAL cookie #38: hanya load 1, tanpa hover, tanpa halaman kedua, tanpa load 2, tanpa reload.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Panel cookie (§8A r1) | Panel kartu biru-abu pucat besar, kanan-bawah, menutupi sekitar seperempat kanan-bawah viewport dan sebagian hero; tidak ada di screenshot pertama, muncul belakangan di sesi yang sama | TIDAK dibangun; teks panel hanya dicatat di §12 spec/prompt + §11 | Tidak — panel cookie TIDAK PERNAH di build; §8A r1 BELUM |
| 2 | Homepage | Header | "Clearway Collective" + mark kotak biru pucat, "PRODUCTS +", "SOLUTIONS +", "RESOURCES +", "SERVICES", "GET IN TOUCH" | Dibangun apa adanya; semua tautan data-dead (tidak ada halaman kedua yang teramati) + §11 | Tidak |
| 3 | Homepage | Hero eyebrow | "[ RECOGNIZED AS THE BEST MVNE GLOBALLY ]" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Hero headline | "Streamline Operations, Skyrocket Revenue, and Delight Customers" | Dibangun apa adanya (terkonfirmasi identik sebagai H1 di inspeksi terminal) | Tidak |
| 5 | Homepage | Hero tombol | "SERVICES →" (gelap, teks pucat) dan "PRODUCT →" (biru pucat, teks gelap) | Dibangun apa adanya; tombol data-dead + §11 | Tidak |
| 6 | Homepage | Isi di bawah hero | Tidak teramati (situs di-skip di bawah aturan cookie keras) | Tidak dibangun | Tidak — tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Panel cookie (§8A r1, BELUM): kemunculan saja tanpa gerak tertangkap — panel TIDAK PERNAH dibangun; teksnya hanya di §12 spec/prompt.
- Halaman kedua: tidak ada yang dibuka (situs di-skip) — tidak dibangun; semua tautan header data-dead + §11.
- Hover: tidak dilakukan (situs di-skip) — tidak ada efek hover di build.
- Isi di bawah hero: tidak teramati — tidak dibangun.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat".
