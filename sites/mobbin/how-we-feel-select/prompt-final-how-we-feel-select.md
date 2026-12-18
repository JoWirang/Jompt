# Prompt Final — How We Velora 29 iOS Select (batch 256, #1277, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora29.example — dicek terminal 1 Des 2026, halaman Mobbin 515.701 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar How We Velora 29 — tidak ada file CSS layar How We Velora 29 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (opsi lingkaran, progres, tombol, transisi) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar: latar hitam solid; status bar "9:41"; panah kembali + trek progres (7/9 terisi) + "7 / 9"; H1 serif "How often do you want to check in?"; subteks abu-abu; grid 2 × 2 lingkaran ("2 per day (recommended)" terpilih, isi putih); tombol pill putih "Continue"; tautan "Not right now"; home indicator putih.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Panah kembali; progres; "7 / 9".
3. H1 "How often do you want to check in?"; subteks "By creating repetition with your check-ins, you can uncover more about your emotional self."
4. Opsi: "1 per day", "2 per day (recommended)" terpilih, "3 per day", "4 per day".
5. "Continue"; "Not right now".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. JANGAN membangun H1 selain heading layar. Tidak ada harga, logo aplikasi, atau tab bar.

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

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "How We Velora 29 iOS Select Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Select", "Account Setup", "Tile", "Scheduling", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 515.701 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
