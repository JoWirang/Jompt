# Laporan Beda — Elena Vance Works (gabungan No. 1103)

Perbandingan antara situs asli (laporan inspeksi batch 181) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Spinner loading (§8A r1) | Layar hitam dengan spinner bersegmen bertahan ~10 detik sebelum foto muncul (preloader) | Foto fullscreen langsung tampil settle, tanpa preloader/spinner + §11 | Tidak — §8A r1 BELUM (preloader) |
| 2 | Homepage | Foto hero tiap load (§8A r2) | Foto berbeda pada setiap load (kaktus vs gurun) | Foto pertama (kaktus di taman) sebagai state settle + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Pergantian foto saat scroll (§8A r3) | Instant swap dalam satu load (gurun, lalu kaktus, lalu buku); scroll-linked | Foto berganti (instant swap) saat scroll, tanpa transisi + §11 | Tidak — §8A r3 BELUM (scroll-linked) |
| 4 | Homepage | Hover "COMMERCIAL" (§8A r4) | Menu klien muncul dan foto berubah sekaligus, tanpa slide/fade | Menu muncul sekaligus saat hover, foto berganti instant + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover "ABOUT" (§8A r5) | Menu tertutup dan foto berubah; instant swap | Menu tertutup dan foto berganti instant + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Slideshow satu viewport | Scroll tidak membuka seksi baru; scroll mengganti foto fullscreen | Satu viewport; scroll mengganti foto, tanpa seksi baru + §11 | Tidak — perilaku asli |
| 7 | Homepage | Redirect http→https | https://elenavanceworks.example mengarah ke https://elenavanceworks.example | Build memakai domain tujuan redirect + §11 | Tidak — redirect situs sendiri |
| 8 | /?page_id=4 | Biografi kedaluwarsa | Buku pertama "comes out in Spring 2016" | Dikutip apa adanya, tanpa diperbarui + §11 | Tidak |
| 9 | Homepage | Daftar klien terpotong | Daftar menu hover terpotong di tepi bawah (berakhir di "Jimmy Choo") | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 10 | Homepage | Cookie | Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Preloader hitam ~10 detik dengan spinner (§8A r1, BELUM): TIDAK dibangun sebagai animasi; build langsung menampilkan foto fullscreen settle + §11. Terminal-only: loader adalah GIF animasi 60×60 tanpa durasi CSS; ~10 detik adalah waktu muat gambar.
- Foto hero berbeda tiap load (§8A r2, BELUM): perbedaan antar load — dibangun satu foto settle + §11. Terminal-only (KANDIDAT): autoplay slide_interval 3000 ms + fade 700 ms — nilai yang sama juga mekanisme r3, tidak dipin ke r2.
- Pergantian foto saat scroll (§8A r3, BELUM): instant swap, scroll-linked — dibangun pergantian foto instant tanpa transisi + §11. Terminal-only: fade 700 ms (0,7 detik), interval autoplay 3.000 ms — nilai terminal, tidak masuk §8A.
- Menu klien + pergantian foto saat hover (§8A r4–r5, BELUM): muncul sekaligus / instant swap — dibangun menu dan pergantian foto instant tanpa animasi + §11. Terminal-only: menu dibuka via display block/none, tanpa durasi.
- Biografi About kedaluwarsa ("comes out in Spring 2016") — dikutip apa adanya + §11.
- Redirect http→https adalah redirect situs sendiri, bukan substitusi + §11.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada cookie banner, strip, atau modal di situs ini.
