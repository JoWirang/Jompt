# Spesifikasi — Fathom Finance Prime iOS Fathom Finance Prime & Fathom Finance Prime (batch 276, #1376, Mobbin)

- Mobbin: https://fathomfinanceprime.example
- Judul halaman Mobbin: "Fathom Finance Prime iOS Fathom Finance Prime & Fathom Finance Prime Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: latar gradien vertikal biru royal terang di atas, memudar melalui biru tua ke navy sangat gelap / hampir hitam di bawah; area kartu bawah dan tab bar abu-abu-hitam translusen gelap. Sudut atas dan bawah sangat membulat. Status bar di atas, baris atas (avatar + kolom pencarian + dua tombol melingkar), saldo besar di tengah, pill "Accounts", area kosong, tiga titik paginasi, empat tombol aksi, kartu pertukaran, bar "Products for you >", tab bar bawah, lalu home indicator putih.

## §2 Header & footer
- Status bar (tepi atas, latar gradien biru): kiri "9:41" putih tebal (dengan titik dua, bukan titik); kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan outline baterai horizontal, semuanya putih. Tidak ada persentase yang ditampilkan. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Tidak ada heading "Fathom Finance Prime" terpisah di dalam ponsel; tidak ada tombol kembali, tombol tutup, atau judul top-bar lain selain kolom pencarian; tidak ada pemilih mata uang, gambar kartu, rincian saldo, chart/grafik, daftar transaksi di luar dua baris "SGD → USD", atau teks notifikasi; tidak ada tombol atau teks di bawah "Products for you >" — bar itu adalah baris konten terakhir dan tidak ada kartu produk yang ditampilkan di gambar sumber.
- Home indicator: ADA — pill horizontal putih tipis, di tengah di bawah tab bar, tepat di atas tepi bawah membulat screenshot.

## §3 Bagian layar
- Baris atas, di bawah status bar: di kiri, foto profil melingkar seseorang berambut gelap memakai atasan gelap, dengan titik merah kecil di tepi kanan atas avatar ("Status Dot"); di sampingnya, kolom pencarian berbentuk pill translusen muda dengan ikon kaca pembesar dan teks placeholder "Search" putih; di kanannya, dua tombol melingkar translusen: yang pertama dengan ikon bar-chart (tiga bar vertikal dengan tinggi menaik), yang kedua dengan ikon kartu/dompet (persegi panjang dengan garis horizontal).
- Tengah, putih: teks kecil "Personal · All accounts" (pemisah titik tengah), lalu, dalam huruf putih tebal yang sangat besar, "$19.98" — "$19" besar, dengan ".98" jelas lebih kecil dan sejajar dengan baseline. Tepat di bawah, tombol berbentuk pill translusen abu-abu-biru di tengah yang bertuliskan "Accounts".
- Di bawah itu ada area besar gradien biru gelap yang kosong, lalu tiga titik kecil di tengah secara horizontal (titik paginasi carousel); titik aktif tidak pasti — titik paling kanan tampak paling terang di crop 2×, tetapi tidak dinyatakan pasti, jadi tidak ada titik yang ditandai aktif di build.
- Di bawah titik, baris empat tombol melingkar abu-abu gelap dengan ikon putih dan label putih kecil di bawahnya, kiri ke kanan: "+" berlabel "Add money"; dua panah pertukaran yang berlawanan berlabel "Move"; ikon bank/gedung (kolom dengan atap segitiga) berlabel "Details"; tiga titik horizontal berlabel "More".
- Di bawah itu, kartu bersudut membulat gelap, hampir hitam, yang berisi dua baris pertukaran dan tautan footer:
  - Baris 1: di kiri, dua bendera melingkar yang tumpang tindih — bendera Singapura (merah di atas putih) di kiri atas di atas bendera Amerika Serikat (bintang dan garis) di kanan bawah — lalu putih tebal "SGD → USD" dengan abu-abu yang lebih kecil "Today, 23:27" di bawahnya. Rata kanan: putih "+US$1.49" dengan abu-abu "-$2" di bawahnya.
  - Baris 2: bendera Singapura / Amerika Serikat yang tumpang tindih yang sama, putih tebal "SGD → USD", abu-abu "Today, 23:27" di bawahnya. Rata kanan: putih "-$2" dengan abu-abu "+US$1.49" di bawahnya.
  - Tidak ada pemisah yang terlihat antara kedua baris. Di tengah di bawah kartu, teks putih "See all".
