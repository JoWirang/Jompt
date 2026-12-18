# Spesifikasi — Alder Systems 66 iOS Empty State (batch 256, #1276, Mobbin)

- Mobbin: https://aldersystems66.example
- Judul halaman Mobbin: "Alder Systems 66 iOS Empty State Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar empty state Alder Systems 66 iOS. Atas: status bar iOS, lalu kontrol segmented di tengah di bawahnya, hamparan besar ruang putih kosong, satu ilustrasi buku terbuka di tengah, satu pesan dua baris tepat di bawahnya, lalu hamparan besar ruang putih kosong lagi (kira-kira 40% tinggi layar) sampai tab bar bawah.
- Tidak ada judul halaman, kolom pencarian, tombol, teks isi, foto, kartu, daftar, atau call-to-action di bagian lain layar.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar dan tab bar bawah.

## §3 Hero & bagian layar
- Latar layar putih polos seluruhnya. Tata letak sangat jarang.
- Kontrol segmented: dua pill berdampingan dengan celah kecil — "Today" terpilih (teks putih di pill arang/hitam gelap), "Upcoming" tidak terpilih (teks gelap di pill abu-abu sangat muda).
- Ilustrasi: buku terbuka 3D/isometrik kecil — halaman putih/abu-abu muda dengan garis horizontal samar, sampul dan tepi cokelat muda/tan, pita penanda magenta/pink terang menjuntai dari sisi bawah-kiri; bayangan sangat lembut.
- Tab bar putih dengan garis pemisah abu-abu sangat muda tipis di atasnya; lima tab berjarak sama, ikon outline di atas label kecil; home indicator hitam pendek dan tebal di bawah label.
  1. "Today" — ikon outline bookmark, ikon dan label pink/merah terang (kira-kira #FF385C); tab aktif.
  2. "Calendar" — ikon outline kalender, abu-abu sedang; tidak aktif.
  3. "Listings" — ikon outline persegi/mirip rumah, abu-abu sedang; tidak aktif.
  4. "Messages" — ikon outline gelembung percakapan, abu-abu sedang; tidak aktif.
  5. "Menu" — ikon tiga garis horizontal (hamburger), abu-abu sedang; tidak aktif, dengan titik notifikasi pink/merah solid kecil di kanan atas ikon.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41", ikon sinyal seluler, Wi-Fi, baterai (hitam di atas putih).
- Kontrol segmented: "Today" (terpilih), "Upcoming".
- Pesan di bawah buku (teks sans-serif hitam tebal, dua baris): "You don't have any reservations" — baris 1: "You don't have any", baris 2: "reservations".
- Tab bar: "Today" (aktif), "Calendar", "Listings", "Messages", "Menu".
- TIDAK ada H1 di layar — tidak ada judul halaman; pesan di atas dibangun sebagai paragraf, bukan heading.

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ilustrasi buku 3D (statis; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kontrol segmented "Today"/"Upcoming" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tab bar bawah (statis; transisi tab tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Titik notifikasi "Menu" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Pesan "You don't have any reservations" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi buku dan ikon dibangun sebagai bentuk CSS/SVG).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 66 iOS Empty State Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Empty State", "Switching Account", pill "See similar" (UI Mobbin, sempat menutupi tengah tab bar sebelum scroll), bagian "Explore similar screens".
- Panah hitam kecil di atas buku pada beberapa screenshot adalah kursor mouse browser, bukan bagian layar.
- Terminal: halaman Mobbin terdownload (520.994 byte) — CSS-nya milik Mobbin, bukan layar Alder Systems 66, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
