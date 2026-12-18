# Spesifikasi — Strata Treasury Prime iOS Strata Treasury Prime & Strata Treasury Prime (batch 280, #1400, Mobbin)

- Mobbin: https://stratatreasuryprime.example
- Judul halaman Mobbin: "Strata Treasury Prime iOS Strata Treasury Prime & Strata Treasury Prime Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Seksi atas hijau gelap dengan glow radial hijau lebih muda (tengah-kiri, di belakang "Available"); kartu putih "Savings" tumpang tindih batas hijau/putih; banner mint di bawahnya; heading "Financial tools" + kartu terpotong; tab bar di bawah; TIDAK ADA home indicator.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" PUTIH, dengan titik dua, tanpa nol di depan, + panah location-services putih kecil segera di kanan waktu. Kanan: bar sinyal seluler, ikon kipas Wi-Fi, dan pill baterai horizontal, semuanya putih (tidak terisi penuh). Tidak ada notch dan tidak ada Dynamic Island.
- Header hijau: ikon lonceng kiri atas; pill "Get $150" kanan atas.
- Tab bar di paling bawah: "Home" (aktif, hijau gelap) / "Move" / "Pay" / "Deals" / "Profile".
- Home indicator: TIDAK ADA — tidak ada bar home-indicator yang terlihat di mana pun di gambar sumber.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Heading (H1): "Available" (putih tebal besar).
- Saldo: "$533.23" + chevron ">" (putih).
- "$20.00 overdraft coverage" + ">" (hijau terang).
- Kartu putih "Savings" tumpang tindih batas hijau/putih: "$3.31" + "3.00% APY".
- Banner mint: "Welcome to Strata Treasury Prime+! Enjoy 3.00% APY, fee-free overdraft, and more" (3 baris — promo pendek, dibangun verbatim) + "See your benefits" + ">" + tutup "×" + ikon "+" (kotak hijau gelap dengan "+" hijau muda) + 4 titik carousel (pertama gelap/terisi); kartu carousel kedua mengintip di kanan — sliver KUNING sempit, TIDAK ADA teks terbaca — dibangun sebagai sliver tanpa teks.
- Heading: "Financial tools".
- Kartu "Direct Deposit" / "Rewards" — TERPOTONG di bawah oleh tab bar di sumber (hanya teks atas terlihat — dibangun terpotong).
- Tab bar sebagaimana dideskripsikan di atas.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "Get $150".
- H1: "Available".
- "$533.23" / "$20.00 overdraft coverage".
- "Savings" / "$3.31" / "3.00% APY".
- "Welcome to Strata Treasury Prime+! Enjoy 3.00% APY, fee-free overdraft, and more" / "See your benefits".
- "Financial tools" / "Direct Deposit" / "Rewards" (terpotong).
- Tab bar: "Home" / "Move" / "Pay" / "Deals" / "Profile".

## §5 Formulir
- Tidak ada form di layar ini.

## §6 Harga
- Jumlah uang adalah teks statistik ("$533.23", "$20.00", "$3.31", "3.00% APY", "Get $150"), bukan harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Available" + saldo "$533.23" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Kartu "Savings" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Banner "Welcome to Strata Treasury Prime+!" + titik carousel (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kartu carousel kedua (sliver kuning, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Heading "Financial tools" + kartu terpotong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tab bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon lonceng, ikon banner, dan glow dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga; jumlah uang adalah teks statistik.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Strata Treasury Prime iOS Strata Treasury Prime & Strata Treasury Prime Screen" (judul Mobbin H1 dirender dua baris "Strata Treasury Prime iOS" / "Strata Treasury Prime & Strata Treasury Prime"; kata "Screen" hanya di accessible heading name + alt text, bukan teks heading yang terlihat), breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Strata Treasury Prime & Strata Treasury Prime", "Home", "Tab Bar".
- Terminal: halaman Mobbin terdownload (451.401 byte) — CSS-nya milik Mobbin, bukan layar Strata Treasury Prime, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- URL gambar dilaporkan host images.unsplash.com (tidak terduga untuk screenshot Mobbin — dicatat sebagaimana diamati, URL TIDAK dibangun).
- Satu reload sempat melaporkan gambar utama "loading or decoding failed" lalu ter-decode — delay loading, bukan observasi gagal; layar tetap terverifikasi penuh.
- Kartu carousel kedua hanya sliver kuning sempit tanpa teks terbaca — dibangun sebagai sliver tanpa teks.
- Kartu "Direct Deposit" / "Rewards" terpotong di bawah oleh tab bar di sumber (hanya teks atas terlihat) — dibangun terpotong.
- Warna: seksi atas hijau gelap dengan glow radial hijau lebih muda; pill "Get $150" putih transparan; tab aktif hijau gelap; banner mint.
