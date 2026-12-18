# Laporan Beda — Folio System Digital (gabungan No. 396)

Perbandingan antara situs asli (laporan inspeksi batch 40 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Gambar logo di kiri (tidak pernah ter-render; pending, di Blog gagal dimuat), "Home" / "Blog" di kanan, garis merah tipis di bawah | Logo sebagai kotak placeholder bertuliskan "Folio System Digital"; "Home" / "Blog" data-dead; garis merah tipis | Tidak — logo asli tidak pernah terlihat |
| 2 | Homepage | Hero | "Hardware for human creativity" + subjudul Obscura; strip gambar tipis di bawah headline yang tumbuh saat scrolling | Sama, verbatim; strip placeholder tumbuh tingginya mengikuti posisi scroll | Tidak |
| 3 | Homepage | Bagian gambar kecil | "The AI age needs something different." + sebaran ilustrasi benda sehari-hari | Sama, verbatim; ilustrasi sebagai kotak placeholder netral | Tidak — gambar asli tidak bisa dipakai di file mandiri |
| 4 | Homepage | Foto anak + paragraf | "A window into their world", "Obscura is a camera for children, designed to capture their imagination in the moment they see it." | Sama, verbatim; foto sebagai kotak placeholder | Tidak |
| 5 | Homepage | Paragraf panjang | "What looks ordinary to us, a child sees as full of possibility. …", "Adults see what is there. Children see what could be. …", "Children imagine, and Obscura is listening." | Sama, verbatim | Tidak |
| 6 | Homepage | Langkah 1–4 | "And it works like this." + 4 langkah verbatim | Sama, verbatim | Tidak |
| 7 | Homepage | "The present comes first." | Paragraf verbatim tentang benda taktil | Sama, verbatim | Tidak |
| 8 | Homepage | Foto jalanan + "Play video" | "A window into their world" (pemakaian kedua), "Obscura begins in the real world, where a child's imagination already lives.", tombol "Play video" (tidak diklik) | Sama, verbatim; foto sebagai kotak placeholder; tombol "Play video" hanya tombol, tanpa video | Tidak — video tidak pernah diputar/diperiksa |
| 9 | Homepage | Galeri gambar | "And then, in the drawing, everything begins to move." + galeri kecil gambar | Sama, verbatim; galeri sebagai kotak placeholder | Tidak |
| 10 | Homepage | Menuju produk | "We're taking Obscura from prototype to product." + paragraf + "Watch: Ink", "Read: A first Obscura story", "See the Obscura drawings" | Sama, verbatim; tiga tautan data-dead | Tidak |
| 11 | Homepage | Founder | "Meet the founders" + 3 profil verbatim (Kaan Kayganacı, Emre Kayganacı, Emre Çolakoğlu) | Sama, verbatim; foto founder sebagai kotak placeholder | Tidak |
| 12 | Homepage | Newsletter | "Join our news—" [terpotong di layar] + tombol panah melingkar tanpa label | Sama, persis terpotong ("Join our news—"); tombol panah tanpa label | Tidak — kelanjutan teks tidak pernah terlihat |
| 13 | Homepage | Footer | "Folio System Digital", "hello@foliosystemdigital.example", "Home", "Blog" | Sama, verbatim | Tidak |
| 14 | Homepage | Scroll-linked | Teks menggelap kata per kata dari abu pucat ke hitam, strip tumbuh, section/founder fade-in; terikat posisi scroll, berbalik saat scroll ke atas; durasi tidak tercatat | Opasitas/tinggi strip diatur langsung dari posisi scroll via JavaScript (tanpa durasi waktu), berbalik saat scroll ke atas | Tidak — efek digerakkan scroll, bukan waktu |
| 15 | Homepage | Hover | Hover Home/Blog/Play video/panah newsletter 2×: tidak ada perubahan terlihat | Tidak ada efek hover di build | Tidak — tidak ada perubahan yang teramati |
| 16 | Homepage | Load | Gambar hero + founder pending lama, muncul setelah scroll; tanpa loader | Placeholder tampil sejak awal; tidak ada loader | Tidak — pemuatan lambat bukan animasi |
| 17 | Blog | Halaman kedua | "Stories from the studio", 1 artikel "Imagination, kept ahead of the machine", ringkasan verbatim, "July 2026" | Tidak dibangun sebagai halaman terpisah; dicatat di §10 spesifikasi | Tidak — build hanya homepage; tautan Blog data-dead |
| 18 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto dan ilustrasi asli (foto anak memegang kamera, foto jalanan saat senja, sebaran gambar benda, galeri gambar, foto founder, logo header): logo tidak pernah ter-render dan gambar-gambar lain pending lama di browser observasi — build memakai kotak placeholder netral, tanpa gambar.
- Video di balik tombol "Play video": tombol tidak diklik saat observasi — video tidak dibangun, hanya tombolnya.
- Kelanjutan teks newsletter "Join our news—": terpotong di layar — dibangun persis terpotong, tidak dilengkapi.
- Halaman Blog tidak dibangun sebagai halaman kedua yang terpisah (build satu file homepage); isinya dicatat di §10 spesifikasi.
- Reload mempertahankan posisi scroll di situs asli — perilaku reload browser, bukan sesuatu yang dibangun sebagai fitur.
- Nilai durasi terminal (hero reveal 850ms, `sc-media` 900ms, `sc-media-img` 1200ms, `sc-rise` 700ms, `fm-rise` 450/550ms, easing cubic-bezier(.22,1,.36,1)) adalah animasi masuk satu arah (forwards, dipicu saat masuk viewport), sedangkan gerakan yang teramati terikat posisi scroll dan reversibel — nilai-nilai itu TIDAK dimasukkan ke §8A dan TIDAK dipakai sebagai durasi di build; semua durasi §8A tetap "tidak tercatat".
- Varian H1 "A camera / for their story" dari HTML statis (curl) dicatat di §12 spesifikasi saja; headline build memakai "Hardware for human creativity" sesuai laporan observasi yang otoritatif.
