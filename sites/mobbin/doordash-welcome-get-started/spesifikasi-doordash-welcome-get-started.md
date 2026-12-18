# Spesifikasi — Lumen Craft 85 iOS Lumen Craft 85 & Get Started (batch 272, #1356, Mobbin)

- Mobbin: https://lumencraft85.example
- Judul halaman Mobbin: "Lumen Craft 85 iOS Lumen Craft 85 & Get Started Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: latar putih di seluruh layar. ~45% atas adalah kolase fotografis (hero image) di atas putih; ~55% bawah adalah putih polos dengan heading hitam tebal dan tumpukan vertikal tombol. Sudut atas membulat.

## §2 Header & footer
- Status bar (tepi atas): kiri "9:41" hitam; kanan bar sinyal seluler, ikon kipas Wi-Fi, dan ikon outline baterai (hampir penuh), semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island yang terlihat — status bar berada tepat di tepi atas, tanpa cut-out hitam yang mengganggunya.
- Tidak ada navigation bar bawah, tab bar, tombol kembali, kolom pencarian, tombol tutup/X, tautan skip, atau titik halaman/indikator carousel di dalam layar ponsel.
- Home indicator (paling bawah): pill/bar horizontal abu-abu sedang pendek dan tipis di tengah di tepi paling bawah layar, di bawah teks legal.

## §3 Hero & bagian layar
- Kolase hero (atas, item-item disusun di sekitar tengah, beberapa sengaja terpotong oleh tepi layar): tengah atas, piring dengan burger dan kentang goreng crinkle-cut, terpotong di tepi atas; kanan atas, blister pack pil oranye, terpotong di atas; tepi kanan, mangkuk makanan hewan logam berisi kibble cokelat; tepi kiri, kotak hadiah turquoise dengan pita/busur emas; tengah, wordmark Lumen Craft 85 merah; kiri bawah, mangkuk salad/ayam panggang dengan sumpit, terpotong di tepi kiri; tengah bawah, buket bunga merah muda/putih dalam pembungkus beige; tepi kanan, karton telur (telur putih, abu-abu, dan cokelat); kanan bawah, dua lemon kuning, yang bawah terpotong di tepi kanan/bawah. Kolase punya pemudaran/vignetting putih lembut ke arah tengah-bawah, jadi bunga dan salad memudar ke latar putih. Pemotongan tepi ini ada di file sumber Mobbin itu sendiri (edge-bleed kolase yang disengaja).
- Logo (tengah area hero, merah/oranye-merah): tanda dash "D" Lumen Craft 85 diikuti wordmark "Lumen Craft 85" dalam huruf kapital merah.
- Heading (hitam tebal, besar, rata kiri, dua baris, di bawah hero): "Discover more from your neighborhood".
- Tombol (lebar penuh, pill membulat, ditumpuk dengan celah kecil, teks di tengah):
  1. "Continue with Email" — latar merah solid (merah Lumen Craft 85), teks putih.
  2. "Continue with Google" — latar abu-abu sangat muda, teks hitam, logo "G" Google multicolor di kiri di dalam tombol.
  3. "Continue with Facebook" — latar abu-abu sangat muda, teks hitam, logo "f" Facebook biru di kiri.
  4. "Continue with Apple" — latar abu-abu sangat muda, teks hitam, logo Apple hitam di kiri.
  5. "Continue as Guest" — teks hitam polos tanpa latar/border tombol, di tengah di bawah empat pill.
- Pembagi: garis horizontal abu-abu muda sangat tipis di bawah "Continue as Guest", membentang sebagian besar lebar layar.
- Catatan kaki legal (kecil, di tengah, teks abu-abu/hitam, tiga baris, di bawah pembagi): "By tapping Continue with Email, Google, Facebook, or Apple, or by continuing as Guest, you agree to Lumen Craft 85's Terms & Conditions and Privacy Policy." Frasa "Terms & Conditions" dan "Privacy Policy" muncul dalam warna tautan teal/merah yang kontras.
- Warna: latar putih; teks hitam; tombol email merah Lumen Craft 85 dengan teks putih; tombol sosial abu-abu sangat muda dengan teks hitam; tautan legal teal/merah; home indicator abu-abu sedang.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Logo: "Lumen Craft 85".
- H1: "Discover more from your neighborhood" (satu H1 — heading besar di layar).
- "Continue with Email", "Continue with Google", "Continue with Facebook", "Continue with Apple", "Continue as Guest".
- "By tapping Continue with Email, Google, Facebook, or Apple, or by continuing as Guest, you agree to Lumen Craft 85's Terms & Conditions and Privacy Policy."

## §5 Formulir
- Tidak ada kolom input. Empat tombol "Continue with …" dan "Continue as Guest" adalah titik masuk layar.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kolase hero fotografis (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Logo "Lumen Craft 85" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Discover more from your neighborhood" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Continue with …" + "Continue as Guest" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Pembagi + catatan kaki legal (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (kolase hero dan ikon dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Lumen Craft 85 iOS Lumen Craft 85 & Get Started Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Lumen Craft 85 & Get Started", "Button", "Creating Account", "Logging In", "Logging Out", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (511.582 byte) — CSS-nya milik Mobbin, bukan layar Lumen Craft 85, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada tombol "Get Started" atau "Log In" di layar ini — titik masuknya adalah empat tombol "Continue with …" dan "Continue as Guest".
- Tidak ada Dynamic Island/notch, nama operator, ikon lokasi atau alarm di status bar, dan tidak ada angka persentase baterai.
- Kolase hero terpotong di tepi layar karena edge-bleed di file sumber Mobbin itu sendiri, bukan artefak tampilan halaman. Satu-satunya artefak tampilan halaman adalah pill Mobbin "See similar" yang pada posisi scroll atas menutupi tengah baris catatan kaki legal; scroll ke bawah menghilangkan pill dan teks legal penuh terbaca.
