# Spesifikasi — Solstice Works 65 iOS Select (batch 269, #1345, Mobbin)

- Mobbin: https://solsticeworks65.example
- Judul halaman Mobbin: "Solstice Works 65 iOS Select Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar putih polos (#FFFFFF). Logo Solstice Works 65 di atas; heading "About you"; subtitle dua baris; label pertanyaan; tiga tombol opsi pill; ruang putih kosong besar; garis pembagi; baris tombol bawah "Skip"/"Continue".

## §2 Header & footer
- Status bar (teks/ikon hitam di atas putih): waktu "9:41" hitam tebal di kiri atas; di kanan atas, bar sinyal seluler (empat bar menaik), kipas Wi-Fi, dan ikon baterai hampir penuh (isi hitam dengan ujung kecil putih/tidak terisi). TIDAK ADA notch/Dynamic Island — status bar menempel langsung pada tepi atas yang datar, hanya sudut atas gambar yang membulat; tidak ada nama operator, lokasi, VPN, alarm, atau ikon status lain.
- Tidak ada header aplikasi, tidak ada tab bar bawah, tidak ada home indicator.

## §3 Hero & bagian layar
- Logo Solstice Works 65: di tengah, di bawah status bar — lingkaran oranye (~48 px) berisi wajah maskot putih, dengan titik antena oranye kecil di atas kanan atas lingkaran. TIDAK ADA teks wordmark "Solstice Works 65" di layar.
- Heading (hitam tebal, di tengah, besar, sans-serif): "About you".
- Subtitle (abu-abu, di tengah, dua baris): "Tell us about yourself to improve your / experience on Solstice Works 65" — baris terputus setelah "your".
- Label pertanyaan (abu-abu lebih kecil, di tengah): "How do you identify?".
- Tiga tombol opsi pill, ditumpuk vertikal, masing-masing ~85% lebar layar dan ~44 px tinggi, membulat penuh, teks di tengah:
  1. "Woman" — isi putih, border abu-abu muda tipis, teks gelap.
  2. "Man" — isi biru-abu pucat (state terpilih; sedikit lebih gelap, border abu-abu muda), teks gelap/hitam — satu-satunya opsi yang tampak terpilih. TIDAK ADA centang, lingkaran radio, atau checkmark di opsi mana pun.
  3. "Non-binary" — isi putih, border abu-abu muda tipis, teks gelap.
- Ruang putih kosong besar (~setengah bawah layar) antara pill "Non-binary" dan baris tombol bawah.
- Garis pembagi: garis horizontal abu-abu muda tipis di atas baris tombol bawah.
- Baris tombol bawah: dua tombol pill berdampingan (~45% lebar masing-masing, ~44 px tinggi, membulat penuh, ada jarak di antaranya): kiri "Skip" (isi putih, border abu-abu muda tipis, teks abu-abu sedang); kanan "Continue" (isi oranye peach/salmon solid, teks putih — satu-satunya tombol berwarna selain logo).
- Di bawah tombol: strip pendek ruang putih polos, lalu sudut bawah gambar membulat. Tidak ada bar home-indicator.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "About you" (satu H1).
- Subtitle: "Tell us about yourself to improve your experience on Solstice Works 65".
- Label: "How do you identify?".
- Opsi: "Woman", "Man", "Non-binary".
- Tombol bawah: "Skip", "Continue".

## §5 Formulir
- Tiga tombol opsi pill + dua tombol bawah. Tidak ada kolom teks.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Logo Solstice Works 65 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "About you" + subtitle (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Label "How do you identify?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tiga opsi pill (statis; "Man" terpilih) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol bawah "Skip"/"Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (logo dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Solstice Works 65 iOS Select Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Select", "Account Setup", "Tile", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (500.149 byte) — CSS-nya milik Mobbin, bukan layar Solstice Works 65, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Ukuran titik dan nilai warna hex yang tepat diperkirakan dari screenshot yang dirender, bukan diukur dari file sumber; apakah ketiadaan notch/Dynamic Island mencerminkan tangkapan perangkat asli atau pemotongan Mobbin tidak bisa ditentukan dari halaman saja.
- Tidak ada tombol kembali, tombol tutup (X), progress bar, indikator langkah (mis. "1 of 3"), titik halaman, navigasi bawah/tab bar, search bar, keyboard, home indicator, opsi gender lain di luar Woman/Man/Non-binary, kolom teks, opsi "Prefer not to say", radio button, checkbox, tanda centang, foto/ilustrasi/avatar di luar logo maskot Solstice Works 65, username, usia, atau kolom onboarding lain, banner notifikasi.
- Tidak ada yang terpotong/tidak terbaca di file sumber; kesembilan string teks lengkap dan sepenuhnya terbaca.
- Efek halaman yang BUKAN konten layar: pill "See similar" menutupi bagian bawah gambar ponsel saat scroll, dan overlay peredupan menggelapkan halaman saat scroll.
