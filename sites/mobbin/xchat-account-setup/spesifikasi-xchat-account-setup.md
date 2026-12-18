# Spesifikasi — Meridian Studio 180 iOS Account Meridian Studio 180 (batch 256, #1280, galeri)

- galeri: https://meridianstudio180.example → https://meridianstudio180.example
- Judul halaman galeri: "Meridian Studio 180 iOS Account Meridian Studio 180 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "galeri cukup layar aja") — satu halaman HTML.
- DUA varian teramati — dibangun VARIAN A (hitam) sebagai layar utama; Varian B dicatat lengkap di §12.

## §1 Struktur layar
- Layar account Meridian Studio 180 iOS, ponsel iPhone portrait tinggi dengan sudut sangat membulat. Status bar "9:41" di kiri; di kanan, berurutan, bar sinyal seluler, ikon kipas Wi-Fi, ikon baterai. Tidak ada notch atau Dynamic Island. Tidak ada bar home-indicator di bawah pada kedua varian. Tidak ada ilustrasi, foto, avatar, keyboard, kolom input teks, placeholder, bar progres, atau indikator langkah pada kedua varian.

## §2 Header & footer
- Varian A: panah kembali putih "←" kiri atas di bawah status bar; tidak ada logo di atas.
- Tidak ada footer aplikasi.

## §3 Hero & bagian layar (Varian A — HITAM, keadaan persisten/akhir)
- Latar: hitam solid seluruhnya.
- Status bar: "9:41" putih di kiri; ikon sinyal, Wi-Fi, baterai putih di kanan (outline baterai putih, sebagian besar terisi putih).
- Heading rata kiri, putih tebal, besar: "When's your birthday?"
- Subteks tepat di bawah, lebih kecil, abu-abu sedang: "Your birthday won't be shown publicly"
- Di bawah itu, dengan celah yang jelas, teks putih sedang, rata kiri: "18 Feb 1995"
- Hamparan besar ruang hitam kosong — kira-kira 40% tengah tinggi layar.
- Pemilih tanggal di sepertiga bawah: roda pemutar tiga kolom bergaya iOS, di tengah. Baris terpilih di atas pita highlight persegi panjang membulat abu-abu sangat gelap. Baris tidak terpilih abu-abu dan memudar makin jauh dari baris terpilih; baris paling atas dan paling bawah sangat samar.
  - Kolom hari, atas ke bawah: "15" (sangat samar), "16", "17", "18" (terpilih, putih), "19", "20", "21" (sangat samar).
  - Kolom bulan, atas ke bawah: "November" (sangat samar), "December", "January", "February" (terpilih, putih), "March", "April", "May" (sangat samar).
  - Kolom tahun, atas ke bawah: "1992" (sangat samar), "1993", "1994", "1995" (terpilih, putih), "1996", "1997", "1998" (sangat samar).
- Bawah: satu tombol pill putih lebar penuh "Continue" (teks hitam solid, aktif), dengan strip hitam polos pendek di bawahnya sampai sudut bawah yang membulat.

## §4 Heading & teks (urutan baca, semua SEEN — Varian A)
- Status bar: "9:41", ikon sinyal seluler, Wi-Fi, baterai.
- H1 "When's your birthday?"
- "Your birthday won't be shown publicly"
- "18 Feb 1995"
- Pemilih: "15", "16", "17", "18", "19", "20", "21"; "November", "December", "January", "February", "March", "April", "May"; "1992", "1993", "1994", "1995", "1996", "1997", "1998".
- "Continue".

## §5 Formulir
- Pemilih tanggal (visual, statis): terpilih 18 / February / 1995. Tidak ada kolom input lain. Tombol "Continue" tidak mengirim (layar statis).

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Pemilih tanggal roda 3 kolom (statis di tangkapan; animasi putar tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris terpilih 18 / February / 1995 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tombol "Continue" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris tanggal "18 Feb 1995" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Dua varian A/B (mekanisme tidak dapat ditentukan; durasi tidak tercatat) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon status dibangun sebagai glyph teks).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Varian B — ABU-ABU MUDA (hanya terlihat pada load pertama sekali, sebelum gambar menetap ke Varian A): latar abu-abu sangat muda/off-white; status bar hitam; logo "M" hitam di tengah atas (tidak ada panah kembali); heading hitam dua baris "What's your" / "Birthdate?"; subteks abu-abu dua baris "This helps us personalize your experience, and tailor content that fits you."; pemilih tanggal di TENGAH layar (baris hari "16"–"21", bulan "December"–"May", tahun "1993"–"1998", terpilih 18/February/1995; tidak ada baris "15 / November / 1992"); tombol "Continue" dengan teks ABU-ABU REDUP (tampak nonaktif); tanpa baris "18 Feb 1995" dan tanpa "Your birthday won't be shown publicly". Mekanisme dua keadaan tidak dapat ditentukan (gambar `.webp` tanpa kontrol video/carousel — bisa jadi animasi dua frame, toggle terang/gelap, atau dua still); Varian A adalah keadaan persisten/akhir (tetap hitam setelah 30 detik, reload, dan tab baru).
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Meridian Studio 180 iOS Account Meridian Studio 180 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Account Meridian Studio 180", "Creating Account", "Onboarding", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri terdownload (509.368 byte) — CSS-nya milik galeri, bukan layar Meridian Studio 180, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
