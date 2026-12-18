# Laporan Beda — Cinder Press House

- **URL:** https://cinderpresshouse.example
- **JENIS SITUS:** Studio produksi kreatif / portofolio (homepage satu viewport tetap tanpa scroll + halaman Works)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-19-cssda + replika-cipher-tv-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Preloader | Layar hitam, tanda "c" pixel bertitik putih kecil di tengah, persentase menghitung naik — load pertama 0% → 62% → 85% → 100%; load kedua 69% → 100% | Preloader hitam dengan tanda "c·" dan persentase yang menghitung naik 0 → 100 dengan langkah 7 setiap 90 ms, lalu menghilang | Tidak ada — langkah persentase di build adalah placeholder (nilai langkah 0% → 62% → 85% → 100% tidak direplikasi; durasi tidak tercatat) | Low |
| 2 | Homepage | Header | Logo "Cinder Press House" huruf kecil dengan "e" terbalik bergaya (terbaca "ciphər"); tengah "WORKS"; kanan "TALENTS", "CONTACT", "ABOUT" — sans-serif kapital putih kecil di hitam; fixed; tidak ada ikon search/cart/akun/bahasa | Logo, "WORKS", "TALENTS", "CONTACT", "ABOUT" disalin; "TALENTS", "CONTACT", "ABOUT" diberi data-dead (tidak diklik saat observasi) | Tidak ada | — |
| 3 | Homepage | Hero — kolase | Sekitar 10 foto miring tersusun longgar spiral/konstelasi: potret street-style, sneakers, wanita bergaun sculptural transparan, botol parfum, model bertopi merah, orang berbaring di tanah, dan lain-lain, campuran warna dan hitam-putih | 10 blok placeholder berwarna dengan deskripsi foto; hanya 6 deskripsi berbeda — 4 di antaranya diulang untuk mengisi 10 slot ("potret street-style", "sneakers", "botol parfum", "model bertopi merah" masing-masing muncul 2×) | Low — slot ke-7 s/d ke-10 mengulang deskripsi slot 1, 2, 4, 5 karena subjek foto ke-7 s/d ke-10 tidak teridentifikasi satu per satu di laporan | Low |
| 4 | Homepage | Hero — ikon tengah | Ikon kecil di tengah (lingkaran dengan cincin orbit dan titik, kursor tangan) | Lingkaran dengan titik (pseudo-element) + huruf "o" di tengah; kursor tangan tidak direplikasi | Tidak ada — representasi skematik | Low |
| 5 | Homepage | Hero — teks bawah | Kiri bawah "FOR CULTURE AND IST COUNTER" (tertampil "IST" di screenshot; data halaman berbunyi "AND ITS COUNTER"); tengah bawah "CONSTELLATION"; kanan bawah link kecil "JOUR ↗" (tidak dibuka) | "FOR CULTURE AND IST COUNTER" disalin + catatan kecil di bawahnya: 'Catatan: data halaman berbunyi "AND ITS COUNTER" — kedua versi dicatat.'; "CONSTELLATION" dan "JOUR ↗" (data-dead) disalin | Tidak ada — catatan kecil di build adalah anotasi penjelasan, bukan bagian dari situs asli; kedua versi teks dicatat sesuai spek | — |
| 6 | Homepage | Scroll | Scroll roda mouse, PageDown, dan End tidak berpengaruh — homepage satu viewport tetap tanpa konten yang bisa di-scroll | Hero position fixed menutupi seluruh viewport; tidak ada konten di bawahnya | Tidak ada | — |
| 7 | Homepage | Footer | TIDAK ADA footer yang terlihat di viewport homepage (teks footer hanya ada di data halaman) | Tidak ada footer di view homepage; teks footer data halaman TIDAK ditampilkan sebagai footer homepage | Tidak ada — sesuai spek | — |
| 8 | Works | Heading | Heading serif tipis: "IT'S SUBTLE YET STRIKING, MEANING SHAPED IN QUIET, INTENTIONAL FORMS." | Heading disalin persis | Tidak ada | — |
| 9 | Works | Grid 12 karya | Grid staggered 12 karya ("001 The Circle" s/d "012 The Dazzling") dengan foto asli; gambar 004, 006, 008, 010, 012 hanya terlihat sebagian (010 hanya sudut gelap) | 12 kartu teks dengan nomor, nama, dan deskripsi foto; kartu 004, 006, 008, 010, 012 ditandai "gambar hanya terlihat sebagian — deskripsi foto BELUM TERAMATI" | Foto asli tidak bisa disalin mentah | Medium |
| 10 | Works | Animasi scroll | Gambar fade / slide masuk saat scroll | TIDAK direplikasi — tidak ada animasi fade/slide saat scroll untuk kartu karya di build (tidak ada IntersectionObserver) | Low — efek transien tidak direplikasi piksel-per-piksel | Low |
| 11 | Works | Footer | Gradien abu-abu gelap, serif putih besar "Cinder Press House © PROD" di atas "FOR CULTURE AND ITS COUNTER"; baris bawah "7 IMPASSE FRANCHEMONT" / "PARIS 11", "FOR CULTURE" / "AND ITS COUNTER", "WORK WITH US" / "hello@cinderpresshouse.example", "INSTAGRAM" / "LINKEDIN"; headline besar berubah dari blur ke tajam saat scroll | Semua teks disalin; headline besar diberi animasi blur → tajam (2 detik + jeda 0,5 detik) | Tidak ada — durasi animasi di build adalah placeholder (tidak tercatat) | Low |
| 12 | Semua halaman | Transisi WORKS | Klik "WORKS" memudarkan halaman ke hitam dengan tanda "c" bertitik kecil sebelum halaman Works muncul | Overlay hitam dengan tanda "c·" tampil ~700 ms lalu view Works muncul | Tidak ada — durasi fade di build adalah placeholder (tidak tercatat) | Low |
| 13 | Semua halaman | Warna & font | Latar hitam + teks putih (homepage); latar abu-abu muda + teks hitam (Works); serif tipis elegan untuk headline besar; sans-serif kapital kecil spasi lebar untuk nav/label | Nama warna CSS deskriptif + keluarga generik (serif/sans-serif) | Tidak ada — hex dan nama font tidak dipublikasikan | — |
| 14 | Semua halaman | Animasi kolase | Gambar kolase bergeser / berputar sangat pelan (posisi sedikit berbeda antar screenshot — rotasi / parallax pelan) | Animasi drift 60 detik bolak-balik (rotasi ±1 derajat + geser 8 px) | Tidak ada — durasi dan amplitudo di build adalah placeholder (tidak tercatat) | Low |

