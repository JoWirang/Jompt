# Laporan Beda — Vespera 190 (gabungan No. 457)

Perbandingan antara situs asli (laporan inspeksi batch 52 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Intro / preloader | Load pertama: layar penuh hijau gelap dengan arc putih melengkung di bawah dan hanya "ITALY" / "TOKYO" / "JAPAN" / "KOREA" sebagian terlihat di kaki layar; lalu homepage putih muncul (§8A.1 TERVERIFIKASI, durasi tidak tercatat) | Overlay hijau gelap penuh + arc putih di bawah, dihapus instan saat load selesai (tanpa transisi — durasi tidak tercatat) | Tidak |
| 2 | Homepage | Header | "Vespera 190" (logo), "BOOK" kanan atas, ikon pencarian | Sama, verbatim; "Vespera 190" sebagai teks, ikon pencarian sebagai karakter ⌕ | Tidak |
| 3 | Homepage | Judul | Wordmark serif tengah "Vespera 190", di bawahnya "da Massimo Bottura" serif miring | Sama, verbatim; serif + miring | Tidak |
| 4 | Homepage | Ticker | "Vespera 190 da Massimo Bottura: a series of Italian, contemporary restaurants, found in world cities with varied and different identities." — ujung kiri dan kanan terpotong di screenshot; teks bergeser ke kiri antar screenshot (§8A.2 TERVERIFIKASI, 25s linear infinite) | Sama, verbatim, berulang; animasi marquee 25s linear infinite; teks terpotong di tepi lewat overflow | Tidak |
| 5 | Homepage | Kartu lokasi | Tiga kartu foto sama besar: "Vespera 190" / "ITALY" / "Discover more"; "TOKYO" / "JAPAN" / "Discover more"; "SEOUL" / "KOREA" / "Discover more" (Vespera 190: interior restoran; Tokyo: hidangan; Seoul: ruang makan) | Sama, verbatim; foto sebagai placeholder; "Discover more" digarisbawahi; kartu Vespera 190 membuka view Vespera 190 | Tidak |
| 6 | Homepage | Hover kartu | Hover kartu Vespera 190 dan Tokyo 2×: tidak ada zoom, overlay, atau perubahan warna (§8A.3 BELUM) | Tidak ada efek hover pada kartu di build | Tidak |
| 7 | Homepage | Footer | Tidak ada footer yang terlihat; scroll dan End tidak menghasilkan konten lebih lanjut | Tidak ada footer di build | Tidak |
| 8 | Homepage | Harga | Tidak ada harga terlihat | Tidak ada harga di build | Tidak |
| 9 | Vespera 190 | Halaman kedua | https://vespera190.example ("Homepage ⏤ Vespera 190"); terlihat redup di balik dialog cookie, hanya teks yang dikutip: header "SHOP", "GIFT CARDS", "MENU", "RESERVATION", "ABOUT", "CHEF", "GIARDINO", "CONTACT", "//", ikon tas, "Close Modal"; hero "The Holiday Selection", "DISCOVER MORE" | View kedua berisi hanya teks yang dikutip itu; seksi bawah tidak dibangun karena tidak teramati | Tidak — hanya teks dikutip yang dibangun |
| 10 | Semua | Dialog cookie | Load kedua (reload): dialog "We Use Cookies" — "Continue without Accepting", "COOKIES SETTINGS", "ACCEPT ALL COOKIES", "Cookie Policy"; tidak ada yang diklik | TIDAK dibangun — hanya dicatat di §12 | Tidak — sesuai aturan |
| 11 | Semua | H1 | Tidak ada tag `<h1>` di HTML mentah; judul "Vespera 190" di-render JS / kemungkinan SVG | Judul dibangun sebagai teks "Vespera 190" (bukan dari H1) | Tidak |
| 12 | Semua | Scrollbar horizontal | Scrollbar horizontal terlihat di bawah halaman Vespera 190 | Tidak direplika (artefak browser, bukan konten) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi intro/preloader: terverifikasi gerakannya (reveal ke homepage putih) tetapi tidak tercatat sebagai nilai per elemen di CSS (transisi generik `.3s–1s cubic-bezier(.215,.61,.355,1)` ada tapi tidak terpetakan); overlay di build dihapus instan saat load, tanpa transisi.
- Durasi card hover: tidak ada efek yang teramati; tidak ada durasi yang diisi.
- Dialog cookie "We Use Cookies": hanya di §12 — TIDAK PERNAH direplika di build meski terlihat di layar saat reload.
- Halaman Vespera 190 di bawah dialog: hanya teks yang dikutip di §9 yang dibangun; seksi bawah tidak teramati karena dialog tidak diklik.
- Foto kartu (interior Vespera 190, hidangan Tokyo, ruang makan Seoul) dan logo "Vespera 190": tidak ada aset gambar di build; diganti placeholder.
- Build memakai warna bernama CSS dan generic font-family saja: nol hex, nol nama font, tanpa audio. Satu-satunya durasi animasi di build adalah ticker 25s linear infinite (terukur di CSS + gerakan teramati di browser).
