# Laporan Beda — Kai Camille Laurent Lab (gabungan No. 888, DPS #688)

Perbandingan antara situs asli (laporan inspeksi batch 138) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Film fullscreen | Gambar film fullscreen proyek aktif; frame berubah antar screenshot tanpa scroll/klik (close-up profil → gym → lengan terangkat); video berputar, durasi tidak tercatat | Placeholder video berlabel per proyek aktif; frame berlabel berganti sesuai proyek aktif saat hover/klik judul, tanpa interval auto-advance dan tanpa klaim durasi | Tidak — durasi loop tidak terukur, tidak dikarang |
| 2 | Homepage | Daftar proyek | Daftar kiri, aktif putih tebal, sisanya abu; 11 proyek ber-loop saat scroll, tanpa footer | 8 judul teramati dibangun sekali, tanpa footer | Tidak — 3 judul lain tidak teramati, tidak dikarang; loop tidak diduplikasi |
| 3 | Homepage | Hover proyek | Hover judul → putih tebal + gambar berganti instan (Jorja Smith → close-up; Tom Odell → band di studio biru pucat) | Sama, instant swap tanpa transisi | Tidak |
| 4 | Homepage | Filter | "Selected" putih tebal, "Branded", "Music", "Special", "Beauty" tengah bawah; hover "Music" label mencerah ke putih | Sama sebagai label; hover "Music" mencerah | Tidak — perilaku filter tidak teramati lebih jauh |
| 5 | Homepage | Kredit | Kanan bawah, berubah per proyek (7 kredit teramati) | Sama, kredit berganti mengikuti proyek aktif | Tidak |
| 6 | Homepage | Header | "KAI Camille Laurent Lab" kiri, "Information" kanan; hover "Information" tanpa perubahan | Sama; "Information" bukan tautan | Tidak |
| 7 | Homepage | Loading | Layar "Loading" di load pertama (dan saat kembali dari halaman proyek) | Tidak dibangun | Tidak — loader dikecualikan |
| 8 | Kedua | Tom Odell | Player hitam: "Info" kiri atas, "Pause", "Unmute", "Fullscreen" tengah atas, "Close" kanan atas, "0:00" tengah bawah; frame band di studio biru pucat; waktu tetap "0:00" | View atas, player statis dengan kontrol dan "0:00"; "Close" kembali ke homepage | Tidak |
| 9 | Semua | Animasi | 1 Terverifikasi / 5 — r1 film Terverifikasi tanpa durasi; r2, r3, r4, r5 BELUM | Film tanpa interval; hover instan; scroll tidak memutar otomatis; loading tidak dibangun; player statis "0:00" | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Film/video proyek: diganti placeholder video berlabel; video asli (Vimeo) tidak tersedia dan durasinya tidak terukur (ffprobe diblokir 403 / timeout, tidak diulang).
- 3 judul proyek dari total 11: tidak dibangun — tidak teramati di screenshot, tidak dikarang; daftar dibangun sekali, tidak diduplikasi sebagai loop.
- Hover ganti proyek: konflik kode vs observasi — kode memakai fade .4s/.35s, observasi mencatat instan; build mengikuti observasi (instant swap) dan nilai kode TIDAK dipakai di §8A maupun build.
- Nilai terminal r1 (tirai film 1s, crossfade .4s) dan r4 ("Loading" 0,4 detik): terminal-only, BUKAN fill — bukan durasi/interval loop film dan baris r4 adalah loader yang dikecualikan; tidak dipakai di build maupun §8A.
- Tidak ada stand-in durasi di situs ini.
