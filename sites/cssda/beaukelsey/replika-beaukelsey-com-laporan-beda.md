# Laporan Beda — Aurelia Lab Plus (gabungan No. 633)

Perbandingan antara situs asli (laporan inspeksi batch 87) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Animasi intro | Bentuk-bentuk (pink pucat + lingkaran biru, kotak kuning, segitiga hijau) menutupi heading; mula-mula hanya "Hi, I'm Be" lalu hanya "H" terbaca; setelah ≈5 detik "Hi, I'm Aurelia Lab Plus." terbaca penuh | Intro dengan bentuk-bentuk yang bergeser dan memudar selama ≈5 detik, lalu heading terbaca penuh; "Replay animation" mengulang intro | Tidak — §8A Terverifikasi; ≈5 detik adalah stand-in perkiraan pengamatan layar (§11), §8A tetap "tidak tercatat" |
| 2 | Homepage | Hover "View portfolio →" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 3 | Homepage | Hover "LinkedIn ↗" | Tidak ada perubahan terlihat; hanya kursor jadi pointer | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Carousel peer-feedback | Kartu 1–2 lengkap; kartu 3 tampil sebagian ("Aurelia Lab Plus is probably t" / "influential designer" / "hope to work with a" / "Karma."); kontrol "1/9" + previous/pause/next | Kartu 1–3 dibangun; kartu 3 tampil sebagian apa adanya; kontrol "1/9" + previous/pause/next; previous/next berpindah di antara 3 kartu yang tertangkap | Tidak — kartu 3 tampil sebagian sesuai aslinya (§11) |
| 5 | Homepage | Hero | Portrait bulat, "Hi, I'm Aurelia Lab Plus.", "Product design leader & builder in San Diego.", paragraf, field "Please enter the password", "View portfolio →", "LinkedIn ↗" | Dibangun apa adanya; portrait sebagai placeholder berlabel | Tidak |
| 6 | Homepage | Footer | Tidak ada footer terlihat | Tidak dibangun | Tidak — tidak terlihat (§12) |
| 7 | Halaman kedua | Klik "View portfolio →" (field kosong) | Tidak bernavigasi; pesan browser "Please fill out this field." di bawah field password; portfolio terproteksi password | View kedua menampilkan pesan "Please fill out this field." di bawah field password saat tombol diklik | Tidak — portfolio tidak dibuka (§12) |
| 8 | Homepage | Rotasi carousel otomatis | Rotasi otomatis tidak teramati | Tidak ada rotasi otomatis; hanya kontrol manual | Tidak — §8A BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Animasi intro (§8A baris 1, Terverifikasi): nilai "≈5 detik" adalah STAND-IN perkiraan pengamatan layar, bukan nilai terukur — inspeksi terminal situs ini DIBLOKIR (curl HTTP 000, empty reply), jadi tidak ada nilai terminal sama sekali. §8A tetap "tidak tercatat"; stand-in dinyatakan di §11 spec+prompt dan di sini.
- Hover "View portfolio →" dan "LinkedIn ↗" (§8A baris 3–4, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Carousel (§8A baris 2, BELUM, "tidak tercatat"): rotasi otomatis tidak teramati — build tanpa rotasi otomatis.
- Kartu carousel 3 tampil sebagian di tepi kanan — tampilkan apa adanya, JANGAN dilengkapi; kartu 4–9 tidak terlihat di screenshot — tidak dibangun.
- Isi portfolio terproteksi password — tidak dibuka, tidak dibangun; hanya pesan "Please fill out this field." yang dibangun sebagai view kedua.
- Footer tidak terlihat di screenshot — tidak dibangun.
- Portrait asli tidak bisa dipakai — build memakai placeholder berlabel.
