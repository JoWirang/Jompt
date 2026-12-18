# Laporan Beda — Forma Studio Craft (gabungan No. 425)

Perbandingan antara situs asli (laporan inspeksi batch 45 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Top bar | "Works" kiri; "Index / About" kanan | Sama, verbatim; "Index" data-dead, "About" mengarah ke tampilan About | Tidak |
| 2 | Homepage | Kolom foto | Satu kolom panjang berisi foto-foto proyek yang sangat besar, satu demi satu: potret hitam-putih, foto "Polaroid", foto billboard Linear, foto mobil, foto Tumblr, dan seterusnya (39 section gambar di `index.js`) | Kolom perwakilan berisi 7 placeholder foto netral (blok abu-abu) — jumlah placeholder bukan klaim jumlah proyek asli | Tidak — lihat "Yang tidak bisa direplika" |
| 3 | Homepage | Teks di dalam foto | Hanya yang terbaca: "Polaroid", "Catherine Losing 01 28", "Fix bugs. Ship code. Zero issues.", "Linear", "API auth error", "Tumblr", "We Are", "S E [terpotong]" | Sama, verbatim, sebagai teks di dalam placeholder foto yang sesuai; "S E" tampil dengan penanda [terpotong] | Tidak |
| 4 | Homepage | Judul proyek | BUKAN teks halaman (hanya di dalam foto, sebagian besar tidak terbaca) | TIDAK ada judul proyek yang dikarang | Tidak |
| 5 | Homepage | Baris intro | "Hello. I'm a UK based designer…" ada di teks halaman menurut laporan, tapi tidak terlihat di tangkapan layar atas | TIDAK dibangun di homepage — dibangun di tampilan About saja (lihat "Yang tidak bisa direplika") | Tidak |
| 6 | Homepage | Scroll reveal / lazy | Foto besar muncul/fade saat masuk viewport (lazy loading); durasi tidak tercatat | Fade memakai animasi 0,6 detik sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 7 | Homepage | Tombol scroll | Lingkaran hitam kanan bawah; panah berubah bawah→atas saat scroll (ganti ikon, tanpa gerakan terukur); durasi tidak tercatat | Sama — lingkaran hitam tetap di kanan bawah; panah bawah di atas halaman, panah atas setelah scroll (perubahan instan); klik menggulir ke bawah / kembali ke atas | Tidak |
| 8 | Homepage | Hover nav | "About": garis bawah muncul; "Index": tidak ada perubahan jelas | Sama — hover "About" bergaris bawah, "Index" tanpa perubahan | Tidak |
| 9 | Homepage | Footer | TIDAK ada teks footer yang terlihat | TIDAK dibangun | Tidak |
| 10 | Homepage | Cookie banner | Tidak ada banner cookie yang teramati | TIDAK dibangun | Tidak |
| 11 | Homepage | Screensaver | Elemen `.screensaver` melayang (20s + 16.5s, linear infinite) terukur di CSS, tapi tidak teramati dalam laporan | TIDAK dibangun | Tidak — lihat "Yang tidak bisa direplika" |
| 12 | About | Baris intro + daftar | "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies"; "Clients", "Studios", "Books", "Shows", "Featured", "Contact" + "hello@formastudiocraft.example", "Follow", "Products" — seluruh teks verbatim §6 | Sama, verbatim, dalam layout dua kolom (kolom kiri putih kosong yang sempit, kolom kanan lebar) | Tidak |
| 13 | About | Animasi | Tidak ada yang teramati selain panah tombol scroll yang sama | Sama — tombol scroll yang sama | Tidak |
| 14 | Index | Halaman Index | Tidak dibuka (hanya di-hover) | Tautan data-dead | Tidak — halaman tidak terverifikasi |

## Yang tidak bisa direplika (dan kenapa)

- Baris intro "Hello. I'm a UK based designer…" TIDAK ADA di kode homepage (`home.html`, `js/works.js`, `js/views/index.js`) — string itu ada di `js/views/about.js` (view halaman About). Build menempatkannya HANYA di tampilan About, bukan di homepage; laporan sendiri mencatat baris itu tidak terlihat di tangkapan layar atas homepage.
- Scroll reveal: transisi opacity generik 200/400/450/600ms ada di CSS situs, tapi tidak ada yang terikat spesifik ke foto proyek (tidak ada class reveal bernama). Build memakai animasi fade 0,6 detik sebagai stand-in simulasi; §8A #1 tetap "tidak tercatat". Lazy loading terkonfirmasi di JS render (`loading: "lazy"`).
- Tombol scroll: `.fab` memakai `transition: all 0.5s cubic-bezier(0.65,0.05,0.36,1)` = 500ms untuk muncul/hilang (`translateY(88px)`) — itu gerakan tombol, BUKAN durasi ganti ikon panah. Ganti ikon panah tidak punya durasi; §8A #2 tetap "tidak tercatat" dan perubahan panah di build instan.
- Screensaver melayang (`MoveLeftRight` 20000ms/siklus + `MoveUpDown` 16500ms/siklus, linear infinite) terukur penuh di CSS, tapi tidak teramati dalam laporan observasi — kemungkinan tidak terlihat/aktif saat observasi, atau hanya muncul saat idle. Tidak dibangun di build; hanya dicatat di section INSPEKSI TERMINAL dan §12.
- Foto asli tidak bisa dipakai di file mandiri — build memakai placeholder netral abu-abu; homepage asli me-render 39 section gambar, build menampilkan 7 placeholder perwakilan (bukan klaim jumlah proyek).
- Judul proyek homepage bukan teks halaman — tidak ada satu pun judul proyek yang dikarang; hanya teks di dalam foto yang terbaca yang dibangun.
- Tidak ada footer yang terlihat di homepage — tidak dibangun, tidak dikarang.
- Halaman Index tidak dibuka — tautannya data-dead di build.
- Tidak ada banner cookie di situs asli — tidak dibangun.
