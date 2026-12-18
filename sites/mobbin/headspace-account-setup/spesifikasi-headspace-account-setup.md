# Spesifikasi — Solstice Works 63 iOS Account Solstice Works 63 (batch 262, #1306, Mobbin)

- Mobbin: https://solsticeworks63.example
- Judul halaman Mobbin: "Solstice Works 63 iOS Account Solstice Works 63 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi dengan sudut membulat. Latar atas kuning keemasan/amber terang solid (~40% atas); bawah putih/off-white (~60% bawah). Batasnya lengkungan/dome lebar yang dangkal mengarah ke atas — area putih naik paling tinggi di tengah dan melengkung ke bawah ke kedua sisi. Lingkaran oranye besar dengan wajah sederhana melintasi batas warna di tengah. Heading dan subheading di tengah. Enam baris opsi pill. Celah putih kosong besar antara opsi terakhir dan tombol bawah. Tombol "Continue" biru royal di bawah. Home indicator hitam di paling bawah.

## §2 Header & footer
- Status bar (paling atas, hitam di atas latar oranye): waktu "9:41" di ujung kiri; di ujung kanan, tiga ikon hitam berjajar — sinyal seluler (empat bar menanjak), Wi-Fi (ikon kipas), dan ikon baterai (terisi penuh). Tidak ada notch atau potongan Dynamic Island yang terlihat; status bar berada langsung di atas latar berwarna.
- Tidak ada header aplikasi, tidak ada footer aplikasi. Home indicator hitam — pill/bar horizontal hitam pendek dan tebal di tengah dekat tepi bawah, di bawah tombol "Continue".

## §3 Hero & bagian layar
- Ilustrasi (tengah, melintasi batas warna): satu cakram/lingkaran oranye solid besar, kira-kira seperempat lebar layar, di tengah secara horizontal. Di atasnya wajah gelap sederhana: dua busur mata tertutup kecil di dekat atas cakram dan satu kurva senyum lebar ke atas di bawahnya. Bawah cakram tumpang tindih dengan area putih.
- Warna: latar atas kuning keemasan/amber terang; lingkaran oranye; latar bawah putih/off-white; teks hitam; subheading abu-abu; tombol biru royal terang; lingkaran pilihan terpilih biru solid dengan centang putih; lingkaran tidak terpilih sangat pucat, hampir putih.
- Tidak ada foto, logo, atau wordmark di dalam layar.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "What’s on your mind?" (satu H1 — heading tengah, hitam tebal, besar).
- Subheading: "I want to..." (lebih kecil, abu-abu, di tengah).
- Enam baris opsi, berurutan: "Manage anxiety" (TERPILIH — lingkaran kanan terisi biru solid dengan centang putih), "Sleep soundly", "Be present and mindful", "Reduce stress", "Feel calm and relaxed", "Something else" (lima terakhir tidak terpilih — lingkaran kosong sangat pucat).
- Tombol bawah: "Continue" (pill biru royal terang lebar penuh, teks putih di tengah).
- Tidak ada teks lain yang muncul di layar.

## §5 Formulir
- Tidak ada formulir. Enam baris opsi adalah pilihan (pilihan "Manage anxiety" sudah terpilih di tangkapan layar); tidak ada kolom input teks.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Lingkaran oranye + wajah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "What’s on your mind?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Enam baris opsi (statis; "Manage anxiety" terpilih) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (lingkaran dan wajah dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Solstice Works 63 iOS Account Solstice Works 63 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Account Solstice Works 63", "Tile", "Creating Account", "Onboarding", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (501.858 byte) — CSS-nya milik Mobbin, bukan layar Solstice Works 63, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Warna hex persis tidak dinyatakan di halaman Mobbin — warna di build adalah deskripsi visual, bukan nilai yang dinyatakan.
- Pill "See similar" Mobbin menutupi tengah tombol "Continue" pada posisi scroll awal di tampilan halaman; setelah scroll, tombol terbaca penuh — potongan itu hanya di viewport halaman, bukan di file sumber Mobbin. Layar dibangun lengkap dengan tombol "Continue".
- Saat gambar ponsel di-scroll, Mobbin menerapkan overlay peredupan di atas kartu/header — efek scroll Mobbin, bukan bagian layar Solstice Works 63.
- Lingkaran opsi yang tidak terpilih sangat pucat dan samar pada ukuran normal, tetapi masih bisa dibedakan saat diperbesar — dibangun sebagai lingkaran kosong pucat.
- Tidak ada tombol kembali, tautan "Skip", tombol tutup (×), progress bar/titik, indikator langkah, navigation bar bawah, tab bar, kolom pencarian, kolom input teks, keyboard, logo/wordmark, atau nama "Solstice Works 63" di dalam layar.
