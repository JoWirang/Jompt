# Spesifikasi — Harbor Craft 10 iOS Guided Tour & Tutorial (batch 280, #1396, Mobbin)

- Mobbin: https://harborcraft10.example
- Judul halaman Mobbin: "Harbor Craft 10 iOS Guided Tour & Tutorial Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan pemilik proyek 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar layar ponsel putih. Kolom pencarian abu-abu sangat muda; kartu "Get started" putih dengan border abu-abu muda; tombol "Let’s go!" teal/hijau gelap dengan teks putih; tab "Investments" teal sebagai tab aktif; TIDAK ADA home indicator.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" hitam, dengan titik dua, tanpa nol di depan. Kanan: bar sinyal seluler, simbol Wi-Fi, dan ikon baterai hitam (outline hitam, terisi hitam, hampir penuh). Tidak ada panah lokasi. Tidak ada notch dan tidak ada Dynamic Island.
- Header aplikasi: H1 "Investments" di kiri; di kanan ikon gear/pengaturan, ikon bantuan "?" dengan titik teal kecil, dan avatar/placeholder melingkar abu-abu muda polos tanpa teks.
- Tab bar di paling bawah: "Home" / "Finances" / "Investments" (aktif, teal) / "Benefits" / "Cards".
- Home indicator: TIDAK ADA — gambar berakhir tepat di bawah label navigasi bawah dengan sudut bawah membulat.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Heading (H1): "Investments".
- Kolom pencarian: placeholder "Search by name, ticker, or ISIN" dengan ikon kaca pembesar.
- Seksi "Get started" (checklist): item 1 "Update personal information" (marker teal terisi dengan pusat putih) + sub-teks "This should only take 1 minute." + tombol teal "Let’s go!"; item 2 "Explore our ready-made funds" (marker outline abu-abu muda); item 3 "Celebrate your first investment" (marker outline abu-abu muda).
- Seksi "How would you like to start?": tile 1 "Search" / "4000+ assets" (ikon di lingkaran hijau-abu pucat); tile 2 "Create watchlist" / "Track your favorites" (ikon di lingkaran krem/beige pucat); tile 3 TERPOTONG di tepi kanan ponsel — hanya "Crea" / "Inves" yang terbaca, TIDAK dilengkapi.
- Seksi "Funds managed by experts": body "Pick one of three ready-made funds and let trusted experts manage your investments for you." (dua baris); kartu fund "Mindful" TERIRIS oleh tepi atas tab bar — hanya bagian atas kata yang terlihat, bagian bawah kata terpotong, tidak ada teks lebih lanjut dari kartu itu.
- Tab bar sebagaimana dideskripsikan di atas.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Investments".
- "Search by name, ticker, or ISIN".
- "Get started".
- "Update personal information" / "This should only take 1 minute." / "Let’s go!".
- "Explore our ready-made funds" / "Celebrate your first investment".
- "How would you like to start?".
- "Search" / "4000+ assets" / "Create watchlist" / "Track your favorites" / "Crea" / "Inves" (tile ketiga terpotong).
- "Funds managed by experts" / "Pick one of three ready-made funds and let trusted experts manage your investments for you." / "Mindful" (teriris).
- Tab bar: "Home" / "Finances" / "Investments" / "Benefits" / "Cards".

## §5 Formulir
- Kolom pencarian dengan placeholder "Search by name, ticker, or ISIN" (bukan form submit; tidak ada tombol kirim).

## §6 Harga
- Tidak ada harga. Angka yang ada adalah teks konten/statistik ("1 minute", "4000+ assets"), bukan harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Investments" + ikon header (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kolom pencarian (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Seksi "Get started" + tombol "Let’s go!" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tile "How would you like to start?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Seksi "Funds managed by experts" + kartu "Mindful" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon gear/bantuan/avatar, ikon tile, dan grafis kartu fund dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 10 iOS Guided Tour & Tutorial Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Guided Tour & Tutorial".
- Terminal: halaman Mobbin terdownload (438.140 byte) — CSS-nya milik Mobbin, bukan layar Harbor Craft 10, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- TIDAK ADA overlay guided tour, panah coach-mark, cincin sorotan, titik langkah/progres, kontrol "Skip", atau kontrol tutup/dismiss di layar — layar ini adalah landing/onboarding checklist Investments, bukan overlay guided tour, meskipun tag Mobbin-nya "Guided Tour & Tutorial".
- Tile ketiga "How would you like to start?" terpotong di tepi kanan gambar ponsel — hanya "Crea" / "Inves" terbaca; dibangun persis sebagaimana ditampilkan, TIDAK dilengkapi.
- Kartu fund "Mindful" teriris oleh tepi atas tab bar — bagian bawah kata terpotong; dibangun teriris, tidak ada teks lebih lanjut yang dikarang.
- Carousel halaman Mobbin hanya berisi 15 kartu (bukan 18 sebagaimana penugasan sebut) — 15 elemen `<article>`, tombol scroll bernomor 1/15 sampai 15/15, Fundwise kartu terakhir; perbedaan dicatat, tidak dikarang tiga kartu tambahan.
- Pembukaan langsung file gambar sumber GAGAL (DNS images.harborcraft10.example) — verifikasi hanya dari halaman Mobbin; URL gambar yang dilaporkan berubah antar observasi (dua URL dikutip di laporan, tidak ada yang ditegaskan sebagai terverifikasi).
- Pill "See similar" milik Mobbin menutupi tengah navigasi bawah di viewport awal (label "Investments" tersembunyi, "Finances" menjadi "Finan…", "Benefits" menjadi "…efits") — efek viewport, bukan bagian layar; setelah scroll, navigasi bawah sepenuhnya terbaca.
- Kursor panah hitam di atas tab "Investments" di beberapa crop diperbesar adalah pointer browser, bukan bagian layar Harbor Craft 10.
