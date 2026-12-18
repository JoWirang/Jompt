# Laporan Beda — Type & Grid Craft (gabungan No. 376)

Perbandingan antara situs asli (laporan inspeksi batch 36 + addendum Env 2 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load | Env 1: tidak pernah tembus layar "LOADING" (45+ detik, 2× load). Env 2: entry screen baru muncul setelah total ~40–45 detik + percobaan scroll (tidak dapat dipastikan apakah scroll yang memicunya atau load yang akhirnya selesai). Reload tidak mempertahankan state. | Build langsung menampilkan entry screen, tanpa layar "LOADING" dan tanpa penundaan | Tidak — load >40 detik adalah perilaku load, bukan konten; situs hidup, bukan mati |
| 2 | Entry screen | Tampilan | Layar hitam penuh; dua titik putih kecil bertumpuk vertikal di samping "Type & Grid Craft" (baris atas) dan "Type & Grid CraftÉES" (baris bawah); "EXPLORE" abu redup di bawah-kanan; baris cookie di paling bawah tengah | Sama, kecuali baris cookie TIDAK ditampilkan (hanya §12) | Tidak — baris cookie tidak pernah direplika di build |
| 3 | Entry screen | Klik EXPLORE | Entry → scene pegunungan emas; scene baru sudah hadir penuh, tanpa fade/gerakan teramati | Klik "EXPLORE" beralih instan ke scene, tanpa transisi/fade | Tidak |
| 4 | Scene | Pegunungan emas | Langit hazy golden-olive, matahari pucat terang rendah di tengah kejauhan, pegunungan hampir hitam kiri-kanan, lantai lembah pucat, jejak cahaya golden-white menyala diagonal ke kiri bawah | Sama, digambar sebagai bentuk CSS (tanpa gambar); matahari, pegunungan, lantai lembah, dan jejak cahaya diagonal | Tidak — gambar asli tidak bisa dipakai di file mandiri |
| 5 | Scene | Overlay | "menu" + bar vertikal kanan atas, "CLICK TO ILLUMINATE" samar di tengah, "↓ scroll" kiri bawah, "sound" + lingkaran kosong kanan bawah | Sama, verbatim; semuanya statis (data-dead) | Tidak — "menu" dan "CLICK TO ILLUMINATE" tidak diklik di observasi, interaksinya BELUM TERAMATI |
| 6 | Scene | Titik pointer | Titik putih kecil di tengah scene bergerak mengikuti pointer mouse (indikator pointer, bukan animasi) | Tidak dibangun — titik putih hanya tampil statis di entry screen | Tidak — indikator pointer bukan animasi; tidak dibangun sebagai animasi |
| 7 | Paragraf | Teks | "Collective intelligence is at the heart of its creative process. A collaboration of inventive and passionate emerging talents." (baris pertama terpotong di tepi atas pada beberapa tampilan; ada baris terpotong di atasnya, juga cut off) | Sama, verbatim; baris terpotong tidak dilengkapi | Tidak |
| 8 | Paragraf | Beam cahaya | Beam cahaya terang melintang diagonal; huruf berubah dari outline abu pucat ke putih solid mengikuti scroll; halus; tidak ada durasi tetap (JS scroll listener) | Sama — JS scroll listener tanpa durasi; huruf outline abu pucat → putih solid mengikuti posisi scroll; section dibuat tinggi agar scroll bergerak sangat lambat seperti aslinya | Tidak |
| 9 | Paragraf | Panjang scroll | Setelah scroll setara 20+ layar, tampilan masih pada paragraf yang sama; tidak ada section lain yang tercapai | Section paragraf dibuat sangat tinggi dengan paragraf sticky, sehingga scroll lama tetap pada paragraf yang sama | Tidak |
| 10 | Scene hero | Gerakan otomatis | Tidak ada gerakan otomatis terukur (screenshot 5 detik dan ~3 menit berselang, posisi sama) | Scene statis, tanpa gerakan otomatis | Tidak |
| 11 | Semua | Hover | Hover EXPLORE / menu / sound: tanpa perubahan terlihat | Tidak ada efek hover di build | Tidak |
| 12 | Semua | Rotasi slogan | 7 slogan ada di page data, tidak ada rotasi terlihat selama ~4 menit — hanya "CLICK TO ILLUMINATE" yang tampil | Slogan tidak ditampilkan di build (hanya §12) | Tidak — slogan hanya data halaman, tidak terlihat di layar |
| 13 | Semua | Footer | Footer tidak pernah tercapai (20+ layar scroll) — BELUM TERAMATI | Tidak ada footer di build | Tidak |
| 14 | Semua | Cookie | Baris "BY ENTERING THE SITE, YOU AGREE TO OUR USE OF COOKIES." di entry screen; tidak ada banner dengan tombol Accept/Allow | Tidak ada di build | Tidak — banner cookie tidak pernah direplika |

## Yang tidak bisa direplika (dan kenapa)

- Layar "LOADING" (>40 detik): perilaku load, bukan konten — build langsung menampilkan entry screen.
- Baris cookie dan ketujuh slogan: hanya teks page data / baris entry yang tidak boleh direplika — hanya §12.
- Footer: tidak pernah tercapai — BELUM TERAMATI, tidak dikarang.
- Interaksi "CLICK TO ILLUMINATE" dan tombol "menu": tidak diklik di observasi — BELUM TERAMATI, dibangun statis.
- Titik putih pengikut pointer: indikator pointer, bukan animasi — tidak dibangun sebagai animasi.
- Gambar scene asli (WebGL): tidak bisa dipakai di file mandiri — scene digambar sebagai bentuk CSS.
- Nilai CSS terminal (5 token durasi, tanpa keyframes) hanya tercatat di section INSPEKSI TERMINAL pada prompt final — tidak ada yang jelas milik animasi §8A, sehingga semua durasi §8A tetap "tidak tercatat".
- Kontradiksi antar environment dicatat apa adanya di spesifikasi §8/§12: Env 1 tidak pernah tembus "LOADING" vs Env 2 ter-render setelah >40 detik; titik loading tampak bergeser sedikit antar screenshot di Env 1 vs tampak tidak berubah 5 detik berselang di Env 2.
