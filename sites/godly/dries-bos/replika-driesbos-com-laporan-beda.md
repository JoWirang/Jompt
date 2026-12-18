# Laporan Beda — Studio Vesper Nine Bos (gabungan No. 350)

Perbandingan antara situs asli (laporan inspeksi batch 30 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar | Latar sage / hijau-abu pucat | Latar abu-abu muda pucat (named colour, tanpa kode hex) | Tidak — warna kata-kata saja di spec; build memakai warna bernama terdekat |
| 2 | Homepage | Panel | Panel tengah berbingkai, tepi atas dan bawah miring (trapesium di atas dan di bawah persegi utama); area trapesium atas kosong di screenshot | Panel tengah berbingkai dengan strip trapesium atas dan bawah (clip-path); area trapesium atas kosong | Tidak |
| 3 | Homepage | Bar header panel | Kiri "Studio Vesper Nine Bos — Creative Developer"; kanan toggle tema setengah hitam melingkar, ikon fullscreen, ikon aksesibilitas | Sama; toggle digambar sebagai lingkaran setengah hitam, ikon fullscreen "⛶", ikon aksesibilitas "♿"; ketiganya tidak berfungsi (data-dead) | Tidak |
| 4 | Homepage | Tautan atas | "Work" dan "About (mixed animation test)" | Sama; "Work" tetap di tampilan homepage, "About (mixed animation test)" membuka tampilan About | Tidak |
| 5 | Homepage | Teks intro | "An experienced developer / designer crafting award winning interactions. And dependable sidekick for ambitious teams and exciting brands." diikuti panah kanan "→" | Sama, verbatim; "→" tidak berfungsi (data-dead, tujuannya tidak tercatat di laporan) | Tidak |
| 6 | Homepage | Load fade-in | Teks panel intro muncul dalam abu-abu pucat beropacity rendah lalu menjadi hitam penuh (tertangkap pada load kedua) | Teks intro dianimasikan opacity .001 → 1 dan translateY(5vh) → 0 selama 1s (blokEnter/blokFade dari CSS terminal) | Tidak |
| 7 | Homepage | Filter | "year", "selected work", "type of work", ikon kaca pembesar/search | Sama; filter tidak berfungsi (data-dead) | Tidak |
| 8 | Homepage | Tabel proyek | 16 baris verbatim (tahun, nama, jenis, ikon tautan eksternal, "→"); baris mobile 2022 namanya tidak terbaca di tampilan tool | 16 baris verbatim; sel nama baris mobile 2022 dibiarkan kosong, tidak dikarang | Tidak |
| 9 | Homepage | Hover baris proyek | Latar baris yang di-hover berubah putih; gambar preview mengambang berujung membulat muncul di dekat kursor (Minka Haus: foto udara gelap rumah di hutan; ilovethatphoto: screenshot situs berbingkai abu-abu) | Latar baris berubah putih saat hover; placeholder abu-abu berujung membulat dengan nama proyek sebagai label muncul di dekat kursor, masuk/keluar .33s (delay keluar 1s) | Tidak — foto asli tidak bisa dipakai di file mandiri |
| 10 | Homepage | Kursor | Kursor kotak hitam kecil dengan outline putih, bukan panah biasa | Kursor kustom: kotak hitam kecil dengan outline putih mengikuti mouse (cursor: none pada body) | Tidak |
| 11 | Homepage | Footer panel | Kiri "Work" dan "About"; tengah "Newsletter", "Email address", "Enter your email"; kanan "Scroll to top" dengan "↑"; juga "hello@studiovespernine.example", "Instagram", "LinkedIn" | Sama, verbatim; field "Enter your email" tidak diisi; "Scroll to top" menggulir ke atas | Tidak |
| 12 | About | Header | "Studio Vesper Nine Bos — Creative Developer", ikon amplop, "X" dengan label "Close and go home" | Sama; "X" / "Close and go home" kembali ke homepage | Tidak |
| 13 | About | Teks | Semua section verbatim: "About" (2 paragraf), "What I do", "Experience", "Education", "Skillset", "Awards & Recognitions", "Talks & Events", "Connect"; ejaan "photogaphy" [sic], "more.." (dua titik) | Sama, verbatim | Tidak |
| 14 | About | Scroll-reveal | Paragraf kedua ("Studio Vesper Nine' personal projects include…") tampil dalam huruf abu-abu pucat/memudar sampai di-scroll ke tampilan | Paragraf kedua mulai abu-abu pucat lalu memudar ke opacity penuh saat di-scroll ke tampilan (transisi netral di build; durasi tidak tercatat) | Tidak — durasi asli tidak tercatat, tidak disamakan dengan fade-in load 1s |
| 15 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Teks H1 lengkap ("Studio Vesper Nine Bos is a freelance creative developer and web designer crafting award-winning digital experiences") adalah page-data: area trapesium atas panel kosong di screenshot — hanya dicatat di §12 spec dan section INSPEKSI TERMINAL, tidak direplika di build.
- Foto preview hover asli: build memakai placeholder abu-abu berujung membulat dengan nama proyek sebagai label.
- Nama proyek baris mobile 2022 tidak terbaca di tampilan tool — sel nama dibiarkan kosong, tidak dikarang.
- Rotator kata intro (durasi awal 0ms, diatur JS) tidak teramati di browser — tidak direplika; hanya dicatat di §12 dan section INSPEKSI TERMINAL.
- Durasi reveal fade di About tidak tercatat — build memakai transisi netral; bukan nilai terukur.
