# Spesifikasi — ClearLedger Works iOS ClearLedger Works & Get Started (batch 275, #1373, Mobbin)

- Mobbin: https://clearledgerworks.example
- Judul halaman Mobbin: "ClearLedger Works iOS ClearLedger Works & Get Started". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi (WebP 720×1613), sudut membulat, status bar putih di atas, latar hitam solid pada load pertama (tampak abu-abu gelap di tampilan yang di-scroll — ketidakpastian, lihat §12), kapsul/ilustrasi gradien kuning-hijau besar di tengah dengan ikon lingkaran mengambang di sekelilingnya, H1 di tengah bawah, tombol pill putih "Create new ClearLedger Works" selebar penuh, lalu teks sekunder putih "I already have a ClearLedger Works" di bawahnya, lalu home indicator putih di paling bawah. Tidak ada tab bar.

## §2 Header & footer
- Status bar (tepi atas, latar hitam): kiri "9:41" putih tebal (dengan titik dua, bukan titik); kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai (outline putih, isi putih, hampir penuh), semuanya putih. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Tidak ada tab bar, navigation bawah, header dengan tombol kembali/tutup, kolom pencarian, logo/wordmark ClearLedger Works di dalam layar, teks persyaratan/privasi, tautan, atau tombol lain selain "Create new ClearLedger Works".
- Home indicator: ADA — bar horizontal putih di tengah di bawah teks sekunder, di paling bawah screenshot.

## §3 Bagian layar
- Layar hanya berisi:
  - Status bar "9:41" putih + ikon sinyal/Wi-Fi/baterai putih.
  - Elemen tengah vertikal tinggi: kapsul vertikal/pill dengan busur biru di atas, cincin hitam di bawahnya, dan lingkaran putih dengan kotak hitam kecil di tengah; badan kapsul adalah gradien kuning di atas dan hijau pucat di bawah.
  - Sekitar tujuh ikon lingkaran mengambang yang tersebar (dideskripsikan berdasarkan tampilan saja, tanpa menamai brand yang mungkin diwakilinya):
    - Lingkaran pink/peach di kiri atas, berisi sosok dengan kulit gelap, rambut ungu, dan atasan putih.
    - Lingkaran ungu dengan bentuk seperti hantu di kanan atas.
    - Bentuk seperti burung/merpati biru di kanan tengah.
    - Pusaran biru/ungu di kiri tengah.
    - Wajah abstrak teal/pink di kanan tengah.
    - Lingkaran pink dengan bentuk kepala kuda/unicorn, terpotong oleh tepi kiri layar.
    - Lingkaran oranye dengan simbol "₿", terpotong oleh tepi kanan layar.
  - H1, putih tebal, rata tengah, dua baris: "ClearLedger Works to" / "ClearLedger Works".
  - Tombol pill putih selebar penuh dengan teks hitam di tengah: "Create new ClearLedger Works".
  - Teks sekunder putih di tengah: "I already have a ClearLedger Works".
  - Home indicator putih.
- TIDAK ADA tampilan lain, animasi terukur, interaksi yang teramati, atau konten lain yang teramati.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "ClearLedger Works to" / "ClearLedger Works".
- "Create new ClearLedger Works".
- "I already have a ClearLedger Works".

## §5 Formulir
- Tidak ada kolom input. Tombol "Create new ClearLedger Works" dan teks sekunder "I already have a ClearLedger Works" adalah satu-satunya aksi.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kapsul tengah + busur biru (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ikon lingkaran mengambang (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | H1 "ClearLedger Works to" / "ClearLedger Works" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Create new ClearLedger Works" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Teks "I already have a ClearLedger Works" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (elemen tengah statis `<img>` di halaman Mobbin — teks alt-nya menyebut "Button & Animation & Video UI elements" tetapi elemennya adalah `<img>`, BUKAN video; kapsul dan ikon dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "ClearLedger Works iOS ClearLedger Works & Get Started", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "ClearLedger Works & Get Started", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (480.564 byte) — CSS-nya milik Mobbin, bukan layar ClearLedger Works, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Latar hitam solid pada load pertama tetapi tampak abu-abu gelap di tampilan yang di-scroll — TIDAK DIPUTUSKAN apakah itu animasi WebP atau peredupan scroll; dibangun hitam (rendering load pertama) dan dicatat di sini — JANGAN klaim durasi/loop/animasi.
- Ikon lingkaran mengambang dideskripsikan berdasarkan tampilan saja, JANGAN menamai brand yang mungkin diwakilinya. Ikon unicorn pink (kiri) dan koin oranye (kanan) terpotong oleh tepi layar di sumber, dibangun persis terpotong.
