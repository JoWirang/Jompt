# Laporan Beda — Project Bramble Labs 95 (gabungan No. 540)

Perbandingan antara situs asli (laporan inspeksi batch 68) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Panel kontrol | Logo "THREE / SIXTY / EIGHT", VOLUME fader 10/5/0 (di dekat 8), SHUFFLE merah, NEXT kuning, PREV biru, POWER/STANDBY toggle merah posisi atas | Sama, verbatim; fader dan toggle dibangun statis; tombol tidak melakukan apa pun saat diklik | Tidak — klik NEXT/Power tidak menghasilkan apa pun selama sesi (§11) |
| 2 | Homepage | Cue panah/busur | Panah merah kecil lalu busur merah kecil di dekat saklar power, muncul/berubah antar screenshot (cue looping) | Panah dan busur bergantian tampil dengan siklus 1,6 detik (0,8 detik per wujud) — stand-in implementasi | Tidak — durasi asli "tidak tercatat", nilai stand-in diungkap di §11 |
| 3 | Homepage | Record | Vinyl hitam raksasa, label "2020 Inc. BEST WORKPLACES", tonearm dipegang tangan ilustrasi | Vinyl hitam statis (tidak berputar) dengan label merah; tonearm berupa placeholder berlabel [GAMBAR] | Tidak — tidak ada putaran vinyl yang terlihat di screenshot mana pun |
| 4 | Homepage | TSE TOP TRACKS | Tombol pill; diklik membuka tab baru ke playlist Spotify eksternal (isi tidak diamati) | Tombol statis yang tidak membuka apa pun | Tidak — playlist eksternal hanya didokumentasikan lewat URL di §9 |
| 5 | Homepage | Rail kiri | Album art kecil, "DaDa" / "Ian Post", "0:00 / 03:04" vertikal biru, tab "NOW / SPINNING"; tetap terlihat saat scroll | Sama, verbatim; rail fixed di kiri dan tetap terlihat saat scroll | Tidak |
| 6 | Homepage | Panel intro | "Yo! We're / ThreeSixtyEight. / Let's jam together.", segel rosette biru "BUSINESS REPORT'S 2020 BEST PLACES to WORK IN BATON ROUGE" | Sama, verbatim; segel berupa lingkaran biru | Tidak |
| 7 | Homepage | Maskot | "GIVE OUR MASCOT FRANK A NEW 'DO.", "Download a coloring sheet.", "DOWNLOAD NOW", stiker "RADICAL CONDOR", "tse", "Fam Lunch", "BOOK & BREW", "CHALLENGE COMMONALITY" | Sama, verbatim; maskot berupa placeholder [GAMBAR]; stiker statis tanpa efek tekan | Tidak — efek tekan stiker (.15s, scale 1.07) bukan baris §8A dan tidak dipetakan |
| 8 | Homepage | Speaker | Ilustrasi speaker besar: panel merah woofer besar, panel biru/kuning speaker kecil, sekrup "+" | Tiga panel berwarna dengan lingkaran woofer | Tidak — ilustrasi datar, bukan foto |
| 9 | Homepage | BE A GROUPIE | Strip hitam waveform putih + tile CULTURE (kuning), INSTAGRAM (biru), DRIBBBLE (pink) | Sama, verbatim (termasuk typo "DRIBBBLE"); strip waveform statis; tanpa audio | Tidak |
| 10 | Homepage | Klik NEXT | Diklik; track tetap "DaDa / Ian Post", waktu tetap "0:00 / 03:04", tidak ada audio | Tombol NEXT tidak melakukan apa pun | Tidak — sesuai pengamatan sesi |
| 11 | Homepage | Klik Power | Diklik sekali; saklar tetap di posisi sama, label tidak berputar, tidak ada audio | Toggle Power tidak melakukan apa pun | Tidak — sesuai pengamatan sesi |
| 12 | Homepage | Hover SHUFFLE | Dicoba 2×, ditolak karena target tertutup elemen lain; tidak ada efek yang diamati | Tanpa efek hover | Tidak — baris §8A nomor 4 berstatus BELUM TERAMATI |
| 13 | Semua | Animasi §8A | 1/5 Terverifikasi; semua durasi "tidak tercatat" | Hanya cue panah/busur yang dianimasikan (stand-in 1,6 detik); sisanya statis | Tidak |
| 14 | Semua | Nama track | Nama track di belakang player tidak terlihat di screenshot | Tidak dibangun | Tidak — tidak teramati (§12) |
| 15 | Semua | Audio | Tidak ada audio yang diputar selama sesi | Tanpa elemen audio | Tidak |
| 16 | Semua | Cookie / pop-up / chat | Tidak ada cookie modal, pop-up, atau chat widget yang teramati | Tidak ada di build | Tidak |
