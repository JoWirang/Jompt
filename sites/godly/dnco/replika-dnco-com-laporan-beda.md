# Laporan Beda — Tessa Mercer House (gabungan No. 1054)

Perbandingan antara situs asli (laporan inspeksi batch 171) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero video (§8A r1) | Halaman putih kosong lalu hero muncul; frame hero berbeda antar load (pola web hitam vs penari di jalan kota), konsisten dengan video yang bermain | Dibangun sebagai area video dengan label "Video placeholder — reel hero (autoplay, loop)" dan huruf raksasa "Tessa Mercer House"; tidak mengklaim video bermain + §11 | Tidak — §8A r1 BELUM (tanpa mid-transition) |
| 2 | Homepage | Titik di bawah nav (§8A r2) | Titik di bawah "Work" sudah ada sebelum dan sesudah hover; di halaman Place branding titik duduk di bawah "Place branding" — menandai halaman aktif | Dibangun sebagai titik penanda halaman aktif (di bawah "Work" di homepage, di bawah "Place branding" di view kedua), tanpa efek hover + §11 | Tidak — §8A r2 BELUM (bukan hover) |
| 3 | Homepage | Hover tile proyek (§8A r3) | Tidak ada perubahan hover pada tile yang tertangkap; sebagian besar tile tampil sebagai kotak abu-abu kosong | Tile dibangun tanpa efek hover + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Scroll tile proyek (§8A r4) | Tidak ada fade-in yang tertangkap; tile sebagian besar muncul sebagai kotak abu-abu kosong saat scroll | Tile dibangun sebagai state akhir/statis, tanpa animasi masuk + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | 28 tile video "Unable to play media" | Bertanda "Unable to play media", tampil sebagai kotak abu-abu pucat kosong di screenshot | Dibangun sebagai kotak abu-abu kosong dengan caption-nya, tanpa klaim video bermain; laporan tidak mengidentifikasi satu per satu tile mana yang video, jadi tidak ada penanda per-tile + §11 | Tidak — dibangun apa adanya |
| 6 | Homepage | Tile gambar lain | Banyak tile tampil sebagai kotak abu-abu kosong saat scroll | Dibangun sebagai kotak abu-abu kosong dengan label "[GAMBAR]" + caption + §11 | Tidak — dibangun apa adanya |
| 7 | Homepage | Header sticky | Header menutupi caption proyek di atas viewport saat scroll | Dibangun fixed di atas seperti aslinya + §11 | Tidak — sesuai aslinya |
| 8 | Homepage | Caption proyek | 77 caption tercatat di laporan (grid sekitar 90 proyek); beberapa nama muncul dua kali dengan caption berbeda | Semua 77 caption dibangun verbatim, termasuk duplikat ("National Galleries of Scotland", "Museum of the Home", "Edinburgh Park", "Television Centre", "Here East" tiga kali) + §11 | Tidak — verbatim |
| 9 | Homepage | Caption tanpa kategori | Beberapa caption tidak disertai kategori di laporan | Dibangun tanpa kategori, tanpa ditambahi + §11 | Tidak — tidak dikarang |
| 10 | Homepage | Teks di dalam gambar | "LONDON'S WILD EDGE", "BROADGATE CENTRAL", "PLYMOUTH" / "Britain's Ocean City" | Dibangun sebagai teks kecil di dalam tile terkait + §11 | Tidak |
| 11 | /place-branding | Halaman kedua Place branding | Hanya nav (titik di bawah "Place branding") + foto sailboat dengan "Royal Docks" di layarnya; headline di bawah fold, tidak terlihat | Dibangun sebagai view kedua: nav + placeholder foto sailboat dengan "Royal Docks"; headline tidak dikutip dan tidak dibangun + §11 | Tidak — headline tidak teramati |
| 12 | Homepage | Footer | "Tessa Mercer House" / "©2005–26" / "Terms & Conditions" / "Privacy Policy" / "Jobs" / alamat London + New York / "By Tessa Mercer House" / "Showhere®" / "Place Brand Diagnostic" / "Place Camp" / "Place Press" / "Tessa Mercer House 20/20 podcast" / "Connect" / "Instagram" / "Pinterest" / "LinkedIn" | Dibangun verbatim di footer + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero yang bermain — file video tidak tersedia; build menampilkan area video placeholder, bukan video yang bermain.
- Tile video "Unable to play media" — dibangun sebagai kotak abu-abu kosong; tile mana yang video tidak diidentifikasi satu per satu di laporan, jadi tidak ada penanda per-tile.
- Headline halaman kedua Place branding — di bawah fold, tidak terlihat; tidak dikutip dan tidak dibangun.
- Animasi apa pun — §8A 0/4, semua BELUM; build memakai state akhir/statis dan §8A tetap "tidak tercatat".