## Batasan yang jujur

- Foto (kolase hero ~10 foto, 12 karya Works) diganti blok placeholder berwarna deskriptif — foto berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Deskripsi foto slot kolase ke-7 s/d ke-10 di build mengulang deskripsi slot 1, 2, 4, 5 — subjek foto ke-7 s/d ke-10 tidak teridentifikasi satu per satu di laporan; jangan dianggap sebagai 10 subjek berbeda yang terverifikasi.
- Deskripsi foto karya Works 004, 006, 008, 010, dan 012 hanya terlihat sebagian (010 hanya sudut gelap; 012 hanya sebagian di atas footer) — build tidak mengarang deskripsinya dan menandainya BELUM TERAMATI.
- Teks footer alamat/kontak ("7 IMPASSE FRANCHEMONT" dst.) ada di data halaman tapi TIDAK terlihat di viewport homepage — build tidak menampilkannya sebagai footer homepage.
- Kontradiksi teks kiri bawah hero dicatat kedua versinya di build: "FOR CULTURE AND IST COUNTER" (seperti tampil di screenshot) dan "AND ITS COUNTER" (data halaman) — jangan pilih satu dan buang yang lain.
- Link "TALENTS", "CONTACT", "ABOUT", "JOUR ↗" tidak dibuka saat observasi — tujuannya BELUM TERAMATI; di build link-link itu data-dead.
- Durasi/easing semua animasi (loader, drift kolase, fade transisi, blur → tajam footer): tidak tercatat; durasi di build adalah placeholder.
- Animasi fade/slide masuk kartu karya Works saat scroll TIDAK direplikasi di build.
- Perilaku mobile / tablet: not verified.
