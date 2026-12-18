# Spesifikasi — Meridian Studio 51 iOS Promotions & Rewards (batch 279, #1394, Mobbin)

- Mobbin: https://meridianstudio51.example
- Judul halaman Mobbin: "Meridian Studio 51 iOS Promotions & Rewards Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan pemilik proyek 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot datar dengan sudut membulat di atas latar halaman putih Mobbin. Status bar ponsel abu-abu muda; area hero biru terang dengan pembagian diagonal; badan utama putih; satu tombol hijau mint/teal dengan teks putih; headline dan body text abu-abu gelap/hitam, dengan "68% off" abu-abu lebih muda dan label "ABOUT SHIELDWAVE" / "HOW TO REDEEM" dalam huruf kapital abu-abu kecil. Logo Shieldwave adalah gunung biru di dalam lingkaran biru pucat.

## §2 Header & footer
- Status bar (paling atas gambar, di atas latar abu-abu muda): waktu "09:41" di kiri, dengan titik dua (bukan titik) — DENGAN nol di depan, beda dari layar lain yang "9:41". Di kanan, bar sinyal seluler, Wi-Fi, dan ikon baterai (baterai ditampilkan sebagai ikon ber-outline hitam). Tidak ada notch dan tidak ada Dynamic Island.
- Home indicator: ADA — bar horizontal abu-abu gelap pendek, di tengah, di paling bawah gambar ponsel, tepat di bawah "HOW TO REDEEM".
- Tidak ada tab bar atau navigasi bawah apa pun, tombol kembali/tutup apa pun, navigation bar atau header in-app apa pun, kolom pencarian atau placeholder apa pun, kolom teks apa pun, tombol kedua apa pun, harga apa pun, string kode promo apa pun, tanggal expiry/validitas apa pun, syarat apa pun, dan konten apa pun di bawah "HOW TO REDEEM".

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Ilustrasi hero (tiga mock-up ponsel miring di dalam hero biru): mock-up kiri heading "Shield yourself from cyber threats" — teks body kecil di bawahnya terlalu kecil/miring untuk dibaca penuh; mock-up tengah: teks kecil tidak terbaca; mock-up kanan: peta Eropa dan kata "Germany" dengan referensi yang sebagian terbaca setelahnya, plus tombol biru dan tombol abu-abu yang labelnya tidak terbaca. Hero dibangun sebagai panel biru dengan heading yang terbaca saja; teks mock-up yang tidak terbaca TIDAK dikarang — dibangun sebagai panel/garis tanpa teks.
- "Shieldwave" (heading besar, di bawah hero, dengan logo gunung biru di atasnya).
- "68% off".
- Tombol: "Copy code and visit site" (hijau mint/teal, teks putih, selebar penuh).
- "ABOUT SHIELDWAVE".
- Paragraf utama (DIRINGKAS di build sebagai paragraf ringkasan Indonesia, BUKAN dibangun verbatim): Shieldwave adalah penyedia VPN terkemuka di dunia, dengan lebih dari 5500 server aman berkecepatan tinggi di 60 negara; data tidak direkam dan Dark Web Monitor terintegrasi selalu mengawasi kebocoran; online dengan privasi total.
- "HOW TO REDEEM" — teks terakhir di gambar; tidak ada body text yang mengikutinya.
- Home indicator di paling bawah.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "09:41".
- Hero: "Shield yourself from cyber threats" (mock-up kiri) / "Germany" (mock-up kanan).
- H1: "Shieldwave".
- "68% off".
- Tombol: "Copy code and visit site".
- "ABOUT SHIELDWAVE".
- Paragraf diringkas (lihat §3).
- "HOW TO REDEEM" (teks terakhir).

## §5 Formulir
- Tidak ada form di layar ini.

## §6 Harga
- "68% off" — persentase, teks statistik, BUKAN durasi. Tidak ada harga lain, string kode promo, atau tanggal expiry yang ditampilkan di mana pun di layar ponsel.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "09:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Hero biru + mock-up ponsel (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Shieldwave" + logo (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | "68% off" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Copy code and visit site" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | "ABOUT SHIELDWAVE" + paragraf ringkasan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | "HOW TO REDEEM" + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (hero, mock-up ponsel, peta, dan logo gunung dibangun sebagai panel CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- "68% off" (teks statistik). Tidak ada harga lain.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 51 iOS Promotions & Rewards Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Promotions & Rewards", "Button".
- Terminal: halaman Mobbin terdownload (529.968 byte) — CSS-nya milik Mobbin, bukan layar Meridian Studio 51, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Teks mock-up hero TIDAK TERBACA: body kecil di bawah "Shield yourself from cyber threats" (mock-up kiri), semua teks di mock-up tengah, referensi setelah "Germany" dan dua label tombol di mock-up kanan — semuanya ilustrasi kecil dan miring di dalam gambar hero dan tidak terbaca bahkan pada pembesaran 2×. Build TIDAK mengarang teks-teks ini.
- Paragraf "ABOUT SHIELDWAVE" DIRINGKAS di build sebagai paragraf ringkasan Indonesia, bukan dibangun verbatim.
- Layar berakhir tiba-tiba setelah heading "HOW TO REDEEM" — potongan di gambar sumber (sudut bawah membulat dan home indicator sepenuhnya terlihat), bukan potongan viewport. Build berakhir di sana.
- Tidak ada string kode promo, tanggal expiry, atau harga yang ditampilkan di mana pun di layar ponsel.
