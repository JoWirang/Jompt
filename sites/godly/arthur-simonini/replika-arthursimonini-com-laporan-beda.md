# Laporan Beda — Aurelia Lab Collective (gabungan No. 375)

Perbandingan antara situs asli (laporan inspeksi batch 35 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Judul | "Aurelia Lab Collective Compositeur / Directeur artistique" dan "Aurelia Lab Collective" raksasa (huruf terakhir keluar dari tepi kanan) | Sama, verbatim; judul raksasa dibiarkan meluap di tepi kanan | Tidak |
| 2 | Homepage | Nav sticky | "B.O. HABILLAGES DISQUES PUBS CONCERTS INFOS", tetap menempel di atas saat scroll; anchor ke section halaman yang sama | Sama, verbatim; nav sticky; klik melompat instan ke section (anchor) | Tidak |
| 3 | Homepage | Baris teks berulang | Lima baris teks berulang sangat besar (gaya marquee), TIDAK bergerak — dicek 5 detik, tangkapan layar sebelum dan sesudah identik | Sama, verbatim, sebagai teks berulang STATIS — bukan marquee berjalan | Tidak |
| 4 | Homepage | Load | Load 1: serif fallback kecil, lalu huruf display dimuat lebih besar; load 2: huruf display besar sejak awal | Huruf display tampil sejak awal, tanpa pertukaran font | Tidak — pertukaran font adalah pemuatan sekali jalan, bukan gerakan |
| 5 | Homepage | Scroll + overlap nav | Teks besar lewat di bawah nav sticky transparan dan menyatu dengan huruf nav (huruf nav abu-abu/bergaris tepi, lingkaran kecil di C/O/E) — efek tumpang tindih yang digerakkan scroll | Nav sticky transparan di atas teks yang di-scroll; tidak ada perubahan warna/animasi yang dibuat-buat | Tidak — efek overlap adalah tumpang tindih scroll, bukan animasi terukur waktu |
| 6 | Homepage | Hover nav | Hover B.O. dan INFOS 2×: tidak ada gerakan; INFOS berubah abu-abu muda — perubahan warna instan | Tidak ada efek hover di build (statis) | Tidak — perubahan warna instan tidak dihitung sebagai animasi |
| 7 | Homepage | Daftar track | 10 track + durasi ("PANDA (HIBOU OST) 0:38" s.d. "CAL ARTS (ONE ANOTHER OST) 0:51") | Sama, verbatim; track data-dead, tanpa audio | Tidak |
| 8 | Homepage | Grid poster Habillages | Grid poster besar; sebagian besar thumbnail blank/pending (11–12 tertunda, hanya 1–2 ter-decode); caption + entri tahun tercatat | Poster berupa kotak placeholder netral + caption yang tercatat; tidak ada gambar | Tidak — gambar asli tidak bisa dipakai di file mandiri |
| 9 | Homepage | Daftar tahun | "2025" s.d. "2007" (tanpa "2013") | Sama, verbatim | Tidak |
| 10 | Homepage | Disques | 16 entri ("2025 FOCAL" s.d. "2005 GLOBE") | Sama, verbatim | Tidak |
| 11 | Homepage | Concerts | Daftar konser 2023–2008 lengkap verbatim, termasuk "04/03Léonie Pernet" (tanpa spasi), "31/01 Bibi Tanga & the Selenites:: Festival Tropical LAB" (titik dua ganda), "20/06Léonie Pernet" (tanpa spasi) | Sama, verbatim, per tahun 2023–2008 | Tidak |
| 12 | INFOS | Akordeon | "BIOGRAPHIE +", "CONTACT +", "RÉSEAUX SOCIAUX +", "CRÉDITS +"; akordeon tertutup, tidak dibuka; lompatan anchor instan saat INFOS diklik | Sama, verbatim; akordeon dibangun TERTUTUP; klik INFOS melompat instan ke bagian INFOS | Tidak |
| 13 | Semua | Cookie banner | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar poster grid asli: sebagian besar blank/pending di browser observasi — build memakai kotak placeholder netral + caption yang tercatat, tanpa gambar.
- Isi akordeon INFOS tidak teramati karena akordeon tidak dibuka — akordeon dibangun tertutup, isinya tidak dikarang.
- Tidak ada konten bagian PUBS yang tertangkap di laporan — "PUBS" hanya muncul sebagai item nav, tidak dikarang.
- Daftar tahun mencakup "2007", tetapi laporan tidak mencatat entri konser di bawah tahun 2007 — tidak dikarang.
- Satu transisi global .3s dan NOL keyframes dari CSS hanya tercatat di section INSPEKSI TERMINAL pada prompt final — tidak ada yang jelas milik animasi §8A, sehingga semua durasi §8A tetap "tidak tercatat" dan build statis.
- Pertukaran font saat load dan efek overlap nav adalah pemuatan / tumpang tindih scroll, bukan animasi — tidak direplika sebagai gerakan.
