# Prompt Final — Solstice Works 63 iOS Account Solstice Works 63 (batch 262, #1306, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks63.example — dicek terminal 1 Des 2026, halaman Mobbin 501.858 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Solstice Works 63 — tidak ada file CSS layar Solstice Works 63 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), spin 5s linear infinite, shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (lingkaran oranye, heading, baris opsi, tombol "Continue", home indicator, transisi antar layar) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih.
- Layar: latar atas kuning keemasan/amber terang solid (~40% atas) dengan batas dome yang naik di tengah; bawah putih/off-white; lingkaran oranye besar dengan wajah sederhana melintasi batas warna; heading "What’s on your mind?" (H1); subheading "I want to..."; enam baris opsi pill ("Manage anxiety" terpilih biru + centang putih); tombol pill biru royal "Continue"; home indicator hitam.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. Lingkaran oranye dengan wajah (mata tertutup + senyum).
3. "What’s on your mind?" (H1).
4. "I want to...".
5. Enam baris opsi: "Manage anxiety" (terpilih), "Sleep soundly", "Be present and mindful", "Reduce stress", "Feel calm and relaxed", "Something else".
6. "Continue" (tombol).
7. Home indicator hitam.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Lingkaran dan wajah dibangun sebagai bentuk CSS. Label Mobbin TIDAK dibangun sebagai konten layar. H1: "What’s on your mind?". Warna adalah deskripsi visual (hex persis tidak dinyatakan di halaman). Abaikan pill "See similar" dan overlay peredupan Mobbin saat scroll — layar dibangun lengkap.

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

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Solstice Works 63 iOS Account Solstice Works 63 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Account Solstice Works 63", "Tile", "Creating Account", "Onboarding", "Selecting & Choosing", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin 501.858 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Warna hex persis tidak dinyatakan; warna di build adalah deskripsi visual.
