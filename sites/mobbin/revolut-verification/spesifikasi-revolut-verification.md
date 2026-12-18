# Spesifikasi — Northbound 19 iOS Northbound 19 (batch 275, #1375, Mobbin)

- Mobbin: https://northbound19.example
- Judul halaman Mobbin: "Northbound 19 iOS Northbound 19". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi (WebP 720×1568), sudut membulat, latar hitam solid pada load pertama (tampak abu-abu sedang setelah scroll — ketidakpastian, lihat §12), status bar putih di atas, header dengan panah kembali, H1, dan "?" di lingkaran kecil; oval putus-putus vertikal besar yang kosong di tengah; kartu gelap tembus pandang di bawah dengan heading "Too dark" dan teks dua baris; ruang hitam polos di bawahnya; home indicator putih tipis di paling bawah. Tidak ada tab bar.

## §2 Header & footer
- Status bar (tepi atas, latar hitam): kiri "9:41" putih tebal (dengan titik dua, bukan titik); kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai (outline putih, isi putih, hampir penuh), semuanya putih. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Header: panah kembali "←" putih di kiri, judul "Take a quick photo" putih tebal di tengah, "?" putih di lingkaran putih kecil di kanan.
- Tidak ada tab bar, navigation bawah, kolom pencarian, logo/wordmark Northbound 19 di dalam screenshot, teks persyaratan/privasi, tautan, tombol, atau heading lain selain H1 dan heading kartu "Too dark".
- Home indicator: ADA — bar horizontal putih tipis di tengah di paling bawah screenshot.

## §3 Bagian layar
- Layar hanya berisi:
  - Status bar "9:41" putih + ikon sinyal/Wi-Fi/baterai putih.
  - Header: "←" putih, H1 "Take a quick photo", "?" dalam lingkaran putih kecil.
  - Oval putus-putus vertikal besar (garis titik/dash abu-abu muda/putih), KOSONG di dalamnya (tidak ada wajah/foto/pratinjau/teks).
  - Kartu bawah (persegi panjang membulat gelap tembus pandang): heading "Too dark" (tebal) + teks "Find a bright spot and avoid shadows" / "on your face" (dua baris).
  - Ruang hitam polos di bawah kartu.
  - Home indicator putih.
- Panah mouse-pointer di atas oval adalah kursor browser, TIDAK dibangun.
- TIDAK ADA tampilan lain, animasi terukur, interaksi yang teramati, atau konten lain yang teramati.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "←" (panah kembali).
- H1: "Take a quick photo".
- "?" (ikon bantuan).
- "Too dark".
- "Find a bright spot and avoid shadows" / "on your face".

## §5 Formulir
- Tidak ada kolom input. Tidak ada tombol aksi; panah kembali dan "?" adalah satu-satunya interaksi.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "←" + H1 "Take a quick photo" + "?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Oval putus-putus kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu "Too dark" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Teks kartu "Find a bright spot and avoid shadows on your face" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Ruang hitam kosong di bawah kartu (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (elemen tengah statis `<img>` di halaman Mobbin; oval dan kartu dibangun sebagai panel warna CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 19 iOS Northbound 19", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Northbound 19", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (518.766 byte) — CSS-nya milik Mobbin, bukan layar Northbound 19, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Latar hitam solid pada load pertama tetapi tampak abu-abu sedang setelah scroll — penyebab TIDAK TERUKUR (file sumber abu-abu vs overlay/fade halaman); dibangun hitam (rendering load pertama) dan dicatat di sini. Oval putus-putus KOSONG (tidak ada wajah/foto/pratinjau). Panah mouse-pointer TIDAK dibangun (kursor browser).
