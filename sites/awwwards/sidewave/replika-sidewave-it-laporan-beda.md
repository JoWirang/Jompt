# Laporan Beda — Monochrome Press (gabungan No. 703)

Perbandingan antara situs asli (laporan inspeksi batch 101, PARTIAL) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Loading | Loading screen | Latar hitam, diamond putih bercahaya di tengah, "PREPARING THE CONTENT. GOOD THINGS TAKE A FEW MILLISECONDS.", garis progres tipis dekat bawah dengan segmen putih pendek di ujung kiri | Dibangun apa adanya sebagai overlay awal yang lalu membuka homepage | Tidak |
| 2 | Homepage | Layout atas | Latar putih; logo kecil pucat kiri atas tanpa teks terbaca; pill "MENU" abu-abu pucat kanan atas; badge merah vertikal "H." / "Pick of the Day" tepi kanan; label vertikal "PORTFOLIO" tepi kanan | Dibangun apa adanya; logo sebagai mark kecil pucat tanpa teks | Tidak |
| 3 | Homepage | Label kiri | "INTRO", "COMPANY", "SERVICES", "PORTFOLIO" — satu hitam, lainnya abu-abu; yang hitam berubah mengikuti section | Dibangun apa adanya; klik label menjadikannya hitam (aktif) | Tidak |
| 4 | Homepage | Tengah halaman (§8A r8) | Putih kosong di semua posisi scroll — tidak ada heading, paragraf, gambar, statistik, atau nama klien yang terbaca | Dibangun sebagai area putih kosong + §11 (konten tengah tidak pernah ter-render di browser) | Tidak — PARTIAL, §11 |
| 5 | Homepage | Kotak diamond bawah-tengah (§8A r6) | Kotak hitam kecil dengan outline diamond putih, fixed saat scroll | Dibangun apa adanya, fixed di tengah bawah | Tidak — §8A r6 BELUM |
| 6 | Homepage | Footer | Tombol "TALK TO AI" dan "REACH US" (gradasi hijau-turquoise pucat, teks hitam kapital); kotak mint pucat di bawah masing-masing dengan teks putih tidak terbaca; field "YOUR EMAIL", checkbox kosong, "privacy policy", tombol panah turquoise; "hello@monochromepress.example" di tengah paling bawah | Dibangun apa adanya; kotak mint dibangun kosong tanpa teks (teks asli tidak terbaca, tidak diisi karangan) | Tidak |
| 7 | Menu overlay | Overlay menu (§8A r3) | Latar hitam penuh; "Monochrome Press", "CLOSE", "ORIGIN", "ABOUT", "SERVICES", "USE CASES", "CONTACT", "COMPANY PROFILE", "KEEP IN TOUCH", "YOUR EMAIL", "I've read and I accept the privacy policy", "Monochrome Press SRL", "VIA DEI SALICI 7", "BORGO QUIETO - 00000 - (XX)", "hello@monochromepress.example", "P.IVA 00000000000"; tombol membulat ungu-magenta tanpa teks terbaca | Dibangun apa adanya; tombol ungu-magenta dibangun kosong tanpa teks | Tidak — §8A r3 BELUM |
| 8 | Menu overlay | Hover "MENU" (§8A r4) | Tidak ada perubahan yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 9 | Homepage | Hover "COMPANY" (§8A r5) | Teks dan latar membalik — teks putih di latar kotak hitam | Hover menampilkan inversi yang sama | Tidak — §8A r5 BELUM |
| 10 | #about | View kedua (§8A r7) | Anchor #about di halaman yang sama (lompat 12,993 px); label kiri "INTRO", "VISION", "ESSENCE", "PORTFOLIO"; "MENU", "H.", "Pick of the Day"; tengah putih kosong; heading dan body copy tidak terlihat | Dibangun sebagai view kedua di file yang sama; tengah putih kosong + §11 | Tidak — §8A r7 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Konten tengah homepage dan view #about (§8A baris 8, BELUM): TIDAK PERNAH ter-render di screenshot browser — Env 1 mentok loading screen (tab tidak terbaca ber menit-menit), Env 2 loading selesai tapi tengah tetap putih kosong di semua posisi scroll. Build menampilkan area putih kosong + §11; tidak ada copy/gambar/statistik yang dikarang untuk mengisinya.
- Teks strip cookie ("WE USE COOKIES TO IMPROVE YOUR EXPERIENCE AND COLLECT ANALYTICS DATA." / "ACCEPT ALL" / "REJECT ALL" / "MANAGE PREFERENCES" / "COOKIE POLICY") — TIDAK dibangun; banner/panel cookie tidak pernah direplika di build; teksnya di §12 spec.
- Teks putih di dua kotak mint pucat di bawah "TALK TO AI" / "REACH US" — terlalu pucat untuk dibaca di screenshot; dibangun sebagai kotak kosong, tidak diisi karangan.
- Teks tombol ungu-magenta di menu overlay — tidak terbaca; dibangun sebagai tombol kosong, tidak diisi karangan.
- Teks logo kiri atas — tidak terbaca; dibangun sebagai mark kecil pucat tanpa teks.
- Heading tengah dan body copy view #about — tidak terlihat di screenshot; tidak dibangun.
- Garis progres loading (§8A r1, BELUM): segmen putih dibangun statis di ujung kiri garis; durasi tetap "tidak tercatat" di §8A (nilai spin 2s terminal-only adalah spinner CSS lain, bukan garis progres).
- Hover "COMPANY" (§8A r5, BELUM): inversi warna dibangun sebagai hover CSS; durasi tetap "tidak tercatat" di §8A (nilai transition 1s terminal-only, tidak mengisi §8A).
- Loading screen di build hilang setelah jeda singkat lalu membuka homepage — jeda ini pilihan build (loading screen teramati selesai di tiap load), bukan durasi terukur; §8A r1/r2 tetap "tidak tercatat".
