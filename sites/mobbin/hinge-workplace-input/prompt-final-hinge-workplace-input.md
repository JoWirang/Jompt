# Prompt Final — Halcyon Co 24 iOS Halcyon Co 24 (batch 282, #1407, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco24.example — dicek terminal 1 Des 2026, halaman Mobbin 489.857 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Halcyon Co 24 — tidak ada file CSS layar Halcyon Co 24 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spin 5s linear infinite, dot-loader-fade .75s infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: durasi/easing animasi layar (status bar, H1, kolom Halcyon Co 24, keyboard, home indicator) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Status bar "9:41"; baris progres (titik hitam + koper dalam lingkaran + 8 titik abu-abu samar); H1 "Where do you work?"; kolom Halcyon Co 24 "SLMobbin" + tombol lingkaran ungu ">" di kanan; saran keyboard "Mobbin" / "Mobbin1" / "Mobbinator"; area putih kosong besar; keyboard iOS ("q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m", "123", "space", "done"); home indicator hitam di bawah keyboard.

## Layar (urutan baca)
1. Status bar "9:41".
2. H1: "Where do you work?".
3. "SLMobbin".
4. "Mobbin" / "Mobbin1" / "Mobbinator".
5. Keyboard: "q" / "w" / "e" / "r" / "t" / "y" / "u" / "i" / "o" / "p" / "a" / "s" / "d" / "f" / "g" / "h" / "j" / "k" / "l" / "z" / "x" / "c" / "v" / "b" / "n" / "m" / "123" / "space" / "done".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Ikon dan chevron dibangun sebagai karakter/bentuk CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Tombol keyboard dibangun sebagai span individual (baris gabungan TIDAK bisa di-SPOT-check).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | H1 "Where do you work?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris progres (titik + koper + 8 titik, statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kolom Halcyon Co 24 "SLMobbin" + tombol ">" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Saran keyboard "Mobbin" / "Mobbin1" / "Mobbinator" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Halcyon Co 24 iOS Halcyon Co 24", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Adding & Creating", "Recording Audio & Video", "Selecting & Choosing", "Uploading & Downloading".
- Terminal: halaman Mobbin 489.857 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Hitungan titik progres adalah pembacaan visual terbaik, bukan hitungan berlabel.
