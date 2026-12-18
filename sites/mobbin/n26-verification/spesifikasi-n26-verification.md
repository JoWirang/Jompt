# Spesifikasi — Northbound 17 iOS (batch 279, #1395, Mobbin)

- Mobbin: https://northbound17.example
- Judul halaman Mobbin: "Northbound 17 iOS Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Dara 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Tangkapan layar iOS itu sendiri, disajikan sebagai screenshot iOS datar dengan sudut membulat di atas latar halaman putih Mobbin. Latar layar ponsel putih. Panel ilustrasi abu-abu pucat/off-white; tombol "Continue" teal selebar penuh dengan teks putih; home indicator bar horizontal abu-abu gelap pendek di tengah di paling bawah.

## §2 Header & footer
- Status bar (paling atas gambar): kiri, waktu "9:41" hitam, dengan titik dua. Kanan: bar sinyal seluler, ikon Wi-Fi, dan ikon baterai hitam. Tidak ada notch dan tidak ada camera pill.
- Silang tutup "×" di kanan atas.
- Home indicator: ADA — bar horizontal abu-abu gelap pendek, di tengah, di paling bawah gambar ponsel.
- Tidak ada tab bar, tombol kembali, kolom pencarian, keyboard, atau konten kamera live.

## §3 Bagian layar
- Status bar sebagaimana dideskripsikan di atas.
- Silang tutup "×" kanan atas.
- Heading (H1): "Selfie Recording".
- Panel ilustrasi (abu-abu pucat/off-white): ilustrasi wajah datar — rambut teal/hijau gelap, wajah dan leher abu-abu muda/putih, panel tembus pandang teal pucat dengan garis vertikal teal gelap di sisi kanannya. BUKAN kamera live, TIDAK ADA orang sungguhan — dibangun sebagai panel ilustrasi CSS.
- Body text (dua baris): "Position your face in the frame and slowly turn your head left and right to verify your identity."
- Baris tiga item: "Eyes visible" (ikon mata), "Face visible" (ikon wajah tersenyum), "Good lighting" (ikon matahari).
- Tombol teal "Continue" selebar penuh (teks putih).
- Home indicator di paling bawah.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "×" (tutup).
- H1: "Selfie Recording".
- Body: "Position your face in the frame and slowly turn your head left and right to verify your identity."
- "Eyes visible" / "Face visible" / "Good lighting".
- "Continue".

## §5 Formulir
- Tidak ada form di layar ini.

## §6 Harga
- Tidak ada harga, persentase, tanggal, atau jumlah di layar ini.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Silang tutup "×" + heading "Selfie Recording" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Panel ilustrasi wajah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Body text dua baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris tiga item panduan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (panel ilustrasi wajah dan ikon mata/wajah/matahari dibangun sebagai panel/karakter CSS, bukan gambar).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 17 iOS Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Northbound 17", "Illustration", "Uploading & Downloading".
- Terminal: halaman Mobbin terdownload (519.758 byte) — CSS-nya milik Mobbin, bukan layar Northbound 17, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Panel ilustrasi adalah ilustrasi wajah datar, BUKAN kamera live dan BUKAN orang sungguhan — dibangun sebagai panel CSS tanpa wajah nyata.
- Pill "See similar" milik Mobbin menutupi tengah/setengah bawah tombol "Continue" di viewport awal (hanya atas huruf di "Continue" yang terbaca) — efek viewport, bukan bagian layar; setelah scroll, "Continue" sepenuhnya terbaca.
- Potongan viewport pada load pertama: bawah ponsel (tombol Continue dan di bawahnya) memanjang di bawah viewport; ini hanya-viewport, bukan potongan di file sumber — scroll menampilkan tombol penuh, home indicator, dan tepi bawah membulat ponsel.
