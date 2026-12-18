# Prompt Final — Bramble Labs 71 iOS Bramble Labs 71 (batch 258, #1289, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs71.example — dicek terminal 1 Des 2026, halaman Mobbin 498.163 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Bramble Labs 71 — tidak ada file CSS layar Bramble Labs 71 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (heading, baris opsi, tombol "CONTINUE", transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar ungu navy / indigo sangat gelap; status bar "9:41" putih; heading "How was the call?"; tiga baris opsi ("Too easy", "Just right" terpilih, "Too hard"); tombol putih "CONTINUE" (teks ungu/indigo gelap).

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. "How was the call?" (H1).
3. "Too easy".
4. "Just right" (terpilih — isi lebih muda).
5. "Too hard".
6. "CONTINUE".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. H1: "How was the call?" (heading layar). Tidak ada home indicator di layar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "How was the call?" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris opsi "Too easy" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris opsi "Just right" terpilih (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris opsi "Too hard" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "CONTINUE" (statis; tidak ada transisi terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 71 iOS Bramble Labs 71 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Bramble Labs 71", "Calling", "Giving Bramble Labs 71", "Starting & Completing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 498.163 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
