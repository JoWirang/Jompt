# Spesifikasi — How We Velora 29 iOS Select (batch 256, #1277, Mobbin)

- Mobbin: https://velora29.example → https://velora29.example
- Judul halaman Mobbin: "How We Velora 29 iOS Select Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Layar select How We Velora 29 iOS, gambar still (bukan video). Latar HITAM solid seluruhnya.
- Atas: status bar, lalu panah kembali + bar progres + "7 / 9" dalam satu baris; tengah-atas: heading serif besar dan subteks abu-abu, rata kiri; tengah: grid 2 × 2 opsi lingkaran besar; bawah: pill "Continue" putih, lalu tautan teks "Not right now", lalu bar home-indicator putih.
- Tidak ada ilustrasi, foto, logo, tab bar, keyboard, kolom pencarian, placeholder, atau grafik lain di layar.

## §2 Header & footer
- Tidak ada header/footer aplikasi di layar ini selain status bar dan home indicator.

## §3 Hero & bagian layar
- Status bar: "9:41" putih di kiri; bar sinyal, Wi-Fi, baterai putih di kanan.
- Baris navigasi/progres: panah kembali putih tipis (tanpa label) di kiri; trek progres horizontal tipis di tengah (kiri kira-kira 7/9 terisi putih solid, sisanya abu-abu gelap); teks "7 / 9" putih di kanan.
- Heading serif putih tebal besar dua baris, rata kiri: "How often do you want to check in?" — baris 1 "How often do you", baris 2 "want to check in?"
- Subteks sans-serif abu-abu muda tiga baris: "By creating repetition with your check-ins, you can uncover more about your emotional self."
- Grid opsi 2 × 2 lingkaran besar, berjarak sama:
  - "1 per day" — TIDAK TERPILIH: isi hitam, outline tipis putih/abu-abu muda, label abu-abu redup.
  - "2 per day" + "(recommended)" — TERPILIH: isi PUTIH solid, label HITAM. Satu-satunya opsi terpilih.
  - "3 per day" — TIDAK TERPILIH.
  - "4 per day" — TIDAK TERPILIH.
- Tombol utama pill putih lebar penuh "Continue" (teks hitam tebal); tautan "Not right now" abu-abu muda kecil di bawahnya; home indicator putih pendek dan tebal di paling bawah.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41", ikon sinyal seluler, Wi-Fi, baterai.
- "7 / 9".
- H1 "How often do you want to check in?"
- Subteks: "By creating repetition with your check-ins, you can uncover more about your emotional self."
- Opsi: "1 per day", "2 per day", "(recommended)", "3 per day", "4 per day".
- "Continue", "Not right now".

## §5 Formulir
- Pilihan frekuensi check-in (radio visual): "2 per day (recommended)" terpilih. Tidak ada tombol submit teks selain "Continue".

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Grid opsi lingkaran (statis; transisi pilihan tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Opsi terpilih "2 per day (recommended)" (keadaan statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Bar progres "7 / 9" (segmen statis; animasi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tombol "Continue" (statis; transisi tidak terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tautan "Not right now" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Heading serif "How often do you want to check in?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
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
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "How We Velora 29 iOS Select Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Select", "Account Setup", "Tile", "Scheduling", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Pada load pertama area layar ponsel kosong (persegi putih besar) — teratasi dengan satu reload; bukan bagian layar.
- Terminal: halaman Mobbin terdownload (515.701 byte) — CSS-nya milik Mobbin, bukan layar How We Velora 29, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
