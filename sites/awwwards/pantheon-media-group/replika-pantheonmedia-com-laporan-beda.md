# Laporan Beda — Signal Press (gabungan No. 1013)

Perbandingan antara situs asli (laporan inspeksi batch 163) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Background hero | Video/slideshow layar penuh; adegan berubah otomatis antar screenshot dalam satu load (pria berbaju bergaris, dua wanita berbaju putih di dapur, pria masuk arena kosong, close-up bulu hewan, pemain tenis berbaju ungu) | Placeholder adegan berlabel yang berganti tiap 7 detik (interval rotasi Terverifikasi §8A r1), pergantian langsung tanpa fade | Tidak — video asli tidak bisa di-embed |
| 2 | Homepage | Hover "[/] MENU" | Tidak ada perubahan terlihat pada tombol | Dibangun sebagai tombol pembuka overlay; tanpa perubahan hover | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "LOS ANGELES" | Tidak ada perubahan terlihat pada teks; background berubah bersamaan (video otomatis baris 1) | Dibangun sebagai teks tanpa perubahan hover; perubahan background berasal dari rotasi otomatis 7 detik | Tidak — §8A r3 BELUM |
| 4 | Homepage | Menu overlay | Overlay muncul di screenshot berikutnya setelah klik, tanpa slide atau fade tertangkap | Overlay dibangun dan muncul langsung saat diklik, tanpa animasi buka | Tidak — §8A r4 BELUM |
| 5 | Homepage | State load awal | Capture pertama layar abu-abu pucat dengan "Signal Press" terpotong di bawah; reload final kembali ke layar yang sama | Dibangun state hero dengan background tampil (bukan state load awal) | Tidak |
| 6 | About | Pernyataan + label + jaringan + orang | Teks verbatim di §7 spec (pernyataan pembuka, "[ABOUT]", "[OUR PARTNERS]", "[PMG NETWORK]", 9 label jaringan, nama + jabatan) | Dibangun sebagai view terpisah di file yang sama | Tidak |
| 7 | Homepage | Tautan menu lain | "COMPANIES" / "PROJECTS" / "NEWS" / "CONTACT" — tidak dibuka | Dibangun sebagai tautan data-dead di overlay | Tidak — tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Video background asli (§8A baris 1, Terverifikasi): 29 video Prismic tidak bisa di-embed — build memakai placeholder adegan berlabel dari adegan yang teramati, berganti tiap 7 detik sesuai interval rotasi terukur. Interval 7 detik adalah durasi tampil tiap video, BUKAN durasi fade antar video; transisi antar video tidak terukur, jadi build berganti adegan secara langsung.
- Menu overlay (§8A baris 4, BELUM): muncul tanpa slide/fade tertangkap — build menampilkan overlay langsung, tanpa animasi buka. Tidak ada durasi slide/fade yang terukur di CSS/JS yang diperiksa.
- Reveal teks hero 0,8 detik + intro GSAP 0,9–1,2 detik — terminal-only di section INSPEKSI TERMINAL, bukan fill §8A (tidak ada baris §8A untuk reveal/intro teks).
- Tidak ada stand-in durasi untuk situs ini — satu-satunya angka gerak di build (7 detik) adalah nilai Terverifikasi §8A r1, bukan stand-in.
