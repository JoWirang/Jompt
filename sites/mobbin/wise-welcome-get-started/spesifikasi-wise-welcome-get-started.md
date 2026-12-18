# Spesifikasi — Larkspur Remit Mobile Welcome & Get Started (batch 257, #1282, ScreenShelf)

- ScreenShelf: https://larkspurremit.example
- Judul halaman ScreenShelf: "Larkspur Remit Mobile Welcome & Get Started Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "ScreenShelf cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar Larkspur Remit Mobile. Atas: status bar ponsel, lalu garis horizontal tipis tepat di bawahnya, hamparan besar ruang putih kosong, satu ilustrasi globe besar di tengah-atas, hamparan besar ruang putih kosong lagi, satu heading tiga baris di tengah di tengah-bawah, lalu dua tombol hijau berdampingan di dekat bawah, satu tombol hitam lebar penuh di bawahnya, dan home indicator hitam di paling bawah.
- Desain sangat jarang: tidak ada bar navigasi, tombol kembali, kolom pencarian, kolom input, atau teks footer di dalam layar aplikasi.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar dan home indicator.

## §3 Hero & bagian layar
- Latar layar putih polos seluruhnya.
- Garis horizontal tipis tepat di bawah status bar, di dalam gambar layar: garis tipis hijau zaitun gelap / hampir hitam dengan ujung yang sedikit membulat, membentang hampir selebar layar dengan margin samping kecil. Tidak ada teks, ikon, atau label, dan fungsinya tidak dinyatakan di layar — dibangun sebagai garis, tanpa fungsi yang diasumsikan.
- Ilustrasi: satu globe besar di tengah agak ke kiri, tekstur seperti lukisan — turquoise/cyan di atas, biru gelap di tengah, hijau di kanan bawah, dengan goresan ungu-merah muda di tengah; tanpa benua, garis negara, label, atau teks yang terbaca jelas. Enam koin emas disusun diagonal di atas globe, dari kiri bawah ke kanan atas, seolah mengorbit: dua koin tumpang tindih menghadap depan di kiri bawah; dua koin tipis menghadap samping di tengah (satu di atas sisi kiri globe, satu di atas tengah-kanan); dan dua koin tumpang tindih menghadap depan di kanan atas. Setiap koin menghadap depan diberi embos tanda seperti bendera Larkspur Remit — tanda itu tidak terbaca jelas sebagai huruf atau simbol mata uang pada resolusi ini, jadi tidak dikarang. Koin emas terang / kuning-emas dengan bayangan oranye. Dibangun sebagai bentuk CSS, tanpa gambar.
- Tombol (di dekat bawah, di bawah heading, dengan celah sedang di atasnya):
  - Baris dua tombol sama lebar, sepenuhnya membulat (pill), hijau limau muda dengan teks hijau gelap/hitam: kiri "Log in", kanan "Register".
  - Di bawahnya, dengan celah kecil, satu tombol hitam lebar penuh, sepenuhnya membulat (pill), dengan teks putih: logo Orchard putih kecil di kiri kata "Sign in with Orchard", seluruh label di tengah.
- Home indicator (paling bawah layar ponsel): bar horizontal hitam pendek dan tebal, di tengah, tepat di atas tepi bawah layar.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41", ikon sinyal seluler, Wi-Fi, baterai (hitam di atas putih).
- Heading (di tengah, sangat tebal, padat, kapital semua, sans-serif hitam, tiga baris, spasi baris rapat): "ONE ACCOUNT FOR" / "ALL THE MONEY IN" / "THE WORLD".
- Tombol: "Log in", "Register", "Sign in with Orchard" (dengan logo Orchard).
- H1: heading layar "ONE ACCOUNT FOR ALL THE MONEY IN THE WORLD" (satu H1).
- TIDAK ada wordmark Larkspur Remit, logo Larkspur Remit, atau teks "Larkspur Remit" di dalam layar aplikasi itu sendiri.

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ilustrasi globe + koin emas (statis; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "ONE ACCOUNT FOR ALL THE MONEY IN THE WORLD" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Tombol "Log in" / "Register" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Sign in with Orchard" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Garis tipis di bawah status bar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi globe/koin dan logo Orchard dibangun sebagai bentuk CSS/SVG).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label ScreenShelf sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Larkspur Remit Mobile Welcome & Get Started Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Welcome & Get Started", "Illustration", "Button", "Creating Account", "Logging In", "Onboarding", pill "See similar" (UI ScreenShelf, sempat menutupi home indicator), bagian "Explore similar screens".
- Footer file mentah — BUKAN bagian layar aplikasi Larkspur Remit: di file gambar 720 × 1680 yang dibuka langsung, di bawah home indicator ada strip hitam/arang gelap tambahan selebar layar, dengan logo bendera Larkspur Remit hijau dan "Larkspur Remit" berwarna putih di kiri, dan "curated by" plus logo ScreenShelf di kanan. Strip ini atribusi ScreenShelf yang ditambahkan ke file yang diekspor; TIDAK terlihat di tampilan halaman utama ScreenShelf, di mana ponsel berakhir di home indicator — TIDAK dibangun.
- Embos koin dan detail permukaan globe tidak sepenuhnya terbaca pada resolusi tangkapan — tidak dikarang.
- Fungsi garis tipis gelap di bawah status bar tidak berlabel di layar — dibangun sebagai garis saja, tanpa fungsi yang diasumsikan.
- Terminal: halaman ScreenShelf terdownload (574.874 byte) — CSS-nya milik ScreenShelf, bukan layar Larkspur Remit, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
