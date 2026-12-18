# Laporan Beda — PulseGrid Lab Your PulseGrid Lab Partner (gabungan No. 637)

Perbandingan antara situs asli (laporan inspeksi batch 88, Env 1 + Env 2) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Experience | Page-load four-square loader | Layar putih polos dengan loader empat kotak kecil | Placeholder empat kotak statis di layar putih saat view pertama dibuka | Tidak — §8A BELUM |
| 2 | Experience | Pill awal "Experience with sound" | Pill tengah "Experience with sound" di atas navy gelap | Dibangun apa adanya; klik memulai loader experience | Tidak |
| 3 | Experience | Experience loader | Env 2: "Loading Experience 0%" → 93% → spinner → scene dalam ~40 detik (2× percobaan). Env 1: 90%→91%→97% selama ~1 menit, lalu gagal | Tahapan "Loading Experience 0%" → "93%" → spinner → scene dengan jeda 1 detik per tahap sebagai STAND-IN (dinyatakan §11); kegagalan Env 1 dicatat di §11 spec, tidak dibangun sebagai jalur gagal | Tidak — §8A BELUM; stand-in dinyatakan nilainya di §11 |
| 4 | Experience | Scene termuat | Navy gelap, rail ikon kiri (4 ikon, home highlight), header, pill tengah "HOW IT STARTED? SCROLL TO KNOW"; TIDAK ada mobil/gambar/heading lain | Dibangun apa adanya — hanya rail, header, dan pill; tidak ada mobil/gambar/heading lain | Tidak |
| 5 | Experience | Scroll majukan experience | Scroll 1×: pill hilang, tersisa outline lingkaran kecil di tengah; TIDAK ada teks baru | Pill hilang dengan transition opacity .5s; outline lingkaran muncul dengan animation .45s both tco-chrome-in (nilai terukur) | Tidak — §8A Terverifikasi, nilai terukur |
| 6 | Experience | Hover ikon rail | Label muncul: "How it started" (highlight) / "The series" / "Pillars" | Label muncul saat rail di-hover; "How it started" highlight | Tidak — §8A BELUM (hover reveal tanpa gerak) |
| 7 | Experience | Hover "Visit PulseGrid Lab website" | Tanpa perubahan terlihat (teks tetap putih, tanpa underline) | Tanpa perubahan saat hover; klik membuka view kedua /en/PulseGrid Lab | Tidak — §8A BELUM |
| 8 | Experience | Hover tombol musik | Tanpa perubahan terlihat (Env 1) | Dibangun statis, tanpa perubahan | Tidak |
| 9 | Experience | Header | "PulseGrid Lab", "Visit PulseGrid Lab website", huruf Arab "ع" dalam lingkaran, tombol musik | Dibangun apa adanya | Tidak |
| 10 | Halaman kedua | /en/PulseGrid Lab | Header ("PulseGrid Lab", "Find a Car", "Find us", "Offers", "Connect to Service", "Ownership Value", "Quick links", Arab, "Jeddah", "Login", hamburger) di atas foto tiga mobil di jalan Jeddah lama, plat "HAD 2301" / "HSX 2301" / "HCN 7601", panah carousel; TIDAK ada headline terbaca | Dibangun sebagai view kedua: header + placeholder foto tiga mobil dengan ketiga plat + panah carousel; tanpa headline; klik logo "PulseGrid Lab" kembali ke experience | Tidak |
| 11 | Halaman kedua | Loader halaman kedua | Awalnya halaman putih dengan spinner empat kotak, lalu foto tampil | View kedua tampil langsung (tanpa loader) | Tidak — loader §8A BELUM; tampilan akhir yang dibangun sama |
| 12 | Keduanya | Cookie strip | Strip bawah ~¼ tinggi layar, tidak menutupi tengah; teks cookie lengkap | Tidak dibangun — teks §12 saja | Tidak — banner cookie tidak pernah di build |
| 13 | Experience | Strip peringatan bawah | Hanya ekor kalimat terbaca: "Performance), then restart the browser." | Tidak dibangun — fragmen §12 saja, tidak dilengkapi | Tidak — §12 |

## Yang tidak bisa direplika (dan kenapa)

- Experience loader (§8A baris 1, BELUM, "tidak tercatat"): persentase digerakkan pemuatan aset, bukan durasi tetap; tidak ada nilai durasi total terukur. Build memakai jeda 1 detik per tahap sebagai stand-in, dinyatakan nilainya di §11 spec dan di sini; aslinya ~40 detik (Env 2).
- Page-load four-square loader (§8A baris 2, BELUM, "tidak tercatat"): loader empat kotak — build memakai placeholder empat kotak statis.
- Pill hilang saat scroll (§8A baris 3, Terverifikasi): nilai terukur transition opacity .5s + animation .45s both tco-chrome-in dipakai langsung — bukan stand-in.
- Hover rail (§8A baris 4, BELUM, "tidak tercatat"): hover reveal tanpa gerak — build hanya menampilkan label saat hover.
- Hover "Visit PulseGrid Lab website" (§8A baris 5, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Scene lebih dalam (The series, Pillars) tidak tercapai — tidak dibangun (§12).
- Kegagalan load Env 1 ("Couldn't finish loading. Please try again.") dicatat di §11 spec — build hanya membangun jalur berhasil (Env 2), karena itulah experience yang teramati penuh.
- Cookie strip dan fragmen strip peringatan — teks §12 saja, tidak dibangun.
- Tidak ada mobil, gambar, atau heading lain di scene experience — tidak dibangun.
- Tidak ada headline terbaca di halaman kedua — tidak dibangun.
