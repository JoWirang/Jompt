# Laporan Beda — Currents Media West (gabungan No. 442)

Perbandingan antara situs asli (laporan inspeksi batch 49 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Latar nyaris hitam; "1898-1971" kecil dengan garis tipis, lalu "Currents Media West" / "BLACK Currents Media West" dalam huruf kapital condensed kuning-hijau pucat yang sangat besar; "Scroll To Explore" + panah bawah di kiri bawah | Sama, verbatim; fade-in saat load (lihat baris 8) | Tidak |
| 2 | Homepage | Bar atas | "Currents Media West" kiri; "EXPLORE THE THEMES" / "FILM & FILMMAKER DATABASE" / "INTERACTIVES" / "EDUCATION" / "INFO" / "SEARCH" kanan; tanpa hamburger di desktop | Sama, verbatim | Tidak |
| 3 | Homepage | Intro | "THE FIRST DEFINITIVE LOOK AT BLACK FILMMAKING IN THE UNITED STATES." + "Explore the dynamic history of Black Currents Media West, and the artists who created it, through a digital archive of nearly 300 objects and original scholarship." | Sama, verbatim | Tidak |
| 4 | Homepage | Daftar tema | "FEATURED CONTENT" + 7 baris: "1 Introduction", "2 Early Currents Media West, 1896–1915", "3 Race Films", "4 Music and Film", "5 Stars & Icons", "6 Freedom Movements", "7 Agency"; beberapa baris [terpotong] di satu tampilan | Sama, verbatim, lengkap 7 baris (versi yang terlihat penuh di tampilan berikutnya) | Tidak |
| 5 | Homepage | Hover baris tema | Baris terisi solid kuning-hijau pucat (lainnya tetap outline/berongga) + film still berwarna kecil muncul di tengah daftar; tanpa gerakan terukur (§8A.3 BELUM) | Sama: hover mengisi baris solid + menampilkan placeholder "[GAMBAR] Film still" di tengah daftar, instan tanpa transisi | Tidak |
| 6 | Homepage | "Theme Index" | Label pucat kecil di atas daftar di area footer | Sama, verbatim | Tidak |
| 7 | Homepage | Footer | Dua paragraf intro verbatim; 5 kolom tautan; "Currents Media West" raksasa outline abu gelap; "© 2025 HALLORAN MUSEUM OF MOVING IMAGE" | Sama, verbatim | Tidak |
| 8 | Homepage | Load fade-in hero | Screenshot pertama hampir hitam, headline pucat fade-in; durasi tidak tercatat (§8A.1 TERVERIFIKASI tidak tercatat) | Fade-in opacity via JS saat load; durasi 1s di build adalah stand-in — §8A tetap "tidak tercatat" karena tidak ada durasi CSS yang terukur (terminal: tidak ada transition/animation di CSS) | Tidak — durasi asli tidak terukur |
| 9 | Homepage | Scroll sections | Bagian muncul saat memasuki viewport; tanpa jarak slide/blur yang tertangkap (§8A.2 BELUM) | Tidak ada scroll reveal di build; semua bagian tampil statis | Tidak |
| 10 | Homepage | Reload | Reload kembali ke posisi scroll sebelumnya di footer; tidak ada animasi intro baru (§8A.4 BELUM) | Perilaku reload browser, bukan fitur build; fade-in berjalan tiap load | Tidak |
| 11 | Homepage | Harga | Tidak ada harga; "BUY THE BOOK" hanya tautan tanpa harga | Tidak ada harga di build | Tidak |
| 12 | Introduction | Sub-nav + heading | "OVERVIEW" / "FEATURED ESSAY" / "RELATED FILMS" / "RELATED FILMMAKERS" / "MEDIA GALLERY" / "ESSAYS", "Introduction" kiri, "1" kanan; heading "Introduction" + "1" besar | Sama, verbatim, sebagai view kedua (dibuka dari baris tema "1 Introduction") | Tidak |
| 13 | Introduction | Area film | Area gelap besar (hitam di screenshot), caption miring hijau kecil "SOMETHING TENDER – THE EMBRACE (1898)" | Area gelap + placeholder "Video placeholder — Something Tender – The Embrace (1898)" + caption verbatim | Tidak — video tidak pernah diputar |
| 14 | Introduction | Kutipan + paragraf | Kutipan Josiah Bellweather verbatim ("History is not the past. It is the present. We carry our history with us. We are our history." — Josiah Bellweather, 1980 [1]) + paragraf "The first of Currents Media West's seven galleries, "Introduction," offers visitors a contemplative gloss on the exhibition's broader themes through a quartet of moments: a quote, a work of contemporary art, and two versions of the same short film." | Sama, verbatim | Tidak |
| 15 | Introduction | Bagian bawah | "FEATURED ESSAY" / "What Is Black Currents Media West?", "RELATED FILMS" / "Something Tender—The Embrace 1898", "RELATED FILMMAKERS" / "Gracie Bowman Actor" / "Silas Sutter Actor", "MEDIA GALLERY", "ESSAYS" | Sama, verbatim | Tidak |
| 16 | Introduction | Footer | Sama seperti homepage (footer halaman kedua tidak sepenuhnya di-screenshot) | Footer homepage dipakai ulang di view Introduction | Tidak |
| 17 | Semua | Cookie banner / login | Tidak ada banner cookie, tidak ada login | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi fade-in hero (§8A.1): terverifikasi terjadi, tetapi tidak tercatat — tidak ada satu pun durasi di CSS/HTML mentah terminal (tidak ada `transition`/`animation`/`@currentsmediawest`; animasi hidup di JS bundle). Build memakai transisi opacity 1s sebagai stand-in; §8A tetap "tidak tercatat". Jangan isi §8A.1 dengan 1s.
- Durasi hover row fill + film still (§8A.3) dan scroll reveal (§8A.2): tidak tercatat di CSS maupun observasi — build memakai reveal instan tanpa gerakan terukur.
- Baris tema 2–7 ("Early Currents Media West, 1896–1915" s.d. "Agency") adalah tautan, tetapi halaman tujuannya tidak dibuka saat observasi — di build baris-baris itu tidak bernavigasi; hanya baris "1 Introduction" yang membuka view Introduction.
- Tautan "MEET THE STARS", "Browse", "Connections" tercatat di §4 sebagai tautan di halaman kedua, tetapi posisi pastinya di halaman kedua tidak dirinci laporan — tidak dibangun; dicatat di §9 spesifikasi.
- Film "Something Tender—The Embrace 1898": area videonya hitam di screenshot dan tidak diputar — dibangun sebagai placeholder, bukan video.
- Tekstur/bintik latar gelap dan font asli situs (Keen Grotesk, Hallmark Display — terukur di terminal, ada di section INSPEKSI TERMINAL prompt) tidak dipakai di build: build memakai generic font-family saja, nol hex, nol nama font, tanpa audio, sesuai aturan build.
- Footer halaman Introduction tidak sepenuhnya di-screenshot — build memakai ulang footer homepage yang terdokumentasi penuh.