- Di bawah kartu, bar translusen gelap bertuliskan "Products for you >" dalam teks putih/abu-abu di kiri, dengan chevron menunjuk ke kanan. Tidak ada kartu produk yang ditampilkan di bawahnya.
- Tab bar bawah, bar translusen gelap dengan lima item, kiri ke kanan: ikon logo "R" berlabel "Home" (putih, tampak terpilih/aktif); ikon bar-chart berlabel "Invest"; panah kiri-kanan berlabel "Payments"; ikon Bitcoin "₿" berlabel "Crypto"; ikon grid empat titik berlabel "Lifestyle". Label adalah teks putih/abu-abu kecil di bawah setiap ikon.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Search" (placeholder kolom pencarian).
- "Personal · All accounts".
- H1: "$19.98" (".98" lebih kecil).
- "Accounts".
- "Add money", "Move", "Details", "More".
- "SGD → USD" (dua baris), "Today, 23:27" (dua baris), "+US$1.49" / "-$2" (baris 1), "-$2" / "+US$1.49" (baris 2).
- "See all".
- "Products for you >".
- "Home", "Invest", "Payments", "Crypto", "Lifestyle".

## §5 Formulir
- Kolom pencarian dengan placeholder "Search". Tidak ada formulir lain.

## §6 Harga
- Saldo "$19.98" (teks statistik, bukan durasi). Jumlah pertukaran "+US$1.49" dan "-$2" (teks statistik, bukan durasi).
- Literal "USD" ×2 di layar (label "SGD → USD" dua baris) — di build ditulis deskriptif "SGD → US dollar" sesuai aturan Jo 26 Nov 2026; lihat §12.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris atas: avatar + kolom pencarian "Search" + tombol chart/dompet (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Saldo H1 "$19.98" + "Personal · All accounts" + pill "Accounts" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tiga titik paginasi carousel (statis; titik aktif tidak pasti) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Empat tombol aksi "Add money" / "Move" / "Details" / "More" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kartu pertukaran "SGD → USD" + "See all" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Bar "Products for you >" + tab bar + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (avatar, bendera, dan ikon dibangun sebagai panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Saldo "$19.98"; jumlah pertukaran "+US$1.49" dan "-$2" — semuanya teks statistik, bukan durasi.
- Literal "USD" ×2 di layar ("SGD → USD" dua baris) — di build ditulis deskriptif "SGD → US dollar".

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Fathom Finance Prime iOS Fathom Finance Prime & Fathom Finance Prime Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Fathom Finance Prime & Fathom Finance Prime", "Home", "Tab Bar", "Top Navigation Bar", "Carousel", "Status Dot", "Logging In", "Resetting Password", "Scanning", "Searching & Finding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (446.382 byte) — CSS-nya milik Mobbin, bukan layar Fathom Finance Prime, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Literal "USD" di layar: label pertukaran menampilkan "SGD → USD" (dua baris) — di build ditulis deskriptif "SGD → US dollar" sesuai aturan Jo 26 Nov 2026. Simbol "$" pada jumlah ("$19.98", "+US$1.49", "-$2") dibangun apa adanya.
- Gradien di tampilan yang di-scroll tampak redup / abu-abu-biru, berbeda dari biru cerah di tampilan atas — penyebab tidak terverifikasi (overlay halaman vs fade scroll vs efek rendering); build memakai gradien biru cerah seperti tampilan atas utama.
- Titik paginasi carousel: titik aktif tidak pasti (kanan tampak paling terang di crop 2×, tidak dinyatakan pasti) — tidak ada titik yang ditandai aktif di build.
- Foto profil avatar: identitas orang tidak diketahui; dibangun sebagai panel CSS gelap, bukan foto asli. Detail bulan sabit/bintang bendera Singapura tidak terbaca jelas pada ukuran kecil; bendera dibangun sebagai panel warna CSS.
- Bar "Products for you >" adalah baris konten terakhir — tidak ada kartu produk yang ditampilkan di gambar sumber, jadi tidak ada kartu produk yang dibangun.
