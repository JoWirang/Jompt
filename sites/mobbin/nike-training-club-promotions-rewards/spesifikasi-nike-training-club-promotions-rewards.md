# Spesifikasi — Halcyon Co 20 Training Club iOS Promotions & Rewards (batch 273, #1364, Mobbin)

- Mobbin: https://halcyonco20.example
- Judul halaman Mobbin: "Halcyon Co 20 Training Club iOS Promotions & Rewards Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot smartphone portrait tinggi dengan sudut membulat: latar layar di dalam ponsel abu-abu muda/sedang. Tidak ada notch dan tidak ada Dynamic Island — sudut atas hanya membulat.

## §2 Header & footer
- Status bar (atas layar, teks/ikon putih di atas latar abu-abu): kiri "9:41"; kanan bar sinyal seluler, ikon kipas Wi-Fi, dan ikon baterai (hampir penuh). Tidak ada nama operator yang ditampilkan.
- Header, di bawah status bar: chevron kembali "<" di kiri dan, di tengah, judul dalam huruf kapital hitam tebal: "YOUR Halcyon Co 20 MEMBER REWARDS".
- Tidak ada navigation / tab bar bawah, search bar, ikon pengaturan atau profil, dan tidak ada tombol call-to-action di kedua kartu yang bisa direproduksi (kartu Member Shop dan kartu pria berlari tidak punya tombol). Satu-satunya kontrol di layar yang terlihat adalah chevron kembali "<" di header.
- Home indicator: bar horizontal putih/abu-abu muda pendek dan tipis berada di bagian bawah kartu pria berlari, tepat di atas tepi bawah ponsel — home indicator iOS yang tumpang tindih dengan foto.

## §3 Bagian layar
- Tepat di bawah header, potongan horizontal tipis kartu sebelumnya mengintip (hanya sekitar 15 px tinggi di tampilan halaman): nuansa kulit/rambut pirang dan strip pucat. Tidak ada teks yang terbaca di dalamnya. Ini adalah tepi bawah kartu 01 dari carousel aplikasi; kartu terpotong oleh atas kartu Member Shop yang terlihat.
- Kartu 02 — "MEMBER SHOP" (kartu utama yang sepenuhnya terlihat), foto bersudut membulat yang mengisi sebagian besar lebar layar:
  - Seorang wanita difoto dari dagu/leher ke bawah (wajahnya terpotong di atas kartu), dengan rambut cokelat keriting terlihat di sisi, memakai jaket hooded ungu/magenta berkilau iridescent dengan garis diagonal merah muda dan "KEEP MOVING" di dada dalam warna kuning dengan outline merah muda (wording sebagian tertutup garis dan lipatan kain, tetapi "KEEP MOV" jelas dan frasa penuh terbaca pada zoom dekat), dan celana pendek ungu iridescent berkilau yang serasi dengan tali pinggang hitam, label "Halcyon Co 20" hitam-putih kecil di pinggang, dan saku ritsleting di kaki kanan. Tangan kirinya tergantung di sisi dan dia memakai gelang emas tipis di pergelangan kiri. Latarnya adalah dinding studio peach/tan hangat.
  - Teks putih di kiri bawah foto, berurutan: teks kecil "Member Access", lalu teks tebal besar pada dua baris: "MEMBER" / "SHOP".
  - Tidak ada tombol atau teks lain di kartu ini.
- Pagination, di tengah di bawah kartu Member Shop di atas latar abu-abu, dalam teks putih/abu-abu kecil: "02 / 03".
- Kartu 03 — kartu berikutnya di bawah, hanya sebagian terlihat: foto seorang pria berlari dengan latar langit biru pucat, terlihat dari samping dalam profil menghadap kiri — rambut gelap pendek, atasan atletik tanpa lengan hitam, jam di pergelangan kiri, lengan kirinya menekuk dan tangannya terbuka di kiri bawah kartu. Tidak ada teks yang terlihat di kartu ini. Kartu terpotong di tepi bawah bingkai ponsel; tubuh bawah pria tidak ditampilkan.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "YOUR Halcyon Co 20 MEMBER REWARDS".
- "KEEP MOVING" (di jaket, sebagian tertutup garis merah muda dan lipatan kain).
- "Member Access".
- H1: "MEMBER SHOP" (satu H1 — teks tebal besar di kartu; "MEMBER" / "SHOP" dua baris).
- "Halcyon Co 20" (label kecil di pinggang celana pendek).
- "02 / 03" (pagination).

