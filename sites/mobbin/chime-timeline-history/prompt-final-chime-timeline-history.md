# Prompt Final — Cinder Works 30 iOS Cinder Works 30 & History (batch 280, #1399, Mobbin)

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks30.example — dicek terminal 1 Des 2026, halaman Mobbin 466.422 byte, CSS 5 file, total 216.122 karakter.
- CSS yang terdownload adalah milik Mobbin, BUKAN milik layar Cinder Works 30 — tidak ada file CSS layar Cinder Works 30 yang bisa diambil. §8A hanya dari apa yang terlihat/statis di layar (observasi browser).
- Nilai terukur dari CSS Mobbin (hanya milik halaman Mobbin, TIDAK dipakai untuk §8A layar): font "saans" (var(--font-saans)); easing tersering ease (32), ease-out (23), ease-in-out (12); animasi halaman Mobbin: slide-down/up .3s cubic-bezier(.87,0,.13,1), shimmer 2.5s ease-in-out infinite, pulse 1.5s ease-in-out infinite, spinner .8s linear infinite, spin 5s linear infinite; prefers-reduced-motion ADA (5 aturan).
- HTML mentah halaman Mobbin: 4 `<img>`, 0 `<video>`, 1 `<iframe>` (chrome halaman Mobbin, bukan konten layar).
- Yang BELUM TERAMATI: semua durasi/easing animasi layar (status bar, pill ringkasan, daftar history, blok ringkasan, tombol) — tidak ada di CSS Mobbin dan tidak terukur dari tangkapan layar.

## Struktur
- Satu halaman: replika layar telepon iPhone (390px, sudut membulat) di tengah halaman putih, latar layar putih seluruhnya.
- Status bar "9:41"; H1 "Winter Trip" (tengah) + chevron kembali + ikon share; pill "You owe $5.50" / "Friends owe you $0.75"; daftar history 4 baris (nama baris 1 di-blur); blok "Split by: Everyone" / "Split equally · 5 people" / "Split total: $5.50"; tombol hijau "Add expense"; TIDAK ADA home indicator, TIDAK ADA tab bar.

## Layar (urutan baca)
1. Status bar "9:41" + ikon sinyal/Wi-Fi/baterai.
2. H1: "Winter Trip".
3. "You owe $5.50" / "Friends owe you $0.75".
4. "[name blurred] paid you" / "+$0.75" / "Feb 24 · Ramen noodles · Zelle".
5. "You added expense $1" / "Feb 24 · Ramen noodles · Zelle".
6. "You changed the group details on" / "Feb 24".
7. "You created 'Family' group on" / "Feb 24".
8. "Split by: Everyone" / "Split equally · 5 people" / "Split total: $5.50".
9. "Add expense".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>` (script eksternal src= saja). Avatar dan ikon dibangun sebagai panel/karakter CSS, bukan gambar. Label Mobbin TIDAK dibangun sebagai konten layar. Nama baris 1 dibangun sebagai bar redaksi/blur — nama TIDAK PERNAH ditebak. Baris 3 dan 4 dibangun dua baris (wrapping). Home indicator dan tab bar TIDAK dibangun (tidak ada di layar). Branding Cinder Works 30 TIDAK ditambahkan (tidak ada di dalam ponsel).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Heading "Winter Trip" + ikon header (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Pill ringkasan "You owe $5.50" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Baris history 1–2 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris history 3–4 (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Blok ringkasan "Split by: Everyone" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Add expense" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Cinder Works 30 iOS Cinder Works 30 & History Screen", breadcrumb "Explore / Mobile / Screens", tombol "Save"/"Copy", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag layar: "Tab", "Adding & Creating", "Inviting Teammates & Friends".
- Terminal: halaman Mobbin 466.422 byte; CSS milik Mobbin, bukan layar — §8A hanya dari layar. Label "Cinder Works 30" vs konten Splitwise; nama baris 1 di-blur di sumber.
