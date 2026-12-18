# Prompt Final — How We Vespera 14 iOS Vespera 14 List (batch 258, #1287, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera14.example — dicek terminal 1 Des 2026, halaman Mobbin 527.855 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar How We Vespera 14 — tidak ada file CSS layar How We Vespera 14 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (kolom pencarian, chip, daftar, keyboard, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar; mekanisme animasi `.webp` (apakah keadaan putih load pertama adalah frame animasi) tidak dapat dikonfirmasi dari halaman.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat, bingkai gelap) di tengah halaman putih.
- Layar (keadaan hitam stabil): latar hitam; status bar "9:41" putih; kolom pencarian gelap berisi teks yang diketik "Satisfied" + "Clear"; chip outline "Yellow" / "Green" / "Blue" / "Red"; daftar empat perasaan beserta definisi; keyboard iOS gelap; home indicator putih.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Kolom pencarian: "×", "Satisfied" (teks yang diketik), kursor biru, "Clear".
3. Chip: "Yellow", "Green", "Blue", "Red".
4. Daftar: "Satisfied" — "pleased with what you have or with something you did"; "Dissatisfied" — "unhappy with someone or something"; "Balanced" — "Vespera 14 stable and satisfied"; "Discontented" — "dissatisfied with your circumstances".
5. Keyboard: qwerty, "123", "space", "return", ikon emoji, home indicator.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Label Mobbin TIDAK dibangun sebagai konten layar. H1: TIDAK ADA — layar hitam ini tidak punya heading; "Satisfied" adalah teks yang diketik di kolom pencarian, bukan judul. Keadaan putih load pertama TIDAK terverifikasi — tidak dibangun, hanya dicatat di §12.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Kolom pencarian "Satisfied" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Chip filter (statis; tidak ada chip terpilih) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Daftar perasaan (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Keyboard iOS (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "How We Vespera 14 iOS Vespera 14 list", subjudul "List of feelings with descriptions.", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Filtering & Sorting", "Logging & Tracking", "Searching & Finding", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 527.855 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar.