## §5 Formulir
- Tidak ada kolom input, tombol, atau tautan.

## §6 Harga
- Tidak ada harga di tampilan yang bisa direproduksi.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "YOUR Halcyon Co 20 MEMBER REWARDS" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Potongan kartu 01 (statis, tidak ada teks terbaca) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu "MEMBER SHOP" (statis, foto) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Pagination "02 / 03" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Kartu pria berlari 03 (statis, foto, terpotong) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (foto wanita/jaket, foto pria berlari, dan potongan kartu dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga di tampilan yang bisa direproduksi.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 20 Training Club iOS Promotions & Rewards Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Promotions & Rewards", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (447.745 byte) — CSS-nya milik Mobbin, bukan layar Halcyon Co 20 Training Club, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Kartu ulang tahun (card 01) — OBSERVASI TUNGGAL YANG TIDAK TERVERIFIKASI, TIDAK DIBANGUN: kartu ulang tahun ("Your Birthday Treat", "CODE: TRAINING15") jelas terbaca di crop pertama ponsel yang diperbesar, tetapi browser tidak bisa mereproduksinya setelah itu. Setelah reload halaman, tunggu 30 detik, scroll di dalam gambar ponsel, membuka halaman di tab yang sepenuhnya baru, dan membuka file gambar langsung (WebP statis 720 × 1679 px yang atasnya adalah kartu Member Shop, "02 / 03"), setiap tampilan menunjukkan kartu Member Shop di atas dengan hanya potongan kartu sebelumnya di atasnya. Tidak bisa dikonfirmasi apakah kartu ulang tahun termasuk file sumber layar ini, merupakan state/pan sementara dari viewer Mobbin selama scroll pertama, atau berasal dari aset berbeda yang disajikan pada load pertama. Teksnya yang tercatat di laporan observasi (satu crop saja): "YOUR NEW PERK IS HERE", "Your Birthday Treat", "Enjoy 15% off, on us. It's your birthday, after all. Go ahead, treat yourself to a little something.", "Happy Birthday", "BIRTHDAY TREAT", "Your treat is ready.", tombol "SHOP NOW", "15% OFF", "CODE: TRAINING15", "CODE COPIED" — TIDAK DIBANGUN di replika, hanya dicatat di sini sebagai observasi tunggal yang tidak terverifikasi, menunggu keputusan Moy.
- Tidak ada harga, tidak ada kode diskon, dan tidak ada tombol "SHOP NOW" di tampilan yang bisa direproduksi.
- Tidak ada teks sama sekali di kartu pria berlari (kartu 03); fotonya terpotong di tengah gambar di bawah bingkai ponsel. Potongan ini ada di file sumber Mobbin itu sendiri: file berukuran 720 × 1679 px dan berakhir di tengah kartu. Hal yang sama berlaku untuk potongan kartu 01 di atas kartu Member Shop — hanya tepi bawahnya yang ada di file sumber, jadi kontennya tidak terbaca di file ini.
- Huruf "KEEP MOVING" di jaket sebagian tertutup garis merah muda dan lipatan kain, dan potongan kecil kartu 01 di atas kartu Member Shop tidak terbaca; keduanya dicatat sebagai tidak terbaca daripada ditebak.
- Bar hitam bertuliskan "Halcyon Co 20 Training Club" (dengan ikon aplikasi kecil) dan "curated by Mobbin" (logo Mobbin) muncul tetap di bawah saat file gambar dibuka langsung di tab sendiri; bar itu adalah overlay viewer/footer pada tampilan file langsung itu, bukan bagian layar ponsel, dan tidak muncul di halaman Mobbin — TIDAK dibangun.
