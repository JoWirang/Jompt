# Spesifikasi — Halcyon Co 58 iOS Halcyon Co 58 (batch 256, #1279, Mobbin)

- Mobbin: https://halcyonco58.example → https://halcyonco58.example
- Judul halaman Mobbin: "Halcyon Co 58 iOS Halcyon Co 58 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar Halcyon Co 58 iOS statis, gambar ponsel tinggi dengan sudut membulat. Orientasi portrait, teks di tengah, ruang kosong yang lega.
- Status bar di paling atas; heading, lalu subteks dua baris, lalu celah vertikal besar, lalu ilustrasi besar di tengah, lalu celah, lalu dua tombol pill lebar penuh bertumpuk di bawah, dengan home indicator di bawahnya.
- Tidak ada teks, ikon, logo, atau kontrol lain yang muncul di layar itu sendiri.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar dan home indicator.

## §3 Hero & bagian layar
- Latar/gradien vertikal: putih hangat/krem di atas, memudar melalui lavender sangat pucat di tengah menjadi ungu lilac sedang di bawah. Ilustrasi dan tombol berada di bagian bawah ungu.
- Status bar: "9:41" sans-serif hitam kecil di kiri; bar sinyal, Wi-Fi, baterai hitam di kanan (hampir penuh). Tidak ada notch atau Dynamic Island.
- Heading serif hitam besar di tengah: "Own your day". Teks isi serif kecil dua baris di tengah, persis: "500,000 people worldwide plan, learn, and grow with Halcyon Co 58. Join us."
- Ilustrasi (tengah–bawah, elemen dominan, kira-kira 40% tengah layar): sosok abstrak bertelanjang kaki dalam profil menghadap kiri, rambut hitam panjang, satu lengan terangkat dengan tangan terbuka di kiri atas, tangan lain bersandar rendah di kanan bawah, kaki telanjang di bawah. Sosok memegang/membingkai cincin (lingkaran) oranye tebal besar di tengah tubuhnya; di dalam cincin ada cakram lavender pucat berisi jam pasir oranye-hitam kecil. Lingkaran oranye solid kecil berada di atas cincin. Ilustrasi dibangun sebagai bentuk CSS, BUKAN gambar.
- Tombol bawah bertumpuk lebar penuh (pill membulat penuh): utama pill arang gelap solid "Make it happen" (teks sans-serif putih); sekunder transparan dengan outline abu-abu gelap tipis "Have an account? Log in" (teks abu-abu gelap).
- Home indicator: bar horizontal gelap pendek dan tipis di tengah, tepat di bawah tombol kedua.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41", ikon sinyal seluler, Wi-Fi, baterai.
- H1 "Own your day".
- "500,000 people worldwide plan, learn, and grow with Halcyon Co 58. Join us."
- "Make it happen", "Have an account? Log in".

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ilustrasi sosok + cincin oranye (statis; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Tombol "Make it happen" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tombol "Have an account? Log in" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Gradien latar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Heading "Own your day" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Teks isi "500,000 people worldwide plan, learn, and grow with Halcyon Co 58. Join us." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi dibangun sebagai bentuk CSS; ikon status sebagai glyph teks).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 58 iOS Halcyon Co 58 Screen", deskripsi "Halcyon Co 58 screen with a call to action to create an account.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Halcyon Co 58 & Get Started", "Illustration", "Button", "Adding & Creating", "Creating Account", "Deleting & Deactivating Account", "Logging In", "Logging Out", "Onboarding", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Tidak ada logo/wordmark Halcyon Co 58 di layar itu sendiri (nama "Halcyon Co 58" hanya di dalam kalimat isi).
- Terminal: halaman Mobbin terdownload (543.374 byte) — CSS-nya milik Mobbin, bukan layar Halcyon Co 58, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
