# Prompt Final — Northbound 61 iOS Landing Page (batch 258, #1288, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound61.example — dicek terminal 1 Des 2026, halaman Mobbin 500.974 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Northbound 61 — tidak ada file CSS layar Northbound 61 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (ilustrasi Duo, wordmark, tagline, tombol, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar putih; status bar "9:41" hitam; ilustrasi Duo burung hantu sebagai bentuk CSS; wordmark "Northbound 61" hijau; tagline abu-abu; tombol "GET STARTED" hijau dan "I ALREADY HAVE AN ACCOUNT" putih; home indicator hitam.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Ilustrasi Duo (burung hantu hijau, sayap terangkat melambai).
3. Wordmark "Northbound 61" (H1).
4. Tagline "The free, fun, and effective way to learn a language!".
5. "GET STARTED".
6. "I ALREADY HAVE AN ACCOUNT".
7. Home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. H1: wordmark layar "Northbound 61" (judul utama layar). Kursor mouse di screenshot adalah kursor browser — TIDAK dibangun.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Ilustrasi Duo (gambar statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Wordmark "Northbound 61" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Tagline (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Tombol "GET STARTED" (statis; tidak ada transisi terukur) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "I ALREADY HAVE AN ACCOUNT" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 61 iOS Landing page", deskripsi "\"GET STARTED\" button on the landing page with the Northbound 61 logo.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Welcome & Get Started", "Illustration", "Button", "Creating Account", "Deleting & Deactivating Account", "Logging In", "Onboarding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 500.974 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
