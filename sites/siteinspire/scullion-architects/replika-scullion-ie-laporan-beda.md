# Laporan Beda — Camille Laurent North (gabungan No. 880)

Perbandingan antara situs asli (laporan inspeksi batch 136) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Reel auto-advance | Slide berubah selama idle 12 detik tanpa input | Slideshow auto-advance ASLI: interval 2,5 detik, crossfade 0,8 detik, dijeda saat pointer masuk area carousel | Tidak — FILL terminal (§8A r1 Terverifikasi) |
| 2 | Homepage | Slide reel | 6 slide (markup); 3 teramati: burgundy, olive, Camille Laurent North | 3 slide teramati yang dibangun (burgundy, olive, Camille Laurent North) | Tidak — 3 slide lain tidak teramati, tidak dikarang; §11 |
| 3 | Homepage | Custom cursor disc | Disc pucat kecil di posisi pointer (3 screenshot, 3 posisi) | Disc 1em putih bulat, mix-blend difference, mengikuti pointer instan, fade masuk/keluar 0,2 detik; kursor bawaan dimatikan | Tidak — FILL terminal (§8A r2 Terverifikasi) |
| 4 | Homepage | Wordmark Camille Laurent North | Membesar hingga huruf terpotong di tepi (setelah hover foto kanan ronde 2; lagi di final reload) | Wordmark raksasa pada slide Camille Laurent North dalam ukuran yang muat, tanpa animasi pembesaran | Tidak — §8A r3 BELUM (hanya state statis, tanpa mid-transition) |
| 5 | Homepage | Hover MENU | Disc gelap muncul ronde 1, tidak terulang ronde 2 | Tanpa disc khusus pada hover MENU; disc kursor yang sama tetap mengikuti pointer | Tidak — §8A r4 BELUM |
| 6 | Homepage | Panel menu | Panel hitam terbuka (instant swap) | Panel hitam sebagai view; muncul instan saat MENU diklik, tanpa animasi geser | Tidak — §8A r5 BELUM; nilai terminal geser 0,5 detik BUKAN fill |
| 7 | Homepage | Konten di bawah reel | Tidak ada — scroll dan End tidak menampilkan apa pun lagi | Homepage hanya reel satu viewport | Tidak — §11 |
| 8 | Homepage | Reel di slide Camille Laurent North | Bertahan di slide yang sama ~2 menit selama observasi | Autoplay dijeda saat pointer masuk area carousel (sesuai terminal) | Tidak — §11 |
| 9 | Homepage | Teks intro | "Camille Laurent North is an architecture and interiors studio based in Dublin." / "Creative construction shaping memorable spaces." / "MENU" | Dibangun apa adanya di atas reel | Tidak |
| 10 | Menu | Isi panel | "Discuss Your Project" / "PROJECTS" / "NEWS" / "ABOUT" / "49/50 Berystede / Leeson Park / Ranelagh / D06 H7E8" / "353 01 557 5212" / "hello@camillelaurentnorth.example" / "Instagram" / "CLOSE" / "Breaking Ground in Dalkey" / "November 12, 2026" | Dibangun apa adanya | Tidak |
| 11 | Projects (halaman kedua) | Atas halaman | "Projects" / "Discuss Your Project" / "A selection of our latest projects. If you would like more detailed information or consultation for your project please reach out." | Dibangun apa adanya | Tidak |
| 12 | Projects (halaman kedua) | Kolase foto | Halaman hitam sampai di-scroll, lalu kolase foto muncul; label "Vavasour" di atas foto rumah batu; foto lain tanpa label | Kolase muncul instan setelah scroll; label "Vavasour" di atas foto rumah batu; foto lain tanpa label | Tidak — §11 |

## Yang tidak bisa direplika (dan kenapa)

- Pembesaran wordmark (§8A baris 3, BELUM): hanya state ukuran statis yang tertangkap, tanpa mid-transition — build menampilkan wordmark dalam ukuran yang muat tanpa animasi. Kandidat terminal lemah (clip-path layer, tanpa durasi) BUKAN fill.
- Disc hover MENU (§8A baris 4, BELUM): tidak konsisten antar ronde — build tidak menambahkan disc khusus. Kandidat terminal: disc yang sama (`.cursor-dot` + difference) tampak gelap di atas label putih; bukan elemen kedua.
- Panel menu (§8A baris 5, BELUM): instant swap teramati — build muncul instan. Nilai terminal geser 0,5 detik BUKAN fill.
- Slide reel 4–6: tidak teramati di browser — tidak dibangun, tidak dikarang (markup carousel menyebut 6 slide).
- Warna latar slide memakai nama warna umum saja (burgundy, olive, dimgray — aproksimasi); nilai hex terukur hanya ada di section INSPEKSI TERMINAL pada spek/prompt.
- Tidak ada stand-in berdurasi di build: kedua animasi yang dibangun memakai nilai FILL terminal (interval 2,5 detik, crossfade 0,8 detik, fade disc 0,2 detik).
