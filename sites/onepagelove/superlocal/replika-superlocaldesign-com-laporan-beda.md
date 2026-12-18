# Laporan Beda — Chronicle Nine Lab (gabungan No. 524)

Perbandingan antara situs asli (laporan inspeksi batch 65) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Headline saat reveal | "HE ES I EA AR" / "LA E" (artefak reveal, huruf bertitik sebagian) | Headline dibangun LENGKAP "THE BEST IDEAS ARE MADE TO CIRCULATE."; artefak reveal tidak direplika sebagai teks | Tidak — artefak reveal bukan teks berbeda |
| 2 | Homepage | Reveal headline + koin | Huruf bertitik + koin emas assemble/reveal, koin membesar dan bergerak | Reveal memakai nilai terukur §8A baris 3: load-rise 0,8 detik cubic-bezier(.22,.9,.28,1), koin pop 0,4 detik / pill pop 0,26 detik cubic-bezier(.16,1.16,.3,1), stagger 60/120 ms | Tidak |
| 3 | Homepage | Hover pill "Lineup" | Pill berubah oranye dan membesar | Hover state: oranye + membesar (font-size 1rem → 1,72975rem) memakai nilai CSS terukur; §8A baris 2 TETAP BELUM TERAMATI | Tidak — kontradiksi dicatat di §11/§12 |
| 4 | Homepage | Hover pill "Mint your coin" | Tidak ada perubahan jelas yang tertangkap | Pill tanpa efek hover khusus | Tidak |
| 5 | Homepage | Foto bundar melayang | Foto-foto bundar drift/melayang pelan | Placeholder bundar berlabel dengan animasi melayang stand-in 3s | Tidak — drift asli "tidak tercatat"; nilai build adalah stand-in yang diungkap |
| 6 | Homepage | Pita hari jadwal | Pita berubah warna (putih/oranye) saat masuk pandangan | Pita "08.09 Tuesday" dibangun oranye, sisanya putih, tanpa animasi perubahan warna; §8A baris 5 tetap BELUM TERAMATI | Tidak — nilai terminal 0,45s tetap terminal-only |
| 7 | Homepage | Nama lineup | Tidak tertangkap secara terbaca di screenshot | Tidak ada di build (§12 saja) | Tidak — tidak dikarang |
| 8 | Homepage | Benefit kartu pack | Tidak tertangkap secara terbaca di screenshot | Kartu hanya berisi nama + harga + "save …" (§12 saja) | Tidak — tidak dikarang |
| 9 | Homepage | Harga pack | "Chronicle Nine Lab" "$5.600" / "$7.000" / "save $1.400"; "Chronicle Nine Lab + Workshop" "$8.400" / "$10.500" / "save $2.100"; "Chronicle Nine Lab + Workshop + Open studio" "$8.600" / "$10.800" / "save $2.200" | Sama, verbatim dengan titik | Tidak |
| 10 | Homepage | Judul workshop | "The world cannot be understood…", "Creating small worlds…" (dengan "…") | Sama, dengan "…" persis seperti di laporan | Tidak — judul lengkap tidak terbaca |
| 11 | Homepage | Koin emas footer | Koin emas bertuliskan "LA CONFERENCIA DE DISEÑO" / "INTERNACIONAL DE URUGUAY" | Placeholder koin berlabel dengan teks yang sama | Tidak — gambar asli tidak tersedia |
| 12 | Mint your coin | Form | "Your name" / "It goes with your coin", "Choose image", "A small copy of your photo is used once to carve the portrait and is not kept. The coin gets a public link.", "MINT YOUR COIN", "MINT NO. ABIERTA" | Form statis (tidak diisi); potret koin = placeholder berlabel | Tidak |
| 13 | Semua | Kontradiksi tanggal | "07-12 SEPTEMBER" vs "07-12 September 2026" vs "07 - 12 SETIEMBRE" | Masing-masing dipakai verbatim di tempatnya | Tidak — kontradiksi dicatat dua arah |

## Yang tidak bisa direplika (dan kenapa)

- Nama lineup dan benefit kartu pack: tidak tertangkap di screenshot — tidak dikutip, tidak dikarang.
- Foto-foto bundar dan potret koin: diganti placeholder berlabel; foto asli tidak tersedia.
- Durasi drift foto bundar: asli "tidak tercatat" — build memakai animasi melayang stand-in 3s yang diungkap di sini, di §11 spesifikasi, dan di komentar CSS build; §8A tetap "tidak tercatat".
- Perubahan warna pita jadwal: dibangun statis dengan warna teramati; nilai terminal 0,45s ease-out tetap terminal-only dan tidak masuk §8A.
- Hover pill Lineup: dibangun sebagai hover state memakai nilai CSS terukur, tetapi §8A baris 2 tetap BELUM TERAMATI sesuai keputusan drafting — kontradiksi dicatat di §11 dan §12 spesifikasi.
- Judul lengkap "The world cannot be understood…" dan "Creating small worlds…" tidak terbaca; hanya bentuk dengan "…" seperti di laporan yang dikutip.
- Tidak ada banner cookie, pop-up, atau chat widget yang teramati di situs ini.
