# Spesifikasi — Bramble Labs 41 iOS Bramble Labs 41 (batch 264, #1319, Mobbin)

- Mobbin: https://bramblelabs41.example
- Judul halaman Mobbin: "Bramble Labs 41 iOS Bramble Labs 41 Screen". Breadcrumb: "Explore › Mobile › Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: layar hanya layar (tanpa bingkai hardware ponsel, tanpa bezel); gambar itu sendiri punya sudut membulat. Latar putih di seluruh bagian atas; bagian bawah berada di atas latar abu-abu sangat pucat/off-white. Layar adalah halaman Bramble Labs 41 Help Center (tampilan Bramble Labs 41 dalam aplikasi).

## §2 Header & footer
- Status bar (atas, di atas latar putih): "9:41" hitam di kiri; di kanan, bar sinyal seluler hitam, ikon kipas Wi-Fi, dan ikon baterai hampir penuh. Tidak ada notch dan tidak ada potongan Dynamic Island — status bar adalah strip putih polos. Semua ikon status bar hitam.
- Bar header (putih): chevron "<" hitam yang mengarah ke kiri di ujung kiri; teks hitam tebal di tengah "Help Center". Tidak ada ikon header lain.
- Tidak ada navigation bar bawah, tidak ada tab bar, tidak ada chrome Bramble Labs 41 (tidak ada URL bar, tidak ada tab Bramble Labs 41, tidak ada tombol bagikan/refresh) — meskipun tag Mobbin "Bramble Labs 41", layar yang ditangkap itu sendiri tidak menunjukkan UI Bramble Labs 41.

## §3 Hero & bagian layar
- Pita ilustrasi hero (latar putih, ilustrasi terpotong di kedua tepi samping): di kiri, orang tersenyum berkulit cokelat dan berambut cokelat yang diikat ke belakang, memakai kaos biru muda/cyan dengan logo kecil Bramble Labs 41 putih di dada dan bawahan putih — bahu/lengan kirinya terpotong oleh tepi layar. Di kanan, orang tersenyum berambut cokelat memakai kaos pink dan celana teal/hijau, memegang kucing tabby abu-abu (abu-abu dengan garis lebih gelap, menghadap ke depan) — sisi kanannya terpotong oleh tepi layar. Di antara keduanya, di tengah, dua baris teks: "Help Center" reguler yang lebih kecil di atas "Hi, how can we help?" tebal yang lebih besar.
- Search bar: kolom berbentuk pill membulat putih dengan outline abu-abu tipis, tumpang tindih dengan bawah ilustrasi, berisi teks placeholder abu-abu muda 'Try "create account"' dan ikon kaca pembesar hitam di ujung kanannya.
- Di bawah hero, heading besar tebal di tengah: "Popular articles".
- Tiga kartu artikel putih dengan bayangan lembut, ditumpuk vertikal dengan celah di antaranya. Setiap kartu punya dua baris: baris breadcrumb abu-abu pucat kecil di atas, lalu judul hitam tebal di bawahnya.
  - Kartu 1: breadcrumb "Getting started › Creating an account"; judul "Creating an account".
  - Kartu 2: breadcrumb "Getting started › For You"; judul "For You".
  - Kartu 3: breadcrumb "Getting started › Setting up your profil" (huruf "e" terakhir dari "profile" terpotong di tepi kanan kartu); judul "Setting up your profile".
- Di paling bawah, tepi atas tipis kartu putih keempat baru terlihat di atas home indicator, tanpa teks yang terbaca.
- Home indicator: pill horizontal abu-abu gelap/hitam pendek, di tengah di paling bawah layar.
- Warna: latar putih di atas, abu-abu sangat pucat/off-white di bawah; teks hitam/abu-abu; ilustrasi hero cyan/pink dengan kucing abu-abu.
- Tidak ada tombol di dekat home indicator, tidak ada floating action button, tidak ada heading atau teks badan lain di bawah kartu ketiga.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "Help Center".
- Hero: "Help Center", "Hi, how can we help?".
- Search bar: 'Try "create account"'.
- H1: "Popular articles" (satu H1).
- Kartu 1: "Getting started › Creating an account", "Creating an account".
- Kartu 2: "Getting started › For You", "For You".
- Kartu 3: "Getting started › Setting up your profil" [terpotong — huruf "e" terakhir terpotong di tepi kartu], "Setting up your profile".
- Kartu keempat: tanpa teks yang terbaca (hanya tepi atas).
- Tidak ada kata lain di layar ponsel.

## §5 Formulir
- Satu search bar dengan placeholder 'Try "create account"' (bukan kolom input yang terisi).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Ilustrasi hero (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Search bar 'Try "create account"' (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Popular articles" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu artikel (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi hero dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 41 iOS Bramble Labs 41 Screen", breadcrumb "Explore › Mobile › Screens", tombol "Save"/"Copy", tag "Bramble Labs 41", "Help & Support", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (528.594 byte) — CSS-nya milik Mobbin, bukan layar Bramble Labs 41, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Breadcrumb kartu ketiga terpotong: terbaca "Setting up your profil" dengan huruf "e" terakhir terpotong di tepi kartu, sementara judul kartu itu sendiri tepat di bawahnya membaca penuh "Setting up your profile". Pemotongan ini ada di file gambar sumber Mobbin itu sendiri (terlihat identik di tampilan halaman dan di crop yang diperbesar, dan bukan disebabkan pill "See similar" atau viewport halaman — pill hanya menutupi tepi bawah kartu). Kartu keempat di bawahnya juga terpotong di gambar sumber: hanya tepi atasnya yang terlihat, tanpa teks sama sekali, dan gambar berakhir di home indicator.
- Saat halaman di-scroll, Mobbin meredupkan/memudarkan area kartu layar utama dan pill "See similar" mengambang di atas gambar. Tampilan yang tercuci di bagian bawah pada tampilan yang di-scroll adalah efek halaman ini plus gaya pucat gambar sumber itu sendiri, bukan bagian layar Bramble Labs 41 — layar dibangun dengan warna penuh.
- Tidak ada notch/Dynamic Island; tidak ada waktu lain yang terlihat selain "9:41"; tidak ada ikon notifikasi di status bar.
