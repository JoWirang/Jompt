# Laporan Beda — Go For It Yo (gabungan No. 943)

Perbandingan antara situs asli (laporan inspeksi batch 149) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero | Frame berubah (pria bertopi ke wanita ber-headphone), caption berubah ("how are you going" → "the interview" / "well that's a lovely story" → kembali lagi, loop) | Area video hitam dengan frame + caption berganti secara loop + §11 (tanpa file video eksternal; interval pergantian caption 4 detik adalah stand-in build) | Tidak — §8A r1 Terverifikasi (durasi video/loop tidak tercatat) |
| 2 | Homepage | Strip marquee merah | Teks mulai di tempat yang persis sama di screenshot berjarak 8 detik pada posisi scroll yang sama | Strip merah dibangun STATIS + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Strip diagonal bawah | Posisi berubah hanya mengikuti scroll | Strip diagonal hijau dibangun statis di bawah halaman | Tidak — §8A r3 BELUM (scroll-driven) |
| 4 | Homepage | Hover "Straight To Videos" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover "Play video" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A r5 BELUM |
| 6 | Homepage | Enam embed YouTube | Thumbnail statis saja, tidak ada yang diputar | Thumbnail statis + judul saja | Tidak — §8A r6 BELUM |
| 7 | Homepage | Section fade/slide-in | Tidak ada mid-transition tertangkap | Konten dibangun dalam keadaan akhir (opacity penuh) | Tidak — §8A r7 BELUM |
| 8 | Homepage | Headline karier | "VIDEO INTERVIEWS WITH DIFFERENT PROFESSIONALS TO HELP YOU DECIDE ON A CAREER", "FIND YOUR CAREER PATH", "WHAT'S COVERED IN THE VIDEOS?", "These are in-depth interviews with various" [terpotong] | Dibangun apa adanya; teks terpotong dibiarkan terpotong | Tidak |
| 9 | Homepage | Video Interviews | Paragraf sambutan lengkap, "You can also view this video on YouTube.", "Watch on YouTube", 6 judul video | Dibangun apa adanya | Tidak |
| 10 | Homepage | Footer | TIDAK ada footer — halaman berakhir di strip diagonal | Tidak ada footer di build + §11 | Tidak |
| 11 | — | Halaman kedua | TIDAK ada halaman kedua internal (hanya link YouTube, tidak dibuka) | Build hanya homepage, satu view + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A r1, Terverifikasi): video asli adalah embed YouTube — durasi video/loop tidak tercatat di terminal. Build memakai area video dengan frame + caption berganti secara loop; interval pergantian caption di build (4 detik) adalah stand-in build, bukan nilai terukur.
- Strip marquee merah (§8A r2, BELUM): posisi teks sama persis 8 detik apart — build statis + §11.
- "Home" tidak kembali ke atas (§11): tombol "Home" tidak dibuat di build; navigasi kembali ke atas tidak direplika.
- Teks terpotong — "These are in-depth interviews with various…", "RECTION? WHAT WORK SUITS ME BEST? WHAT CAREER? WHAT Currents Media Group? WHAT WORK S", "CAREER Currents Media Group - CAREER Currents Media Group - CAREER -" — ditampilkan terpotong, JANGAN dilengkapi (§12).
- Video interview YouTube — tidak diputar; dibangun sebagai thumbnail statis + judul saja (§12).
- Tidak ada footer di situs ini — halaman berakhir di strip diagonal.
- Tidak ada banner cookie/privacy di homepage situs ini.
