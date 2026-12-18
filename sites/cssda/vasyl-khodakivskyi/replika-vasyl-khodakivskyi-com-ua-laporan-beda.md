# Laporan Beda — Arjun Mehta Nine (gabungan No. 1153)

Perbandingan antara situs asli (laporan inspeksi batch 191) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Disc mengikuti pointer (§8A r1) | Disc berada di posisi berbeda-beda dalam satu load (di atas judul, "HELLO", "Arjun Mehta Nine", "explore"); menampilkan lukisan gelap di dalam dan membalik teks yang ditutupinya | Dibangun sebagai disc bundar gelap yang mengikuti pointer (lerp /5, tick 16 ms; transisi disc 0,4 detik, opacity 0,6 detik; 70 px, scale(2) saat hover; membesar ke 500 px saat scroll) + §11 | Tidak — §8A r1 Terverifikasi dengan nilai tersebut |
| 2 | Homepage | Loading dots (§8A r2) | Tiga kotak hitam kecil di tengah sebelum judul muncul (observasi); terminal: preloader berisi 4 elemen | TIDAK dibangun; hanya dicatat di §12 + §11 | Tidak — §8A r2 BELUM, durasi "tidak tercatat"; koreksi jumlah 4 elemen dicatat di §11/§12 |
| 3 | Homepage | Baris "HELLO" / "ART" (§8A r3) | Baris bergerak horizontal saat scroll; perubahan scroll-driven | Dibangun sebagai baris teks besar statis yang terpotong di tepi, tanpa animasi berwaktu + §11 | Tidak — §8A r3 BELUM, durasi "tidak tercatat" (durasi scene terminal dalam % scroll, bukan detik) |
| 4 | Homepage | Disc "explore" memutih saat hover (§8A r4) | Disc menjadi putih dengan kata "explore" di dalamnya setelah hover; perubahan state instan | Dibangun: disc menjadi putih dengan kata "explore" saat pointer di atas tombol "explore" + §11 | Tidak — §8A r4 BELUM; terminal: transisi 0,4 detik (kandidat, terminal-only, tidak masuk §8A) |
| 5 | Homepage | Hover tombol menu (§8A r5) | Tidak ada perubahan yang terlihat setelah hover dua kali | Dibangun sebagai tombol lingkaran putih berisi grid titik-titik, tanpa efek hover + §11 | Tidak — §8A r5 BELUM; terminal: transisi menu 0,6 detik (kandidat, terminal-only) |
| 6 | Gallery-room-1 | Ruangan muncul setelah klik (§8A r6) | Layar putih kosong, lalu ruangan muncul setelah sekitar 10 detik; loading state | TIDAK dibangun sebagai loading; ruangan dibangun dalam keadaan tampil penuh + §11 | Tidak — §8A r6 BELUM; terminal: preloader galeri delay 200 ms + fade 1000 ms (kandidat, terminal-only; selisih ke ~10 detik adalah waktu muat aset 3D) |
| 7 | Homepage | Layar judul | "Arjun Mehta Nine" / "world of painting" | Dibangun verbatim + §11 | Tidak |
| 8 | Homepage | Baris scrolling | "HELLO, MY N" (terpotong di tepi kanan); "E IS Arjun Mehta Nine AND I" (terpotong di kedua tepi); "A" / "R" / "T" (huruf tengah di dalam disc gelap); "I INVITE YOU TO" (huruf pertama sebagian terpotong di tepi kiri) | Dibangun verbatim dengan pemotongan tepi yang sama + §11 | Tidak |
| 9 | Homepage | Instruksi | "You can directly interact with the paintings." / "Use arrows to walk and turn." | Dibangun verbatim + §11 | Tidak |
| 10 | Homepage | "explore" | "explore" di dalam disc bundar di bawah homepage | Dibangun sebagai tombol bundar "explore" di bawah homepage + §11 | Tidak |
| 11 | Homepage | Kalimat intro panjang | Tidak terbaca di screenshot mana pun | TIDAK dikutip dan tidak dikarang + §11 | Tidak — tidak ada teks yang bisa dikutip |
| 12 | Gallery-room-1 | Ruangan galeri 3D | Ruangan putih dengan empat lukisan di dinding dan pintu ke ruangan kedua; tombol menu lingkaran putih di tengah atas; enam tombol panah abu-abu di tengah bawah; tidak ada teks yang terbaca | Dibangun sebagai view kedua (ruangan placeholder dengan empat lukisan, pintu, tombol menu, enam tombol panah abu-abu) + §11 | Tidak — arah tiap tombol panah tidak tercatat; dibangun sebagai enam tombol panah abu-abu |
| 13 | Homepage | Tombol menu | Lingkaran putih berisi grid titik-titik, setengah terpotong di tepi atas | Dibangun sebagai tombol lingkaran putih berisi grid titik-titik, setengah terpotong di tepi atas + §11 | Tidak — isi menu tidak tercatat, tombol data-dead |
| 14 | Homepage | Foto / lukisan | Lukisan seascape pucat, latar hitam seperti marmer, lukisan potret, empat lukisan di ruangan galeri | Dibangun sebagai placeholder kotak berlabel [GAMBAR] + §11 | Tidak — gambar asli tidak tersedia sebagai aset |

## Yang tidak bisa direplika (dan kenapa)

- Disc mouse-follow (r1, Terverifikasi): follow tick 16 ms (lerp /5); transisi disc 0,4 detik, opacity 0,6 detik; disc 70 px, scale(2) saat hover; ScrollMagic membesarkan disc ke 500 px (scroll-driven, durasi dalam % scroll) — semuanya dibangun sesuai nilai tersebut.
- Loading dots (r2, BELUM): preloader TIDAK dibangun; koreksi jumlah — 4 elemen, bukan 3 seperti dicatat observasi.
- Baris "HELLO"/"ART" (r3, BELUM): gerakan scroll-driven — dibangun statis tanpa animasi berwaktu; durasi scene terminal dalam % scroll, bukan detik, jadi tidak mengisi §8A.
- Disc "explore" (r4), menu (r5), ruangan galeri (r6): semua BELUM — nilai terminal (transisi 0,4 detik / 0,6 detik / fade galeri 1000 ms) adalah kandidat terminal-only dan TIDAK masuk §8A.
- Kalimat intro panjang: tidak terbaca — TIDAK dikutip dan tidak dikarang.
- Tampilan "lukisan gelap di dalam disc" tidak dapat dijelaskan dari CSS/JS yang diunduh terminal (tidak ada gambar atau blend mode di CSS disc) — disc dibangun sebagai lingkaran gelap, sesuai yang terlihat.
- Gambar/lukisan asli tidak tersedia sebagai aset — dibangun sebagai placeholder kotak berlabel [GAMBAR].
- Isi menu tidak tercatat (menu tidak dibuka) — tombol menu dibangun data-dead.
