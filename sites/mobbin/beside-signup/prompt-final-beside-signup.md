# Prompt Final — Harbor Craft 66 iOS Signup (batch 261, #1305, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft66.example — dicek terminal 1 Des 2026, halaman Mobbin 517.202 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Harbor Craft 66 — tidak ada file CSS layar Harbor Craft 66 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, baris progres, ikon + heading, subtitle, baris nomor telepon, catatan + tombol "Continue") — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar hitam solid; status bar "9:41" putih; baris navigasi (tombol kembali lingkaran abu-abu gelap + trek progres dengan titik kecil di ujung kiri); ikon aplikasi ungu/lavender dengan gagang telepon putih diagonal; heading "Create your account" (H1); subtitle 3 baris abu-abu muda; baris nomor telepon "+1" + "(201) 555-0123"; catatan "We'll send a verification code to your phone."; tombol pill "Continue" (tampak nonaktif).

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Baris navigasi / progres.
3. Ikon aplikasi Harbor Craft 66.
4. "Create your account" (H1).
5. Subtitle 3 baris.
6. Baris nomor telepon "+1" + "(201) 555-0123".
7. "We'll send a verification code to your phone.".
8. Tombol "Continue".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon aplikasi dibangun sebagai bentuk CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Create your account". Strip footer arang gelap "Harbor Craft 66" + "curated by Mobbin" di file sumber BUKAN konten aplikasi — JANGAN dibangun. Nomor "(201) 555-0123" adalah nomor contoh yang tampil di layar — bangun apa adanya. Tidak ada home indicator, keyboard, atau tautan "Skip"/"Log in" di layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris navigasi / progres (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ikon aplikasi + heading "Create your account" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Subtitle 3 baris (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris nomor telepon "+1 (201) 555-0123" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Catatan + tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Ruang hitam kosong (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Harbor Craft 66 iOS Signup Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Signup", "Calling", "Creating Account", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 517.202 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
