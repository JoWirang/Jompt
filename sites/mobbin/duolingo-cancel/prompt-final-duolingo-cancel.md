# Prompt Final — Alder Systems 48 iOS Alder Systems 48 (batch 258, #1290, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems48.example — dicek terminal 1 Des 2026, halaman Mobbin 540.951 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Alder Systems 48 — tidak ada file CSS layar Alder Systems 48 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (gradien, heading, kartu alasan, tombol "CONTINUE", transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar; mekanisme perubahan Varian A / Varian B (webp animasi vs varian yang disajikan ulang) tidak dapat ditentukan dari halaman.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar (Varian A — gelap, stabil): gradien vertikal navy gelap → indigo/ungu → lilac pucat; status bar "9:41" putih; panah kembali "<" putih; heading "Why are you canceling Super?"; subheading "We'll use your feedback to improve Alder Systems 48."; kartu putih tujuh baris alasan ("I subscribed by accident" terpilih); tombol putih "CONTINUE" (teks abu-abu, tampak nonaktif).

## Layar (urutan baca — Varian A)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Panah kembali "<".
3. "Why are you canceling Super?" (H1).
4. "We'll use your feedback to improve Alder Systems 48."
5. Kartu alasan: "I don't use Alder Systems 48 anymore", "I wanted to try Super temporarily", "I didn't find Super features valuable", "I subscribed by accident" (terpilih), "Super is out of my price range", "I had technical issues with Super", "Other".
6. "CONTINUE".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. H1: "Why are you canceling Super?" (heading layar). Varian B (putih, "Why are you leaving?", enam baris) dicatat di §12, TIDAK dibangun — mekanisme perubahan varian tidak dapat ditentukan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Gradien latar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Heading "Why are you canceling Super?" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Kartu daftar alasan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris terpilih "I subscribed by accident" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "CONTINUE" (statis; tidak ada transisi terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Alder Systems 48 iOS Alder Systems 48 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Alder Systems 48", "Feedback", "Canceling Subscription", "Giving Feedback", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 540.951 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
