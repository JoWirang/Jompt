# Spesifikasi — Solstice Works 61 Business iOS Browse & Discover (batch 276, #1380, Mobbin)

- Mobbin: https://solsticeworks61.example
- Judul halaman Mobbin: "Solstice Works 61 Business iOS Browse & Discover Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: gambar itu sendiri berbentuk ponsel, dengan sudut membulat di keempat sudut dan tidak ada bingkai hardware perangkat, tombol samping, atau bezel terpisah yang terlihat di luar sudut membulat gambar itu sendiri. Layar mengisi gambar dari tepi ke tepi. Bagian atas layar (status bar, tombol kembali, "Rewards", kolom pencarian, dan chip filter) hitam; kartu banner hero biru pucat/muda; area "Trending" bawah abu-abu sedang, dengan baris Trending berada di atas panel membulat abu-abu yang sedikit lebih muda. (Nilai hex persis tidak diukur; ini adalah warna sebagaimana tampilannya.)

## §2 Header & footer
- Status bar (atas layar ponsel, di atas latar hitam): waktu "9:41" di kiri, ditulis dengan titik dua (bukan titik). Di kanan: bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai horizontal (outline putih, terisi). Tidak ada persentase yang ditampilkan di samping baterai. TIDAK ada notch dan TIDAK ada Dynamic Island yang terlihat — status bar berada tepat di bawah sudut atas membulat tanpa pill/cutout hitam.
- Tidak ada tab bar / navigation bawah yang terlihat di mana pun di layar ponsel.
- Tidak ada home indicator. Tidak ada bar home-indicator horizontal yang terlihat di bawah layar ponsel; bawah gambar adalah baris Trending ketiga yang terpotong dan sudut bawah membulat.
- Tidak ada navigasi lain, menu, profil/avatar, notifikasi, atau ikon pengaturan yang terlihat di layar ponsel; satu-satunya ikon di atas adalah panah kembali, dan satu-satunya ikon di kolom pencarian adalah kaca pembesar.

## §3 Bagian layar
- Tombol kembali: tombol melingkar abu-abu gelap di kiri atas, di bawah status bar, berisi panah putih menunjuk ke kiri.
- Heading: "Rewards" — besar, tebal, putih, rata kiri.
- Kolom pencarian: bar pill membulat gelap di bawah heading, dengan ikon kaca pembesar di kiri dan teks placeholder "Search rewards" abu-abu muda.
- Baris chip filter (bisa di-scroll horizontal, kiri ke kanan): "All" — pill putih dengan teks hitam (chip terpilih); "Finance · 1" — pill abu-abu gelap, teks muda, dengan titik tengah antara kata dan angka; "Marketing · 6" — gaya yang sama; lalu chip keempat terpotong di tepi kanan layar yang berbunyi "Operation" (terpotong — lihat §12).
- Kartu carousel banner hero: kartu persegi panjang membulat besar, biru pucat dengan bentuk bergelombang putih/biru pucat lembut dan siluet ikan kecil di kiri. Ilustrasi paus biru gelap besar mendominasinya — perut putih, satu mata bulat kecil, ekor terangkat ke kanan. Teks putih tebal yang ditumpuk di kiri bawah kartu berbunyi, dalam dua baris: "Driftcloud by" / "Orvane". Di bawah itu, teks putih yang lebih kecil berbunyi: "Sign up for Driftcloud and receive U..." — terpotong dengan ellipsis (lihat §12). Secuil kartu carousel kedua yang pucat/beige terlihat di tepi kanan layar, isinya tidak terbaca.
- Heading bagian: "Trending" — putih/abu-abu muda, lebih kecil dari "Rewards", di atas latar abu-abu sedang.
- Baris Trending 1: ikon melingkar putih di kiri (logo Nimbus Workspace yang samar, tidak terbaca jelas pada ukuran ini), lalu "Nimbus Workspace" putih tebal, dengan "Discount · 25%" abu-abu yang lebih muda di bawahnya.
- Baris Trending 2: ikon melingkar putih di kiri (logo Nimbus Ads yang samar), lalu "Nimbus Ads Credits" putih tebal, dengan "Credit · SGD 600" abu-abu yang lebih muda di bawahnya.
- Baris Trending 3: hanya bagian paling atas baris yang terlihat di tepi bawah gambar ponsel (lihat §12).

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Rewards".
- "Search rewards".
- "All", "Finance · 1", "Marketing · 6", "Operation" (terpotong).
- "Driftcloud by" / "Orvane", "Sign up for Driftcloud and receive U..." (terpotong dengan ellipsis).
- "Trending".
- "Nimbus Workspace", "Discount · 25%".
- "Nimbus Ads Credits", "Credit · SGD 600".
- Baris Trending 3 (terpotong): "Driftcloud by Orvane" (hanya paruh atas yang terlihat).

## §5 Formulir
- Kolom pencarian dengan placeholder "Search rewards". Tidak ada formulir lain.

## §6 Harga
- "Credit · SGD 600" dan "Discount · 25%" — teks statistik, bukan durasi. Tidak ada harga lain yang terlihat; tidak ada tanggal, waktu (selain waktu status bar 9:41), atau persentase lain di layar.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Tombol kembali + H1 "Rewards" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kolom pencarian "Search rewards" + chip filter (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu banner hero paus "Driftcloud by / Orvane" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Heading "Trending" + baris "Nimbus Workspace" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris "Nimbus Ads Credits" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris Trending 3 yang terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi paus dan logo Trending dibangun sebagai panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- "Credit · SGD 600", "Discount · 25%" — teks statistik, bukan durasi.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Solstice Works 61 Business iOS Browse & Discover Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Browse & Discover", "Banner", "Carousel", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (485.434 byte) — CSS-nya milik Mobbin, bukan layar Solstice Works 61 Business, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Gambar ponsel berakhir di bawah di tengah baris Trending ketiga, dengan sudut bawah membulat ponsel terlihat, jadi baris ketiga terpotong oleh screenshot sumber itu sendiri. Hanya bagian atas ikon melingkar putihnya dan paruh atas kata "Driftcloud by Orvane" yang bisa dibedakan; baris subtitle-nya tidak terlihat sama sekali — dibangun persis terpotong.
- Chip filter yang berbunyi "Operation" terpotong di tepi kanan gambar ponsel itu sendiri (label penuhnya dan jumlah apa pun setelahnya tidak ditampilkan) — dibangun persis terpotong.
- Kartu banner/carousel kedua hanya secuil di tepi kanan gambar ponsel — dibangun sebagai panel kosong, isinya tidak terbaca.
- Subtitle banner "Sign up for Driftcloud and receive U..." terpotong dengan ellipsis di dalam gambar sumber — dibangun persis dengan ellipsis.
- Logo/wordmark kecil di dalam dua ikon melingkar putih Trending (Nimbus Workspace dan Nimbus Ads) samar dan teks internalnya tidak bisa dibaca; ikon dibangun sebagai lingkaran putih kosong.
- Membuka file CDN gambar ponsel secara langsung gagal dengan error browser "site can't be reached / name not resolved" untuk `solsticeworks61.example` — tidak memengaruhi halaman Mobbin itu sendiri.
