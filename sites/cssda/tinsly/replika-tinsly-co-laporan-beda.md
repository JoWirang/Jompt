# Laporan Beda — Papertrail Prime (gabungan No. 586)

Perbandingan antara situs asli (laporan inspeksi batch 78) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — layar abu pucat kosong lalu konten muncul (fade-in) | Layar abu pucat kosong, lalu konten muncul | Konten fade in saat load (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 2 | Homepage | Scroll — konten slide/fade in | Konten slide/fade in saat scroll naik-turun | Section muncul (fade + geser) saat masuk view (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 3 | Homepage | Hover "Start a project" | Bayangan lembut muncul (hover state, tanpa gerakan) | Tombol statis, tanpa bayangan hover | Tidak — §8A BELUM; hanya Terverifikasi yang diimplementasikan sebagai gerakan |
| 4 | Homepage | Hover "MENU" | Tidak ada perubahan | Tidak ada perubahan | Tidak |
| 5 | Homepage | Live — jam footer | Jam tick per detik ("7:24:53 PM" → "7:25:56 PM") | Jam JS nyata tick per detik, zona Vancouver Island / Pacific time | Tidak |
| 6 | Homepage | Cincin teks "SCROLL TO ENTER • Papertrail Prime TOWN •" | Terlihat sebagai cincin statis di stills; rotasi tidak terkonfirmasi | Cincin teks statis (tidak berputar) | Tidak — rotasi tidak terkonfirmasi dari stills; nilai CSS `ttSpin 22s` hanya tercatat di §11 / section terminal, bukan baris §8A |
| 7 | Homepage | Gambar game / gunung / logo | Gambar asli situs | Placeholder berlabel "[GAMBAR] ..." | Tidak — gambar asli adalah aset gambar |
| 8 | Homepage | Form kontak | Form statis (tidak diisi); placeholder "5K" / "1 month" | Form statis, label + placeholder verbatim | Tidak — form tidak diisi; "5K"/"1 month" placeholder, bukan harga |
| 9 | Homepage | Strip cookie | Strip kecil kanan bawah "We use cookies to improve your visit. Read our Cookie Policy." / "Okay" | Tidak dibangun | Tidak — teks hanya §12 |
| 10 | /casestudies | Second view | Statistik "$100M+" / "840+" / "100+" / "15", H1 "A closer look at the ideas, identities, and digital experiences built to find their position, sharpen their story, and perform where it matters.", tombol "Let's talk", gambar gunung berkabut | Dibangun sebagai second view (klik "Case-studies"); statistik + H1 + tombol verbatim; gambar gunung placeholder berlabel | Tidak |
| 11 | Semua | Warna/font | Hijau gelap, lime, off-white; font situs asli | Warna deskriptif (nama warna), font generik sans-serif | Tidak — hex/font hanya di section INSPEKSI TERMINAL pada prompt final |

## Yang tidak bisa direplika (dan kenapa)

- Gambar asli (game Papertrail Prime Town, gunung berkabut, logo): aset gambar; build memakai placeholder berlabel.
- Strip cookie kanan bawah: teks hanya §12, tidak pernah dibangun.
- Durasi stand-in di build (BUKAN nilai terukur situs, diungkap di §11 spesifikasi): fade-in load 0,6 detik, slide/fade in saat scroll 0,6 detik. Durasi asli "tidak tercatat" di §8A; tidak ada nilai CSS yang dipetakan ke baris §8A mana pun (semua fade/slide Framer durasinya di JS bundle Framer Motion).
- Cincin teks melingkar: CSS mengukur `ttSpin 22s linear infinite`, tapi laporan browser mencatat rotasi tidak terkonfirmasi dari stills — konflik dicatat dua-duanya di §11 dan di section INSPEKSI TERMINAL; cincin di build tampil statis.
- Grain overlay `tgrain 1s steps(10) infinite` dan dot "Live world" `ttPulse 2.2s` / `ttBlink 1.4s` terukur di CSS tapi bukan baris §8A — hanya tercatat di section INSPEKSI TERMINAL, tidak dipakai di build.
- Tidak ada harga layanan; tidak ada video yang terlihat diputar.
