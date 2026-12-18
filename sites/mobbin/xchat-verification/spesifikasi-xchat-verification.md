# Spesifikasi — Vespera 100 iOS Vespera 100 (batch 270, #1349, Mobbin)

- Mobbin: https://vespera100.example (redirect ke https://vespera100.example)
- Judul halaman Mobbin: "Vespera 100 iOS Vespera 100 Screen". Breadcrumb: "Explore / Mobile / Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: hitam murni solid di seluruh layar ponsel. Semua teks utama putih, teks sekunder abu-abu muda. Konten rata kiri dengan margin samping lebar, kecuali logo X di tengah, keypad di tengah, dan tombol Continue lebar penuh.

## §2 Header & footer
- Status bar (atas): waktu "9:41" putih di kiri atas; ikon sinyal seluler, Wi-Fi, dan baterai putih di kanan atas. Tidak ada Dynamic Island dan tidak ada notch yang terlihat — tengah status bar polos hitam di atas latar hitam ini.
- Baris header (di bawah status bar): chevron kembali "<" abu-abu muda tipis di ujung kiri; logo "X" putih bergaya di tengah di atas. Tidak ada teks judul, tidak ada ikon header lain.
- Home indicator: bar horizontal putih pendek dan tipis di tengah tepat di atas tepi bawah layar ponsel.
- Tidak ada bar navigation bawah, tab bar, search bar, atau menu dalam aplikasi.

## §3 Hero & bagian layar
- Heading (besar, tebal, putih, rata kiri, dua baris): "Enter the code" / "we sent you".
- Subteks (kecil, abu-abu muda, rata kiri, dua baris): "We sent it to +16502137552 to" / "verify." Nomor telepon ditampilkan sebagai satu string utuh, "+16502137552", tanpa spasi atau strip.
- Label kolom (kecil, abu-abu, di atas kotak): "Enter 6-digit code".
- Entri kode: enam kotak persegi panjang membulat yang sama, dalam satu baris horizontal, isi abu-abu muda/abu-abu gelap dengan sudut membulat. Keenam kotak KOSONG; kotak pertama berisi kursor teks vertikal tipis. Tidak ada digit yang dimasukkan.
- Baris retry (kecil, di tengah, di bawah kotak): "Don't see it? Retry in 30 seconds" ("Don't see it? Retry in" abu-abu; "30 seconds" putih tebal).
- Keypad (besar, di tengah, setengah bawah): keypad numerik gaya iOS standar dalam 4 baris. Baris 1: "1", "2 ABC", "3 DEF". Baris 2: "4 GHI", "5 JKL", "6 MNO". Baris 3: "7 PQRS", "8 TUV", "9 WXYZ". Baris 4: (kosong, kiri), "0" (tengah), tombol hapus di kanan bawah menampilkan ikon backspace/hapus ("x" di dalam kotak dengan panah menunjuk ke kiri). Setiap tombol adalah persegi panjang membulat abu-abu muda; digit besar dan gelap/hitam, huruf kapital kecil di bawah digit. Tombol "0" di tengah di baris bawah, sejajar di bawah "8".
- Tombol Continue: tombol persegi panjang membulat lebar penuh di dekat bawah, abu-abu sedang/gelap (tampak disabled) dengan teks putih "Continue".

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- H1: "Enter the code" / "we sent you" (satu H1 — dua baris).
- Subteks: "We sent it to +16502137552 to" / "verify."
- Label: "Enter 6-digit code".
- Baris retry: "Don't see it? Retry in 30 seconds".
- Keypad: "1", "2 ABC", "3 DEF", "4 GHI", "5 JKL", "6 MNO", "7 PQRS", "8 TUV", "9 WXYZ", "0".
- Tombol: "Continue".

## §5 Formulir
- Entri kode 6 digit (enam kotak kosong) + keypad numerik. Tidak ada kolom teks lain.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header — chevron kembali + logo "X" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Enter the code / we sent you" + subteks (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Enam kotak kode kosong + kursor (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris retry "Don't see it? Retry in 30 seconds" (statis; "30 seconds" teks statis, bukan interval countdown terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Keypad numerik 4 baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (logo "X" dan ikon dibangun sebagai glyph CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Vespera 100 iOS Vespera 100 Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", tag "Vespera 100", "Timer & Clock", "Text Field", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (490.499 byte) — CSS-nya milik Mobbin, bukan layar Vespera 100, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- "30 seconds" adalah teks statis yang terverifikasi di layar, BUKAN interval countdown yang terukur — tidak ada interval yang diamati, jadi tidak dihitung sebagai durasi terukur di §8A.
- Keenam kotak kode KOSONG — crop beresolusi rendah awal tampak menunjukkan digit samar, tetapi tampilan yang jelas, tidak diredupkan, dan diperbesar 2× menunjukkan kotak kosong dengan kursor di kotak pertama; tidak ada digit yang dibangun.
- Nomor telepon dibangun persis "+16502137552" — satu string utuh tanpa spasi atau strip, sebagaimana dirender di layar.
- Tengah status bar hitam-di-atas-hitam, jadi ketiadaan Dynamic Island/notch tidak bisa dibuktikan melampaui "tidak ada yang terlihat".
- Pill "See similar" dan overlay peredupan saat scroll adalah efek halaman Mobbin yang menutupi/meredupkan gambar ponsel saat di-scroll; keduanya bukan bagian gambar layar sumber.
- Tidak ada bar navigation bawah, tab bar, search bar, menu dalam aplikasi, ilustrasi, foto, avatar, indikator progres, pesan error, atau tautan "Change Number" / resend di layar ini.
